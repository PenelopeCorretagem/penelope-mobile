import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useScrollToTop } from 'expo-router'
import { useRef } from 'react'
import { Alert, Image, LayoutAnimation, Platform, Pressable, ScrollView, StyleSheet, Text, UIManager, View } from 'react-native'
import { useAuth } from '@shared/context/AuthContext'
import { APP_ROUTES } from '@shared/constants/routes'
import SettingsOption from '../../components/SettingsOption'
import { getProfileInitials } from '@settings/submodules/acount/pages/Account/ProfileModel'
import { useProfileViewModel } from '@settings/submodules/acount/pages/Account/useProfileViewModel'
import { colors, spacing, styles as sharedStyles } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'
import { useSettingsViewModel } from './useSettingsViewModel'

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true)
}

const LANGUAGE_DROPDOWN_LAYOUT = LayoutAnimation.create(
  160,
  LayoutAnimation.Types.easeInEaseOut,
  LayoutAnimation.Properties.opacity,
)

export default function SettingsView() {
  const scrollRef = useRef<ScrollView>(null)
  useScrollToTop(scrollRef)
  const { deleteAccount, logout } = useAuth()
  const { profile, isLoading, error } = useProfileViewModel()
  const { t } = useTranslation()
  const {
    activeLanguage,
    isLanguageListOpen,
    selectLanguage,
    supportedLanguages,
    toggleLanguageList,
  } = useSettingsViewModel()

  const handleToggleLanguageList = () => {
    LayoutAnimation.configureNext(LANGUAGE_DROPDOWN_LAYOUT)
    toggleLanguageList()
  }

  const handleSelectLanguage = (language: string) => {
    LayoutAnimation.configureNext(LANGUAGE_DROPDOWN_LAYOUT)
    selectLanguage(language)
  }

  const options = {
    profile: { title: t('settings.profile'), description: t('settings.profileDescription'), icon: 'person-circle-outline' as const, href: APP_ROUTES.conta },
    password: { title: t('settings.changePassword'), description: t('settings.changePasswordDescription'), icon: 'lock-closed-outline' as const, href: APP_ROUTES.senha },
    notifications: { title: t('settings.notifications'), description: t('settings.notificationsDescription'), icon: 'notifications-outline' as const, href: APP_ROUTES.notificacoes },
    contact: { title: t('settings.contact'), description: t('settings.contactDescription'), icon: 'mail-outline' as const, href: APP_ROUTES.contato },
    about: { title: t('settings.about'), description: t('settings.aboutDescription'), icon: 'information-circle-outline' as const, href: APP_ROUTES.sobre },
    logout: { title: t('settings.logout'), description: t('settings.logoutDescription'), href: APP_ROUTES.root, icon: 'log-out-outline' as const },
  }

  return (
    <ScrollView ref={scrollRef} style={sharedStyles.screen} contentContainerStyle={styles.content}>
      <Pressable style={styles.userHeader} onPress={() => router.push(APP_ROUTES.conta)} accessibilityRole="button">
        <View style={styles.avatar}>
          {profile.profileImage ? <Image source={{ uri: profile.profileImage }} style={styles.avatarImage} /> : <Text style={styles.avatarText}>{getProfileInitials(profile.name)}</Text>}
        </View>
        <View style={styles.userCopy}>
          <Text style={styles.greeting}>{t('settings.hello')}</Text>
          <Text style={styles.userName}>{isLoading ? t('common.loading') : profile.name}</Text>
          {error ? <Text style={styles.errorText}>{t(error, { defaultValue: error })}</Text> : null}
        </View>
        <Ionicons name="create-outline" size={22} color={colors.primary} />
      </Pressable>

      <SettingsSection title={t('settings.account')}>
        <SettingsOption {...options.profile} />
        <SettingsOption {...options.password} />
        <SettingsOption
          title={t('settings.deleteAccount')}
          description={t('settings.deleteDescription')}
          icon="trash-outline"
          tone="danger"
          onPress={() => {
            Alert.alert(
              t('settings.deleteAccount'),
              t('settings.deleteWarning'),
              [
                { text: t('common.cancel'), style: 'cancel' },
                {
                  text: t('settings.deleteAccount'),
                  style: 'destructive',
                  onPress: () => {
                    deleteAccount()
                    router.replace(`/${APP_ROUTES.root}`)
                  },
                },
              ],
            )
          }}
        />
      </SettingsSection>

      <SettingsSection title={t('settings.application')}>
        <SettingsOption {...options.notifications} />
        <SettingsOption {...options.contact} />
        <SettingsOption {...options.about} />
        <SettingsOption
          title={t('settings.language')}
          description={`${t('settings.languageDescription')}: ${getLanguageLabel(activeLanguage, t)}`}
          icon="language-outline"
          isExpanded={isLanguageListOpen}
          onPress={handleToggleLanguageList}
        />
        {isLanguageListOpen ? (
          <View
            accessibilityRole="menu"
            importantForAccessibility="yes"
            style={styles.languageList}
          >
            {supportedLanguages.map((language) => {
              const isSelected = language === activeLanguage

              return (
                <Pressable
                  key={language}
                  accessibilityRole="menuitem"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => handleSelectLanguage(language)}
                  style={[styles.languageOption, isSelected && styles.languageOptionSelected]}
                >
                  <Text style={[styles.languageText, isSelected && styles.selectedLanguageText]}>
                    {getLanguageLabel(language, t)}
                  </Text>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={20}
                    color={isSelected ? colors.primary : colors.mutedText}
                  />
                </Pressable>
              )
            })}
          </View>
        ) : null}
        <SettingsOption
          {...options.logout}
          tone="danger"
          onPress={() => {
            logout()
            router.replace(`/${APP_ROUTES.root}`)
          }}
        />
      </SettingsSection>
    </ScrollView>
  )
}

function getLanguageLabel(language: string, t: (key: string) => string) {
  const labels: Record<string, string> = {
    en: t('settings.english'),
    pt: t('settings.portuguese'),
  }

  return labels[language] ?? language
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.list}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
  },
  userHeader: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomColor: colors.primaryLight,
    borderBottomWidth: 1,
    flexDirection: 'row',
    padding: spacing.lg,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 32,
    height: 64,
    justifyContent: 'center',
    marginRight: spacing.md,
    overflow: 'hidden',
    width: 64,
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  avatarImage: { height: '100%', width: '100%' },
  userCopy: {
    flex: 1,
  },
  greeting: {
    color: colors.mutedText,
    fontSize: 13,
  },
  userName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  errorText: { color: colors.error, fontSize: 12, marginTop: 4 },
  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  sectionTitle: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  list: {
    backgroundColor: colors.white,
    borderRadius: 12,
  },
  languageList: {
    backgroundColor: colors.white,
    borderBottomColor: colors.primaryLight,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingBottom: spacing.sm,
    paddingLeft: spacing.xl + spacing.md,
    paddingRight: spacing.sm,
    paddingTop: spacing.sm,
  },
  languageOption: {
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  languageOptionSelected: {
    backgroundColor: '#f9edf5',
  },
  languageText: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
  },
  selectedLanguageText: {
    color: colors.primary,
    fontWeight: '700',
  },
})
