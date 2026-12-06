import * as Device from 'expo-device'
import * as Notifications from 'expo-notifications'
import Constants from 'expo-constants'
import { Platform } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { API_ROUTES } from '@constant/apiRoutes'
import { APP_ROUTES } from '@constant/routes'
import { authenticatedApiRequest } from '@shared/infrastructure/apiClient'
import { mapBackendNotificationsToUi, parsePushData } from '@shared/mappers/notificationMapper'
import type {
  BackendNotificationResponse,
  PushNotificationData,
  BackendNotificationPreferencesResponse,
  BackendNotificationPreferencesRequest,
  BackendDeviceTokenRequest,
  BackendUnreadCountResponse,
} from '@shared/dtos/pushNotification'
import type { UserNotificationItemDto } from '@shared/dtos/notification'

// ===== Android Notification Channel =====
// ID fixo do canal - DEVE coincidir com o channelId enviado pelo backend no payload do push
// Se o backend não enviar channelId, o Android usará este canal como fallback
export const NOTIFICATION_CHANNEL_ID = 'penelope_notifications_v2'

async function createNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') return

  try {
    await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL_ID, {
      name: 'Notificações',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'notification_sound.wav',
      lightColor: '#B33C8E',
      enableVibrate: true,
      vibrationPattern: [0, 250, 250, 250],
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: true,
      showBadge: true,
    })
    console.log('[PushNotifications] Android channel created:', NOTIFICATION_CHANNEL_ID)
  } catch (error) {
    console.error('[PushNotifications] Failed to create Android channel:', error)
  }
}

// Configuração do handler de notificação
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

const LAST_TOKEN_KEY = 'penelope.push.lastToken'
const PENDING_DEEP_LINK_KEY = 'penelope.push.pendingDeepLink'
const tokenRegistrationPromises = new Map<string, Promise<string | null>>()

function getProjectId(): string | null {
  return Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId ?? null
}

function getPlatform(): 'IOS' | 'ANDROID' {
  return Platform.OS === 'ios' ? 'IOS' : 'ANDROID'
}

function getLastTokenKey(userId?: string): string {
  return userId ? `${LAST_TOKEN_KEY}.${userId}` : LAST_TOKEN_KEY
}

async function getStoredLastToken(userId?: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(getLastTokenKey(userId))
  } catch {
    return null
  }
}

async function setStoredLastToken(token: string, userId?: string): Promise<void> {
  try {
    await AsyncStorage.setItem(getLastTokenKey(userId), token)
  } catch {
    // ignore
  }
}

export async function registerDeviceToken(expoPushToken: string): Promise<void> {
  const payload: BackendDeviceTokenRequest = {
    expoPushToken,
    platform: getPlatform(),
  }
  await authenticatedApiRequest(API_ROUTES.devices.collection, {
    method: 'POST',
    body: payload,
  })
}

export async function unregisterDeviceToken(expoPushToken: string): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.devices.byToken(expoPushToken), {
    method: 'DELETE',
  })
}

export async function getNotificationPreferences(): Promise<BackendNotificationPreferencesResponse> {
  return authenticatedApiRequest<BackendNotificationPreferencesResponse>(API_ROUTES.users.notificationPreferences)
}

export async function updateNotificationPreferences(
  prefs: BackendNotificationPreferencesRequest
): Promise<BackendNotificationPreferencesResponse> {
  return authenticatedApiRequest<BackendNotificationPreferencesResponse>(API_ROUTES.users.notificationPreferences, {
    method: 'PUT',
    body: prefs,
  })
}

export async function getUnreadNotificationCount(): Promise<number> {
  const response = await authenticatedApiRequest<BackendUnreadCountResponse>(API_ROUTES.users.notificationUnreadCount)
  return response.count
}

export async function fetchNotificationsPage(page: number, size: number): Promise<{
  items: UserNotificationItemDto[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}> {
  const response = await authenticatedApiRequest<{
    content: BackendNotificationResponse[]
    page: number
    size: number
    totalElements: number
    totalPages: number
  }>(`${API_ROUTES.users.notifications}?page=${page}&size=${size}`)

  return {
    items: mapBackendNotificationsToUi(response.content),
    page: response.page,
    size: response.size,
    totalElements: response.totalElements,
    totalPages: response.totalPages,
  }
}

export async function markNotificationAsRead(notificationId: number): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationRead(notificationId), { method: 'PATCH' })
}

export async function markAllNotificationsAsRead(): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationReadAll, { method: 'PATCH' })
}

export async function deleteNotification(notificationId: number): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationById(notificationId), { method: 'DELETE' })
}

