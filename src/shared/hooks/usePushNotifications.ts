import { useEffect, useRef } from 'react'
import { router } from 'expo-router'
import { useAuth } from '@shared/context/AuthContext'
import { AppState, Linking } from 'react-native'
import {
  setupNotificationListeners,
  handleNotificationResponse,
  getLastNotificationResponse,
  maybeRegisterToken,
  unregisterDeviceToken,
  setBadgeCount,
  clearBadge,
  savePendingDeepLink,
  getAndClearPendingDeepLink,
  parsePushNotificationData,
} from '@shared/services/pushNotificationService'
import type { PushNotificationData } from '@shared/dtos/pushNotification'

export function usePushNotifications() {
  const { isAuthenticated, accessToken, logout } = useAuth()
  const listenersRef = useRef<(() => void) | null>(null)
  const handledNotificationIdsRef = useRef<Set<number>>(new Set())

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

      await maybeRegisterToken(accessToken ?? undefined, true)
      if (!mounted) return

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

  useEffect(() => {
    if (!isAuthenticated) return

    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return

      void (async () => {
        await maybeRegisterToken(accessToken ?? undefined, true, false)
      })()
    })

    return () => subscription.remove()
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

  return {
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