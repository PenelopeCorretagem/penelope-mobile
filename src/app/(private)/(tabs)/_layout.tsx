import { Ionicons } from '@expo/vector-icons'
import { router, Tabs } from 'expo-router'
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs/types'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, spacing, styles } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'
import { APP_ROUTES } from '@constant/routes'

type RouteWithNestedState = {
  params?: unknown
  state?: {
    index?: number
    routes?: RouteWithNestedState[]
  }
}

function getActivePropertyId(route: RouteWithNestedState | undefined) {
  let currentRoute = route
  let propertyId: string | undefined

  while (currentRoute) {
    const params = currentRoute.params
    const id = params && typeof params === 'object' && 'id' in params ? params.id : undefined
    if (typeof id === 'string' && id.trim()) propertyId = id
    if (typeof id === 'number' && Number.isInteger(id)) propertyId = String(id)
    const nestedState = currentRoute.state
    currentRoute = nestedState?.routes?.[nestedState.index ?? -1]
  }

  return propertyId
}

function CustomTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  return (
    <View style={[tabStyles.tabBar, styles.paddingTab]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key]
        const isActive = state.index === index
        const label = options.title ?? route.name

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              })
              if (event.defaultPrevented) return

              if (isActive) {
                if (router.canDismiss()) {
                  router.dismissAll()
                  requestAnimationFrame(() => {
                    emitter.emit({
                      type: 'tabPress',
                      target: route.key,
                      canPreventDefault: true,
                    })
                  })
                }
                return
              }

              if (!isActive) {
                if (route.name === APP_ROUTES.trendAnalysis) {
                  const activeTab = state.routes[state.index]
                  const propertyId = activeTab?.name === APP_ROUTES.imoveis
                    ? getActivePropertyId(activeTab)
                    : undefined
                  descriptors[route.key].navigation.navigate(route.name, { propertyId: propertyId ?? '' })
                } else {
                  navigateToTab(route.key)
                }
              }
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
        options={{ title: t('common.properties'), tabBarIcon: ({ focused, size }) => <Ionicons name="search" size={size} color={focused ? colors.primary : colors.secondaryLight} /> }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{ title: t('common.favorites'), tabBarIcon: ({ focused, size }) => <Ionicons name="heart" size={size} color={focused ? colors.primary : colors.secondaryLight} /> }}
      />
      <Tabs.Screen
        name="trend-analysis"
        options={{ title: t('trend.title'), tabBarIcon: ({ focused, size }) => <Ionicons name="stats-chart-outline" size={size} color={focused ? colors.primary : colors.secondaryLight} /> }}
      />
      <Tabs.Screen
        name="configuracoes"
        options={{ title: t('header.settings'), tabBarIcon: ({ focused, size }) => <Ionicons name="settings-outline" size={size} color={focused ? colors.primary : colors.secondaryLight} /> }}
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