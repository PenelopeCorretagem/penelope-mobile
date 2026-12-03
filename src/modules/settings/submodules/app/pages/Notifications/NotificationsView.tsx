import { Ionicons } from '@expo/vector-icons'
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import { useScrollToTop } from 'expo-router'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Alert from '@shared/components/feedback/Alert'
import { colors, spacing, styles as sharedStyles } from '@shared/styles/style'
import { useNotificationsViewModel } from './useNotificationsViewModel'

export default function NotificationsView() {
  const { t } = useTranslation()
  const scrollRef = useRef<ScrollView>(null)
  useScrollToTop(scrollRef)

  const { preferences, isLoading, error, systemPermissionGranted, updatePreference, openSystemSettings } =
    useNotificationsViewModel()

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>{t('settings.notificationSettings.loading')}</Text>
      </View>
    )
  }

  return (
    <ScrollView ref={scrollRef} style={sharedStyles.screen} contentContainerStyle={styles.content}>
      {!systemPermissionGranted && (
        <View style={styles.permissionWarning}>
          <View style={styles.warningIcon}>
            <Ionicons name="alert-circle-outline" size={24} color={colors.warning} />
          </View>
          <View style={styles.warningTextContainer}>
            <Text style={styles.warningTitle}>{t('settings.notificationSettings.permissionWarningTitle')}</Text>
            <Text style={styles.warningText}>
              {t('settings.notificationSettings.permissionWarningDescription')}
            </Text>
          </View>
          <Pressable onPress={openSystemSettings} style={styles.warningButton}>
            <Text style={styles.warningButtonText}>{t('settings.notificationSettings.openSettings')}</Text>
          </Pressable>
        </View>
      )}

      {error ? (
        <View style={styles.errorAlert}>
          <Alert message={t(error, { defaultValue: error })} />
        </View>
      ) : null}

      <SettingsSection title={t('settings.notificationSettings.preferencesTitle')}>
        <NotificationToggle
          title={t('settings.notificationSettings.pushTitle')}
          description={t('settings.notificationSettings.pushDescription')}
          icon="notifications-outline"
          value={preferences?.pushEnabled ?? true}
          onValueChange={(value) => updatePreference('pushEnabled', value)}
          disabled={!systemPermissionGranted}
        />

        <NotificationToggle
          title={t('settings.notificationSettings.newPropertiesTitle')}
          description={t('settings.notificationSettings.newPropertiesDescription')}
          icon="home-outline"
          value={preferences?.newPropertiesEnabled ?? true}
          onValueChange={(value) => updatePreference('newPropertiesEnabled', value)}
          disabled={!systemPermissionGranted || !(preferences?.pushEnabled ?? true)}
        />

        <NotificationToggle
          title={t('settings.notificationSettings.suggestionsTitle')}
          description={t('settings.notificationSettings.suggestionsDescription')}
          icon="sparkles-outline"
          value={preferences?.suggestionsEnabled ?? true}
          onValueChange={(value) => updatePreference('suggestionsEnabled', value)}
          disabled={!systemPermissionGranted || !(preferences?.pushEnabled ?? true)}
        />
      </SettingsSection>
    </ScrollView>
  )
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.list}>{children}</View>
    </View>
  )
}

function NotificationToggle({
  title,
  description,
  icon,
  value,
  onValueChange,
  disabled,
}: {
  title: string
  description: string
  icon: keyof typeof Ionicons.glyphMap
  value: boolean
  onValueChange: (value: boolean) => void
  disabled?: boolean
}) {
  return (
    <Pressable
      onPress={() => !disabled && onValueChange(!value)}
      style={[
        styles.toggleWrapper,
        disabled && styles.toggleWrapperDisabled,
      ]}
    >
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={22} color={disabled ? colors.mutedText : colors.primary} />
      </View>
      <View style={styles.textBox}>
        <Text style={[styles.title, disabled && styles.titleDisabled]}>{title}</Text>
        <Text style={[styles.description, disabled && styles.descriptionDisabled]}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: colors.surface, true: colors.primary }}
        thumbColor={disabled ? colors.mutedText : colors.white}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.mutedText,
    fontSize: 16,
  },
  permissionWarning: {
    backgroundColor: '#fff8f0',
    borderColor: colors.warning,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
    padding: spacing.md,
  },
  warningIcon: {
    marginTop: 2,
  },
  warningTextContainer: {
    flex: 1,
  },
  warningTitle: {
    color: colors.warning,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  warningText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
  },
  warningButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  warningButtonText: {
    color: colors.warning,
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  errorAlert: {
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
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
  toggleWrapper: {
    alignItems: 'center',
    borderBottomColor: colors.primaryLight,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    padding: spacing.md,
    width: '100%',
  },
  toggleWrapperDisabled: {
    opacity: 0.6,
  },
  iconBox: {
    alignItems: 'center',
    backgroundColor: '#f9edf5',
    borderRadius: 10,
    height: 42,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 42,
  },
  textBox: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  titleDisabled: {
    color: colors.mutedText,
  },
  description: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 2,
  },
  descriptionDisabled: {
    color: colors.mutedText,
  },
  infoItem: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  infoIcon: {
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  infoDescription: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 4,
  },
})