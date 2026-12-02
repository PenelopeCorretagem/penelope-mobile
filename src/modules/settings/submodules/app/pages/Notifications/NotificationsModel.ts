import type { UserNotificationItemDto } from '@shared/dtos/notification'
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from '@service-penelopec/notificationService'
import { getAccessToken } from '@shared/infrastructure/authTokenStorage'
import * as Notifications from 'expo-notifications'
import { Linking, Platform } from 'react-native'

export type NotificationPreferences = {
  pushEnabled: boolean
  newPropertiesEnabled: boolean
  suggestionsEnabled: boolean
}

export type NotificationsViewModel = {
  preferences: NotificationPreferences | null
  isLoading: boolean
  error: string | null
  systemPermissionGranted: boolean
  load: () => Promise<void>
  updatePreference: <K extends keyof NotificationPreferences>(
    key: K,
    value: NotificationPreferences[K]
  ) => Promise<void>
  checkSystemPermission: () => Promise<void>
  openSystemSettings: () => void
}

export async function createNotificationsViewModel(): Promise<NotificationsViewModel> {
  let preferences: NotificationPreferences | null = null
  let isLoading = false
  let error: string | null = null
  let systemPermissionGranted = false

  const listeners: Array<() => void> = []

  const notify = () => listeners.forEach((l) => l())

  const load = async () => {
    isLoading = true
    error = null
    notify()

    try {
      const prefs = await getNotificationPreferences()
      preferences = prefs
      await checkSystemPermission()
    } catch (err) {
      console.error('Falha ao carregar preferências de notificação', err)
      error = 'Não foi possível carregar as preferências.'
    } finally {
      isLoading = false
      notify()
    }
  }

  const checkSystemPermission = async () => {
    try {
      const { status } = await Notifications.getPermissionsAsync()
      systemPermissionGranted = status === 'granted'
      notify()
    } catch {
      systemPermissionGranted = false
      notify()
    }
  }

  const updatePreference = async <K extends keyof NotificationPreferences>(
    key: K,
    value: NotificationPreferences[K]
  ) => {
    if (!preferences) return

    const previousValue = preferences[key]
    preferences = { ...preferences, [key]: value }
    notify()

    try {
      await updateNotificationPreferences(preferences)
    } catch (err) {
      console.error('Falha ao atualizar preferência', err)
      preferences = { ...preferences, [key]: previousValue }
      error = 'Não foi possível atualizar. Tente novamente.'
      notify()
    }
  }

  const openSystemSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:')
    } else {
      Linking.openSettings()
    }
  }

  return {
    get preferences() { return preferences },
    get isLoading() { return isLoading },
    get error() { return error },
    get systemPermissionGranted() { return systemPermissionGranted },
    load,
    updatePreference,
    checkSystemPermission,
    openSystemSettings,
    subscribe: (listener: () => void) => {
      listeners.push(listener)
      return () => {
        const idx = listeners.indexOf(listener)
        if (idx >= 0) listeners.splice(idx, 1)
      }
    },
  }
}