export type NotificationType = 'WELCOME' | 'NEW_PROPERTY' | 'SUGGESTION'

export type NotificationDto = {
  id: number
  type?: NotificationType
  title: string
  message: string
  createdAt: string
}

export type UserNotificationDto = {
  id: number
  userId: number
  notificationId: number
  readAt?: string | null
  deletedAt?: string | null
}

export type UserNotificationItemDto = NotificationDto & {
  userNotificationId: number
  type?: NotificationType
  readAt: string | null
  advertisementId: number | null
  advertisementIds?: number[]
  advertisementCount?: number
}