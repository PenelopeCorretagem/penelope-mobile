import type { UserNotificationItemDto } from '@shared/dtos/notification'
import type { BackendNotificationResponse, PushNotificationData } from '@shared/dtos/pushNotification'

export function mapBackendNotificationToUi(notification: BackendNotificationResponse): UserNotificationItemDto {
  const advertisementIds = normalizeAdvertisementIds(notification.advertisementIds, notification.advertisementId)
  return {
    id: notification.id,
    type: notification.type,
    title: notification.title,
    message: notification.body,
    createdAt: notification.createdAt,
    userNotificationId: notification.id,
    readAt: notification.readAt,
    advertisementId: notification.advertisementId ?? advertisementIds[0] ?? null,
    advertisementIds,
    advertisementCount: notification.advertisementCount ?? advertisementIds.length,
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
  const type = isNotificationType(d.type) ? d.type : null
  const advertisementId = parsePositiveId(d.advertisementId)
  const advertisementIds = normalizeAdvertisementIds(
    Array.isArray(d.advertisementIds)
      ? d.advertisementIds.map(parsePositiveId).filter((id): id is number => id !== null)
      : null,
    advertisementId,
  )
  const parsedCount = Number(d.advertisementCount)
  const advertisementCount = Number.isSafeInteger(parsedCount) && parsedCount >= 0
    ? parsedCount
    : advertisementIds.length
  const url = typeof d.url === 'string' ? d.url : null

  if (!Number.isSafeInteger(notificationId) || notificationId <= 0 || !type) {
    return null
  }

  return {
    notificationId,
    type,
    advertisementId: advertisementId ?? advertisementIds[0] ?? null,
    advertisementIds,
    advertisementCount,
    url,
  }
}

function normalizeAdvertisementIds(ids: number[] | null | undefined, advertisementId: number | null): number[] {
  const uniqueIds = new Set((ids ?? []).filter((id) => Number.isSafeInteger(id) && id > 0))
  if (advertisementId !== null) uniqueIds.add(advertisementId)
  return [...uniqueIds]
}

function parsePositiveId(value: unknown): number | null {
  const id = typeof value === 'number' ? value : Number(value)
  return Number.isSafeInteger(id) && id > 0 ? id : null
}

function isNotificationType(value: unknown): value is PushNotificationData['type'] {
  return value === 'WELCOME' || value === 'NEW_PROPERTY' || value === 'SUGGESTION'
}