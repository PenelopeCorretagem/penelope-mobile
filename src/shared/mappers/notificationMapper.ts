import type { UserNotificationItemDto } from '@shared/dtos/notification'
import type { BackendNotificationResponse, PushNotificationData } from '@shared/dtos/pushNotification'

export function mapBackendNotificationToUi(notification: BackendNotificationResponse): UserNotificationItemDto {
  return {
    id: notification.id,
    title: notification.title,
    message: notification.body,
    createdAt: notification.createdAt,
    userNotificationId: notification.id,
    readAt: notification.readAt,
    advertisementId: notification.advertisementId,
  }
}

export function mapBackendNotificationsToUi(notifications: BackendNotificationResponse[]): UserNotificationItemDto[] {
  return notifications.map(mapBackendNotificationToUi)
}

export function mapBackendPageToUi(
  page: { content: BackendNotificationResponse[]; page: number; size: number; totalElements: number; totalPages: number }
): { items: UserNotificationItemDto[]; page: number; size: number; totalElements: number; totalPages: number } {
  return {
    items: mapBackendNotificationsToUi(page.content),
    page: page.page,
    size: page.size,
    totalElements: page.totalElements,
    totalPages: page.totalPages,
  }
}

export function parsePushData(data: unknown): PushNotificationData | null {
  if (!data || typeof data !== 'object') return null
  const d = data as Record<string, unknown>

  const notificationId = typeof d.notificationId === 'number' ? d.notificationId : Number(d.notificationId)
  const type = typeof d.type === 'string' ? d.type : null
  const advertisementId = d.advertisementId === null ? null : (typeof d.advertisementId === 'number' ? d.advertisementId : Number(d.advertisementId))
  const url = typeof d.url === 'string' ? d.url : null

  if (!Number.isFinite(notificationId) || !type || !['WELCOME', 'NEW_PROPERTY', 'SUGGESTION'].includes(type)) {
    return null
  }

  return {
    notificationId,
    type: type as PushNotificationData['type'],
    advertisementId: Number.isFinite(advertisementId ?? 0) ? advertisementId : null,
    url,
  }
}