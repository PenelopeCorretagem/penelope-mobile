import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { StackActions } from 'expo-router/react-navigation'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, spacing, styles } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'
import { APP_ROUTES } from '@constant/routes'

function getActivePropertyId(route: any) {
  let currentRoute = route
  let propertyId: string | undefined

  while (currentRoute) {
    const id = currentRoute.params?.id
    if (typeof id === 'string' && id.trim()) propertyId = id
    if (typeof id === 'number' && Number.isInteger(id)) propertyId = String(id)
    const nestedState = currentRoute.state
    currentRoute = nestedState?.routes?.[nestedState.index]
  }

  return propertyId
}

function CustomTabBar({ state, descriptors, navigation }: any) {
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
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              })
              if (event.defaultPrevented) return

              if (isActive) {
                const nestedState = route.state
                if (nestedState?.type === 'stack' && nestedState.index > 0) {
                  navigation.dispatch({
                    ...StackActions.popToTop(),
                    target: nestedState.key,
                  })
                  requestAnimationFrame(() => {
                    navigation.emit({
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
                  navigation.navigate(route.name, { propertyId: propertyId ?? '' })
                } else {
                  navigation.navigate(route.name)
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