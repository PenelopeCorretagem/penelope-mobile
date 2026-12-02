import { Ionicons } from '@expo/vector-icons'
import { Tabs, useRouter } from 'expo-router'
import { StackActions } from 'expo-router/react-navigation'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, spacing, styles } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'
import { TabNavigationState } from '@react-navigation/bottom-tabs'

type CustomTabBarProps = {
  state: TabNavigationState
  descriptors: Record<string, { options: any }>
}

function CustomTabBar({ state, descriptors }: CustomTabBarProps) {
  const router = useRouter()
  return (
    <View style={[tabStyles.tabBar, styles.paddingTab]}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key]
        const isActive = state.index === index
        const label = options.title ?? route.name

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => {
              if (isActive) {
                const nestedState = route.state
                if (nestedState?.type === 'stack' && nestedState.index > 0) {
                  router.dispatch({
                    ...StackActions.popToTop(),
                    target: nestedState.key,
                  })
                }
                return
              }

              const href = route.name.replace(/\/index$/, '')
console.log('Navigating to:', href)
router.push({ pathname: `/${href}` as any })
            }}
            style={[tabStyles.tabItem, isActive && tabStyles.tabItemActive]}
          >
            {options.tabBarIcon?.({
              color: isActive ? colors.primary : colors.secondaryLight,
              size: 22,
              focused: isActive,
            })}
            <Text
              style={[
                tabStyles.tabLabel,
                { color: isActive ? colors.primary : colors.secondaryLight },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

export default function TabLayout() {
  const { t } = useTranslation()
  return (
    <Tabs
      backBehavior="history"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen
        name="imoveis"
        options={{ title: t('common.properties'), tabBarIcon: ({ color, size }) => <Ionicons name="search" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{ title: t('common.favorites'), tabBarIcon: ({ color, size }) => <Ionicons name="heart" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="trend-analysis"
        options={{ title: t('trend.title'), tabBarIcon: ({ color, size }) => <Ionicons name="stats-chart-outline" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="configuracoes"
        options={{ title: t('header.settings'), tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} /> }}
      />
    </Tabs>
  )
}

const tabStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  tabItemActive: {
    backgroundColor: '#f9edf5',
  },
  tabLabel: {
    alignSelf: 'stretch',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
})