export async function requestPermissionsAndGetToken(requestPermissionIfNeeded = true): Promise<string | null> {
  if (Platform.OS === 'android' && Constants.appOwnership === 'expo') {
    console.info('[PushNotifications] Remote push requires a development build; skipping in Expo Go')
    return null
  }

  if (!Device.isDevice) {
    console.log('[PushNotifications] Not a physical device, skipping')
    return null
  }

  // Criar canal Android ANTES de pedir permissão/obter token (necessário no Android 13+)
  await createNotificationChannel()

  const { status: existingStatus } = await Notifications.getPermissionsAsync()
  let finalStatus = existingStatus

  if (existingStatus !== 'granted' && requestPermissionIfNeeded) {
    const { status } = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
        allowCriticalAlerts: false,
        allowProvisional: false,
      },
      android: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
      },
    })
    finalStatus = status
  }

  if (finalStatus !== 'granted') {
    console.log('[PushNotifications] Permission not granted')
    return null
  }

  const projectId = getProjectId()
  if (!projectId) {
    console.warn('[PushNotifications] EAS projectId not found in app config')
  }

  try {
    const tokenData = await Notifications.getExpoPushTokenAsync({ projectId: projectId ?? undefined })
    return tokenData.data
  } catch (error) {
    console.error('[PushNotifications] Failed to get push token:', error)
    return null
  }
}

export function maybeRegisterToken(
  userId?: string,
  forceRegister = false,
  requestPermissionIfNeeded = true
): Promise<string | null> {
  const key = userId ?? ''
  const existingRegistration = tokenRegistrationPromises.get(key)
  if (existingRegistration) return existingRegistration

  const registration = (async (): Promise<string | null> => {
    const token = await requestPermissionsAndGetToken(requestPermissionIfNeeded)
    if (!token) return null

    const lastToken = await getStoredLastToken(userId)
    if (forceRegister || token !== lastToken) {
      try {
        await registerDeviceToken(token)
        await setStoredLastToken(token, userId)
        console.log('[PushNotifications] Token registered successfully')
      } catch (error) {
        console.error('[PushNotifications] Failed to register token:', error)
        return null
      }
    }
    return token
  })()

  tokenRegistrationPromises.set(key, registration)
  const clearRegistration = () => {
    if (tokenRegistrationPromises.get(key) === registration) {
      tokenRegistrationPromises.delete(key)
    }
  }
  void registration.then(clearRegistration, clearRegistration)

  return registration
}

export function setupNotificationListeners(
  onNotificationReceived: (notification: Notifications.Notification) => void,
  onNotificationResponse: (response: Notifications.NotificationResponse) => void
): () => void {
  const receivedSubscription = Notifications.addNotificationReceivedListener(onNotificationReceived)
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(onNotificationResponse)

  return () => {
    receivedSubscription.remove()
    responseSubscription.remove()
  }
}

export async function getLastNotificationResponse(): Promise<Notifications.NotificationResponse | null> {
  return Notifications.getLastNotificationResponseAsync()
}

export function parsePushNotificationData(data: unknown): PushNotificationData | null {
  return parsePushData(data)
}

export async function handleNotificationResponse(response: Notifications.NotificationResponse, router: any): Promise<void> {
  const data = response.notification.request.content.data
  const pushData = parsePushNotificationData(data)

  if (!pushData) {
    console.warn('[PushNotifications] Invalid push data:', data)
    return
  }

  // Marcar como lida se tiver notificationId
  if (pushData.notificationId) {
    try {
      await markNotificationAsRead(pushData.notificationId)
    } catch (error) {
      console.error('[PushNotifications] Failed to mark as read:', error)
    }
  }

  // Navegar baseado no tipo
  if (pushData.advertisementIds.length > 1 && pushData.type === 'NEW_PROPERTY') {
    const targetRoute = `/${APP_ROUTES.imoveis}?advertisementIds=${pushData.advertisementIds.join(',')}`

    try {
      router.push(targetRoute)
    } catch {
      await savePendingDeepLink(targetRoute)
    }
  } else if (pushData.advertisementId && pushData.type !== 'WELCOME') {
    const targetRoute = `/${APP_ROUTES.detalhes}/${pushData.advertisementId}`

    // Verificar se estamos autenticados (o router vai lidar com o guard)
    try {
      router.push(targetRoute)
    } catch {
      // Se falhar (ex: sessão expirada), guardar para depois do login
      await savePendingDeepLink(targetRoute)
    }
  } else {
    // WELCOME ou sem advertisementId: abrir tela de notificações
    // O modal de notificações é controlado pelo Header, não dá para abrir via router
    // Apenas garantir que o badge seja atualizado
    console.log('[PushNotifications] Opening notifications for WELCOME type')
  }
}

export async function savePendingDeepLink(route: string): Promise<void> {
  try {
    await AsyncStorage.setItem(PENDING_DEEP_LINK_KEY, route)
  } catch {
    // ignore
  }
}

export async function getAndClearPendingDeepLink(): Promise<string | null> {
  try {
    const route = await AsyncStorage.getItem(PENDING_DEEP_LINK_KEY)
    if (route) {
      await AsyncStorage.removeItem(PENDING_DEEP_LINK_KEY)
    }
    return route
  } catch {
    return null
  }
}

export async function setBadgeCount(count: number): Promise<void> {
  try {
    await Notifications.setBadgeCountAsync(count)
  } catch {
    // ignore - badge pode não estar disponível em todas as plataformas
  }
}

export async function clearBadge(): Promise<void> {
  await setBadgeCount(0)
}
