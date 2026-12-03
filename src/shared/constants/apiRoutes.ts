export const API_ROUTES = {
  auth: {
    login: '/v1/auth/login',
    register: '/v1/auth/register',
    forgotPassword: '/v1/auth/forgot-password',
    validateAccessToken: '/v1/auth/validate-access-token',
  },
  advertisements: {
    collection: '/v1/advertisements',
    byId: (id: number) => `/v1/advertisements/${id}`,
  },
  estates: {
    badges: (estateId: number) => `/v1/estates/${estateId}/badges`,
  },
  propertySearch: {
    interpret: '/v1/property-search/interpret',
  },
  marketTrends: {
    neighborhoods: '/v1/market-trends/neighborhoods',
    seriesByNeighborhood: (key: string) =>
      `/v1/market-trends/neighborhoods/${encodeURIComponent(key)}`,
    forecastByNeighborhood: (key: string) =>
      `/v1/market-trends/neighborhoods/${encodeURIComponent(key)}/forecast`,
    forecastExplanationByNeighborhood: (key: string) =>
      `/v1/market-trends/neighborhoods/${encodeURIComponent(key)}/forecast/explanation`,
  },
  users: {
    me: '/v1/users/me',
    favorites: '/v1/users/me/favorites',
    favoriteByAdvertisementId: (advertisementId: number) =>
      `/v1/users/me/favorites/${advertisementId}`,
    notifications: '/v1/users/me/notifications',
    notificationById: (userNotificationId: number) =>
      `/v1/users/me/notifications/${userNotificationId}`,
    notificationRead: (userNotificationId: number) =>
      `/v1/users/me/notifications/${userNotificationId}/read`,
    notificationUnreadCount: '/v1/users/me/notifications/unread-count',
    notificationReadAll: '/v1/users/me/notifications/read-all',
    notificationPreferences: '/v1/users/me/notifications/preferences',
  },
  devices: {
    collection: '/v1/devices',
    byToken: (expoPushToken: string) => `/v1/devices/${encodeURIComponent(expoPushToken)}`,
  },
  propertyMedia: {
    collection: '/imagem_empreendimento',
    types: '/tipo_imagem',
  },
} as const