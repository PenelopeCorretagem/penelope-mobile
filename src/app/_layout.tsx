import '../../i18n'
import { Stack } from 'expo-router'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import HeaderView from '@shared/components/layout/Header'
import { FavoritesProvider } from '@shared/context/FavoritesContext'
import { AuthProvider } from '@shared/context/AuthContext'
import { AlertDismissalProvider } from '@shared/context/AlertDismissalContext'
import { StyleSheet, View } from 'react-native'
import { colors } from '@shared/styles/style'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AlertDismissalProvider>
          <FavoritesProvider>
            <View style={styles.container}>
              <Stack screenOptions={{ headerShown: false }} />
            </View>
          </FavoritesProvider>
        </AlertDismissalProvider>
      </AuthProvider>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
})