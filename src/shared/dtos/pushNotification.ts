import type { NotificationType } from '@shared/dtos/notification'
export type { NotificationType } from '@shared/dtos/notification'

export type PushStatus = 'PENDING' | 'SENT' | 'FAILED' | 'SKIPPED'

export type PushNotificationData = {
  notificationId: number
  type: NotificationType
  advertisementId: number | null
  advertisementIds: number[]
  advertisementCount: number
  url: string | null
}

export type BackendNotificationResponse = {
  id: number
  type: NotificationType
  title: string
  body: string
  advertisementId: number | null
  advertisementIds?: number[] | null
  advertisementCount?: number
  deepLink: string | null
  pushStatus: PushStatus
  createdAt: string
  readAt: string | null
}

export type BackendNotificationPage = {
  content: BackendNotificationResponse[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export type BackendUnreadCountResponse = {
  count: number
}

export type BackendNotificationPreferencesResponse = {
  pushEnabled: boolean
  newPropertiesEnabled: boolean
  suggestionsEnabled: boolean
}

export type BackendNotificationPreferencesRequest = {
  pushEnabled: boolean
  newPropertiesEnabled: boolean
  suggestionsEnabled: boolean
}

export type BackendDeviceTokenRequest = {
  expoPushToken: string
  platform: 'IOS' | 'ANDROID'
}

export type BackendDeviceTokenResponse = {
  expoPushToken: string
  platform: string
  active: boolean
  lastSeenAt: string
}