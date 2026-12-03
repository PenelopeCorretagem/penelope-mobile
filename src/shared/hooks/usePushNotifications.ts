import { useEffect, useCallback, useRef } from 'react'
import { router } from 'expo-router'
import { useAuth } from '@shared/context/AuthContext'
import { Linking } from 'react-native'
import {
  setupNotificationListeners,
  handleNotificationResponse,
  getLastNotificationResponse,
  maybeRegisterToken,
  unregisterDeviceToken,
  setBadgeCount,
  clearBadge,
  showPermissionModalIfNeeded,
  savePendingDeepLink,
  getAndClearPendingDeepLink,
  parsePushNotificationData,
} from '@shared/services/pushNotificationService'
import type { PushNotificationData } from '@shared/dtos/pushNotification'

type PermissionModalProps = {
  visible: boolean
  onAllow: () => Promise<void>
  onLater: () => void
  onOpenSettings: () => void
}

let PermissionModalComponent: React.ComponentType<PermissionModalProps> | null = null

export function setPermissionModalComponent(component: React.ComponentType<PermissionModalProps>) {
  PermissionModalComponent = component
}

export function usePushNotifications() {
  const { isAuthenticated, accessToken, logout } = useAuth()
  const listenersRef = useRef<(() => void) | null>(null)
  const handledNotificationIdsRef = useRef<Set<number>>(new Set())
  const permissionModalVisibleRef = useRef(false)

  // Registrar token quando autentica
  useEffect(() => {
    let mounted = true

    async function onAuthChange() {
      if (!isAuthenticated) {
        // Limpar badge no logout
        await clearBadge()
        if (listenersRef.current) {
          listenersRef.current()
          listenersRef.current = null
        }
        return
      }

      // Registrar token silenciosamente
      const token = await maybeRegisterToken(accessToken ?? undefined)

      // Configurar listeners se ainda não feito
      if (!listenersRef.current && mounted) {
        listenersRef.current = setupNotificationListeners(
          // onNotificationReceived - foreground
          async (notification) => {
            console.log('[PushNotifications] Received in foreground:', notification.request.content.data)

            // Atualizar badge
            const unreadCount = await getUnreadCountFromApi()
            await setBadgeCount(unreadCount)

            // Disparar evento para UI atualizar (poderia usar um context/event emitter)
            // Por enquanto, apenas log
          },
          // onNotificationResponse - toque na notificação
          async (response) => {
            const data = response.notification.request.content.data
            const pushData = parsePushNotificationData(data)

            if (pushData?.notificationId && handledNotificationIdsRef.current.has(pushData.notificationId)) {
              console.log('[PushNotifications] Notification already handled:', pushData.notificationId)
              return
            }

            if (pushData?.notificationId) {
              handledNotificationIdsRef.current.add(pushData.notificationId)
            }

            await handleNotificationResponse(response, router)
          }
        )
      }

      // Verificar resposta de notificação ao abrir app (cold start / background)
      if (mounted) {
        const lastResponse = await getLastNotificationResponse()
        if (lastResponse) {
          await handleNotificationResponse(lastResponse, router)
        }
      }

      // Verificar deep link pendente (sessão expirada)
      if (mounted) {
        const pendingDeepLink = await getAndClearPendingDeepLink()
        if (pendingDeepLink) {
          router.push(pendingDeepLink)
        }
      }

      // Atualizar badge inicial
      if (mounted) {
        const unreadCount = await getUnreadCountFromApi()
        await setBadgeCount(unreadCount)
      }

      // Verificar se deve mostrar modal de permissão (apenas uma vez por usuário)
      if (mounted && token) {
        const shouldShow = await showPermissionModalIfNeeded(accessToken ?? undefined)
        if (shouldShow && PermissionModalComponent) {
          permissionModalVisibleRef.current = true
        }
      }
    }

    void onAuthChange()

    return () => {
      mounted = false
      if (listenersRef.current) {
        listenersRef.current()
        listenersRef.current = null
      }
    }
  }, [isAuthenticated, accessToken])

  // Handle deep links externos (penelope://imoveis/detalhes-imovel/{id})
  useEffect(() => {
    const handleUrl = (url: string) => {
      // Formato: penelope://imoveis/detalhes-imovel/123
      const match = url.match(/imoveis\/detalhes-imovel\/(\d+)/)
      if (match) {
        const advertisementId = parseInt(match[1], 10)
        if (isAuthenticated) {
          router.push(`/imoveis/detalhes-imovel/${advertisementId}`)
        } else {
          savePendingDeepLink(`/imoveis/detalhes-imovel/${advertisementId}`)
        }
      }
    }

    // App já aberto
    const subscription = Linking.addEventListener('url', ({ url }) => handleUrl(url))

    // App aberto via deep link (cold start)
    Linking.getInitialURL().then((url) => {
      if (url) handleUrl(url)
    })

    return () => subscription.remove()
  }, [isAuthenticated])

  // Função para mostrar modal de permissão
  const showPermissionModal = useCallback(() => {
    if (!PermissionModalComponent) return

    permissionModalVisibleRef.current = true
    // O componente será renderizado condicionalmente no layout
  }, [])

  // Funções expostas para o componente de modal
  const handlePermissionAllow = useCallback(async () => {
    permissionModalVisibleRef.current = false
    const token = await maybeRegisterToken(accessToken ?? undefined)
    if (token) {
      const unreadCount = await getUnreadCountFromApi()
      await setBadgeCount(unreadCount)
    }
  }, [accessToken])

  const handlePermissionLater = useCallback(() => {
    permissionModalVisibleRef.current = false
  }, [])

  const handlePermissionOpenSettings = useCallback(() => {
    permissionModalVisibleRef.current = false
    Linking.openSettings()
  }, [])

  // Getter para o estado do modal
  const isPermissionModalVisible = permissionModalVisibleRef.current

  return {
    isPermissionModalVisible,
    showPermissionModal,
    handlePermissionAllow,
    handlePermissionLater,
    handlePermissionOpenSettings,
    // Re-exportar funções para uso em outros lugares
    maybeRegisterToken,
    unregisterDeviceToken,
    setBadgeCount,
    clearBadge,
    getUnreadCountFromApi,
  }
}

// Helper para buscar contador da API
async function getUnreadCountFromApi(): Promise<number> {
  try {
    const { getUnreadNotificationCount } = await import('@shared/services/pushNotificationService')
    return await getUnreadNotificationCount()
  } catch {
    return 0
  }
}