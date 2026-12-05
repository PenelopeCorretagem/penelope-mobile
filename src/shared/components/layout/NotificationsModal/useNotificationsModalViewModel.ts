import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'expo-router'
import { APP_ROUTES } from '@constant/routes'
import type { UserNotificationItemDto } from '@shared/dtos/notification'
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  softDeleteNotification,
  getUnreadNotificationCount,
  type NotificationsPage,
} from '@service-penelopec/notificationService'
import { getNotificationAdvertisementIds, hasUnreadNotifications } from './NotificationsModalModel'

type NotificationsModalViewModelProps = {
  visible: boolean
  onClose: () => void
  onUnreadCountChange: (count: number) => void
}

export function useNotificationsModalViewModel({
  visible,
  onClose,
  onUnreadCountChange,
}: NotificationsModalViewModelProps) {
  const router = useRouter()
  const [notifications, setNotifications] = useState<UserNotificationItemDto[]>([])
  const [selectedNotification, setSelectedNotification] = useState<UserNotificationItemDto | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [hasNextPage, setHasNextPage] = useState(true)
  const currentPageRef = useRef(0)
  const isLoadingMoreRef = useRef(false)

  const publishUnreadCount = useCallback((nextNotifications: UserNotificationItemDto[]) => {
    onUnreadCountChange(nextNotifications.filter((notification) => !notification.readAt).length)
  }, [onUnreadCountChange])

  const loadNotifications = useCallback(async (reset = true) => {
    if (reset) {
      setIsLoading(true)
      currentPageRef.current = 0
    } else {
      if (isLoadingMoreRef.current) return
      isLoadingMoreRef.current = true
      setIsLoadingMore(true)
    }
    setError(null)

    try {
      const page = currentPageRef.current
      const result: NotificationsPage = await getUserNotifications(page, 20)

      if (reset) {
        setNotifications(result.items)
      } else {
        setNotifications((prev) => [...prev, ...result.items])
      }

      const canLoadNextPage = result.hasNextPage && result.items.length > 0
      setHasNextPage(canLoadNextPage)
      if (canLoadNextPage) {
        currentPageRef.current = result.page + 1
      }
      publishUnreadCount(result.items)
    } catch (loadError) {
      console.error('Falha ao carregar notificações', loadError)
      setError('notifications.errors.load')
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
      if (!reset) isLoadingMoreRef.current = false
    }
  }, [publishUnreadCount])

  const loadMoreNotifications = useCallback(() => {
    if (!isLoadingMoreRef.current && !isLoadingMore && hasNextPage && !isLoading) {
      void loadNotifications(false)
    }
  }, [isLoadingMore, hasNextPage, isLoading, loadNotifications])

  useEffect(() => {
    if (visible) void loadNotifications(true)
  }, [loadNotifications, visible])

  const handleClose = useCallback(() => {
    setSelectedNotification(null)
    onClose()
  }, [onClose])

  const openNotificationProperties = useCallback((notification: UserNotificationItemDto) => {
    const advertisementIds = getNotificationAdvertisementIds(notification)
    if (advertisementIds.length === 0) return

    handleClose()
    if (advertisementIds.length === 1) {
      router.push(`/${APP_ROUTES.detalhes}/${advertisementIds[0]}`)
      return
    }

    router.push(`/${APP_ROUTES.imoveis}?advertisementIds=${advertisementIds.join(',')}`)
  }, [handleClose, router])

  const handleSelectNotification = useCallback(async (notification: UserNotificationItemDto) => {
    setError(null)
    setSelectedNotification(notification)

    if (notification.readAt) return

    setIsUpdating(true)
    try {
      await markNotificationAsRead(notification.userNotificationId)
      const nextNotifications = notifications.map((currentNotification) =>
        currentNotification.userNotificationId === notification.userNotificationId
          ? { ...currentNotification, readAt: new Date().toISOString() }
          : currentNotification
      )
      setNotifications(nextNotifications)
      setSelectedNotification((currentNotification) =>
        currentNotification
          ? { ...currentNotification, readAt: new Date().toISOString() }
          : currentNotification
      )
      publishUnreadCount(nextNotifications)
    } catch (updateError) {
      console.error('Falha ao marcar notificação como lida', updateError)
      setError('notifications.errors.markRead')
    } finally {
      setIsUpdating(false)
    }
  }, [notifications, publishUnreadCount])

  const handleDeleteNotification = useCallback(async (notification?: UserNotificationItemDto) => {
    const notificationToDelete = notification ?? selectedNotification
    if (!notificationToDelete) return

    setError(null)
    setIsUpdating(true)
    try {
      await softDeleteNotification(notificationToDelete.userNotificationId)
      const nextNotifications = notifications.filter(
        (currentNotification) => currentNotification.userNotificationId !== notificationToDelete.userNotificationId
      )
      setNotifications(nextNotifications)
      setSelectedNotification((currentNotification) =>
        currentNotification?.userNotificationId === notificationToDelete.userNotificationId ? null : currentNotification
      )
      publishUnreadCount(nextNotifications)
    } catch (updateError) {
      console.error('Falha ao excluir notificação', updateError)
      setError('notifications.errors.delete')
    } finally {
      setIsUpdating(false)
    }
  }, [notifications, publishUnreadCount, selectedNotification])

  const handleMarkAllAsRead = useCallback(async () => {
    setError(null)
    setIsUpdating(true)
    try {
      await markAllNotificationsAsRead()
      const nextNotifications = notifications.map((n) =>
        n.readAt ? n : { ...n, readAt: new Date().toISOString() }
      )
      setNotifications(nextNotifications)
      setSelectedNotification((currentNotification) =>
        currentNotification ? { ...currentNotification, readAt: new Date().toISOString() } : currentNotification
      )
      publishUnreadCount(nextNotifications)
    } catch (updateError) {
      console.error('Falha ao marcar todas como lidas', updateError)
      setError('Não foi possível marcar todas as notificações como lidas.')
    } finally {
      setIsUpdating(false)
    }
  }, [notifications, publishUnreadCount])

  const handleRefreshUnreadCount = useCallback(async () => {
    try {
      const count = await getUnreadNotificationCount()
      onUnreadCountChange(count)
    } catch {
      // ignore
    }
  }, [onUnreadCountChange])

  return {
    error,
    handleClose,
    handleDeleteNotification,
    handleSelectNotification,
    handleMarkAllAsRead,
    handleRefreshUnreadCount,
    openNotificationProperties,
    handleLoadMore: loadMoreNotifications,
    hasUnread: hasUnreadNotifications(notifications),
    isLoading,
    isLoadingMore,
    isUpdating,
    notifications,
    selectedNotification,
    setSelectedNotification,
    hasNextPage,
  }
}