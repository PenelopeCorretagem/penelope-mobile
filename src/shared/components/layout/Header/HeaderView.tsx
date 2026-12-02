import { Ionicons } from '@expo/vector-icons'
import { router, usePathname } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { isSettingsRootRoute, isSettingsSubmoduleRoute } from '@constant/routes'
import SearchModalView from '@shared/components/layout/SearchModal'
import NotificationsModalView from '@shared/components/layout/NotificationsModal'
import { getUnreadNotificationCount } from '@service-penelopec/notificationService'
import { useAuth } from '@shared/context/AuthContext'
import Logo from '@shared/components/ui/Logo'
import { colors, spacing } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'

export default function HeaderView() {
  const pathname = usePathname()
  const { isAuthenticated } = useAuth()
  const { t } = useTranslation()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0)
  const isSettingsSubmodule = isSettingsSubmoduleRoute(pathname)

  const refreshUnreadNotificationCount = useCallback(() => {
    if (!isAuthenticated) {
      setUnreadNotificationCount(0)
      return
    }

    void getUnreadNotificationCount()
      .then(setUnreadNotificationCount)
      .catch((error) => console.error('Falha ao carregar contador de notificações', error))
  }, [isAuthenticated])

  useEffect(() => {
    refreshUnreadNotificationCount()
  }, [refreshUnreadNotificationCount])

  if (isSettingsSubmodule) {
    return (
      <SafeAreaView edges={['top']} style={headerStyles.container}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={() => router.back()}
          style={headerStyles.iconButton}
        >
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </Pressable>
        <View style={headerStyles.titleContainer}>
          <Text style={headerStyles.title}>{t('header.settings')}</Text>
        </View>
        <View style={headerStyles.actionSpacer} />
      </SafeAreaView>
    )
  }

  return (
    <>
      <SafeAreaView edges={['top']} style={headerStyles.container}>
        <Logo width={110} height={42} color={colors.primary} />

        <View style={headerStyles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('header.search')}
            onPress={() => setIsSearchOpen(true)}
            style={headerStyles.iconButton}
          >
            <Ionicons name="search-outline" size={20} color={colors.secondary} />
          </Pressable>

          {isAuthenticated ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('header.notifications')}
              onPress={() => setIsNotificationsOpen(true)}
              style={headerStyles.notificationButton}
            >
              <Ionicons name="notifications-outline" size={20} color={colors.secondary} />
              {unreadNotificationCount > 0 ? <View style={headerStyles.notificationDot} /> : null}
            </Pressable>
          ) : null}
        </View>
      </SafeAreaView>

      <SearchModalView visible={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      {isAuthenticated ? (
        <NotificationsModalView
          onClose={() => {
            setIsNotificationsOpen(false)
            refreshUnreadNotificationCount()
          }}
          onUnreadCountChange={setUnreadNotificationCount}
          visible={isNotificationsOpen}
        />
      ) : null}
    </>
  )
}

const headerStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomColor: colors.primaryLight,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 10,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  titleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  actionSpacer: {
    minWidth: 38,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: '#f9edf5',
    borderRadius: 999,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  notificationButton: {
    alignItems: 'center',
    backgroundColor: '#f9edf5',
    borderRadius: 999,
    height: 38,
    justifyContent: 'center',
    position: 'relative',
    width: 38,
  },
  notificationDot: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    height: 8,
    position: 'absolute',
    right: 8,
    top: 7,
    width: 8,
  },
})
