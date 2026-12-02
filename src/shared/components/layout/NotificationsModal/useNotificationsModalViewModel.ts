import { useCallback, useEffect, useRef, useState } from 'react'
import type { UserNotificationItemDto, NotificationsPage } from '@shared/dtos/notification'
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  softDeleteNotification,
  getUnreadNotificationCount,
} from '@service-penelopec/notificationService'
import { hasUnreadNotifications } from './NotificationsModalModel'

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
  const [notifications, setNotifications] = useState<UserNotificationItemDto[]>([])
  const [selectedNotification, setSelectedNotification] = useState<UserNotificationItemDto | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [hasNextPage, setHasNextPage] = useState(true)
  const currentPageRef = useRef(0)

  const publishUnreadCount = useCallback((nextNotifications: UserNotificationItemDto[]) => {
    onUnreadCountChange(nextNotifications.filter((notification) => !notification.readAt).length)
  }, [onUnreadCountChange])

  const loadNotifications = useCallback(async (reset = true) => {
    if (reset) {
      setIsLoading(true)
      currentPageRef.current = 0
    } else {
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

      setHasNextPage(result.hasNextPage)
      if (result.hasNextPage) {
        currentPageRef.current = page + 1
      }
      publishUnreadCount(result.items)
    } catch (loadError) {
      console.error('Falha ao carregar notificações', loadError)
      setError('Não foi possível carregar as notificações.')
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }, [publishUnreadCount])

  const loadMoreNotifications = useCallback(() => {
    if (!isLoadingMore && hasNextPage && !isLoading) {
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
      setError('Não foi possível marcar a notificação como lida.')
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
      setError('Não foi possível excluir a notificação.')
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