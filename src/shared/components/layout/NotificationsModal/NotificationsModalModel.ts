import type { UserNotificationItemDto } from '@shared/dtos/notification'

export const getNotificationPreview = (notification: UserNotificationItemDto) => notification.message

export const hasUnreadNotifications = (notifications: UserNotificationItemDto[]) => notifications.some((notification) => !notification.readAt)

export const getNotificationAdvertisementIds = (notification: UserNotificationItemDto) => {
  const ids = [...new Set((notification.advertisementIds ?? [])
    .filter((id) => Number.isSafeInteger(id) && id > 0))]

  if (ids.length > 0) return ids
  return notification.advertisementId && notification.advertisementId > 0
    ? [notification.advertisementId]
    : []
}

export const getNotificationPropertyCount = (notification: UserNotificationItemDto) => (
  Math.max(notification.advertisementCount ?? 0, getNotificationAdvertisementIds(notification).length)
)

export const formatNotificationDate = (createdAt: string) => {
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}