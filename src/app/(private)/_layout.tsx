import { Redirect, Stack } from 'expo-router'
import { useEffect } from 'react'
import HeaderView from '@shared/components/layout/Header'
import { useAuth } from '@shared/context/AuthContext'
import { APP_ROUTES } from '@shared/constants/routes'
import { StyleSheet, View } from 'react-native'
import { colors } from '@shared/styles/style'
import { usePushNotifications } from '@shared/hooks/usePushNotifications'
import PushPermissionModalView from '@shared/components/layout/PushPermissionModal/PushPermissionModalView'
import { setPermissionModalComponent } from '@shared/hooks/usePushNotifications'

export default function RootLayout() {
  const { isAuthenticated, isLoading, accessToken } = useAuth()
  const {
    isPermissionModalVisible,
    handlePermissionAllow,
    handlePermissionLater,
    handlePermissionOpenSettings,
  } = usePushNotifications()

  // Registrar o componente do modal no hook
  useEffect(() => {
    setPermissionModalComponent(PushPermissionModalView)
  }, [])

  if (isLoading) return null

  if (!isAuthenticated) return <Redirect href={APP_ROUTES.auth.login} />

  return (
    <View style={styles.container}>
      <HeaderView />
      <Stack screenOptions={{ headerShown: false }} />
      <PushPermissionModalView
        visible={isPermissionModalVisible}
        onAllow={handlePermissionAllow}
        onLater={handlePermissionLater}
        onOpenSettings={handlePermissionOpenSettings}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
})