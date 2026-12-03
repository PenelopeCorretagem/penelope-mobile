import type { UserNotificationItemDto } from '@shared/dtos/notification'
import { authenticatedApiRequest } from '@shared/infrastructure/apiClient'
import { API_ROUTES } from '@constant/apiRoutes'

const DEFAULT_PAGE_SIZE = 20

export interface NotificationsPage {
  items: UserNotificationItemDto[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  hasNextPage: boolean
}

export async function getUserNotifications(page = 0, size = DEFAULT_PAGE_SIZE): Promise<NotificationsPage> {
  const response = await authenticatedApiRequest<{
    content: Array<{
      id: number
      type: string
      title: string
      body: string
      advertisementId: number | null
      deepLink: string | null
      pushStatus: string
      createdAt: string
      readAt: string | null
    }>
    page: number
    size: number
    totalElements: number
    totalPages: number
    first: boolean
    last: boolean
  }>(`${API_ROUTES.users.notifications}?page=${page}&size=${size}`)

  const items: UserNotificationItemDto[] = response.content.map((n) => ({
    id: n.id,
    title: n.title,
    message: n.body,
    createdAt: n.createdAt,
    userNotificationId: n.id,
    readAt: n.readAt,
    advertisementId: n.advertisementId,
  }))

  return {
    items,
    page: response.page,
    size: response.size,
    totalElements: response.totalElements,
    totalPages: response.totalPages,
    hasNextPage: !response.last,
  }
}

export async function getAllUserNotifications(): Promise<UserNotificationItemDto[]> {
  // Para compatibilidade com código existente que espera array plano
  const allNotifications: UserNotificationItemDto[] = []
  let page = 0
  let hasNextPage = true

  while (hasNextPage) {
    const result = await getUserNotifications(page, DEFAULT_PAGE_SIZE)
    allNotifications.push(...result.items)
    hasNextPage = result.hasNextPage
    page++
  }

  return allNotifications
    .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime())
}

export async function markNotificationAsRead(userNotificationId: number): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationRead(userNotificationId), { method: 'PATCH' })
}

export async function markAllNotificationsAsRead(): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationReadAll, { method: 'PATCH' })
}

export async function softDeleteNotification(userNotificationId: number): Promise<void> {
  await authenticatedApiRequest(API_ROUTES.users.notificationById(userNotificationId), { method: 'DELETE' })
}

export async function getUnreadNotificationCount(): Promise<number> {
  const response = await authenticatedApiRequest<{ count: number }>(API_ROUTES.users.notificationUnreadCount)
  return response.count
}

export async function getNotificationPreferences(): Promise<{
  pushEnabled: boolean
  newPropertiesEnabled: boolean
  suggestionsEnabled: boolean
}> {
  return authenticatedApiRequest(API_ROUTES.users.notificationPreferences)
}

export async function updateNotificationPreferences(
  prefs: { pushEnabled: boolean; newPropertiesEnabled: boolean; suggestionsEnabled: boolean }
): Promise<{
  pushEnabled: boolean
  newPropertiesEnabled: boolean
  suggestionsEnabled: boolean
}> {
  return authenticatedApiRequest(API_ROUTES.users.notificationPreferences, {
    method: 'PUT',
    body: prefs,
  })
}