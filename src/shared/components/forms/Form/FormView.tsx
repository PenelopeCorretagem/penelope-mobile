import { router } from 'expo-router'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useEffect, useRef, useState } from 'react'
import { Animated, Dimensions, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import Button from '@shared/components/ui/Button'
import Text from '@shared/components/ui/Text'
import Alert, { type AlertVariant } from '@shared/components/feedback/Alert'
import { APP_ROUTES } from '@constant/routes'
import { colors, spacing } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'

export type FormField = {
  key: string
  label: string
  placeholder: string
  value: string
  type?: 'text' | 'date'
  secureTextEntry?: boolean
  showPasswordToggle?: boolean
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
  keyboardType?: 'default' | 'email-address' | 'numeric'
  inputBackgroundColor?: string
  error?: string
  onChangeText: (value: string) => void
}

type FormProps = {
  fields: FormField[]
  submitText: string
  submittingText?: string
  isSubmitting: boolean
  onSubmit: () => void
  onFieldFocus?: () => void
  onNext?: () => void
  onBack?: () => void
  isLastStep?: boolean
  helperLabel?: string
  helperHref?: string
  helperActionLabel?: string
  secondaryPrompt?: string
  secondaryActionLabel?: string
  secondaryActionHref?: string
  statusMessage?: string
  statusTitle?: string
  statusVariant?: AlertVariant
  statusLoading?: boolean
}

export default function FormView({
  fields,
  submitText,
  submittingText,
  isSubmitting,
  onSubmit,
  onFieldFocus,
  onNext,
  onBack,
  isLastStep = true,
  helperLabel,
  helperHref = `/${APP_ROUTES.auth.login}`,
  helperActionLabel,
  secondaryPrompt,
  secondaryActionLabel,
  secondaryActionHref,
  statusMessage,
  statusTitle,
  statusVariant,
  statusLoading = false,
}: FormProps) {
  const { t } = useTranslation()
  const [activeDateField, setActiveDateField] = useState<string | null>(null)
  const [passwordVisibility, setPasswordVisibility] = useState<Record<string, boolean>>({})
  const slideX = useRef(new Animated.Value(0)).current
  const fieldKeys = fields.map((field) => field.key).join('|')

  useEffect(() => {
    slideX.setValue(Dimensions.get('window').width)
    Animated.timing(slideX, { toValue: 0, duration: 280, useNativeDriver: Platform.OS !== 'web' }).start()
  }, [fieldKeys, slideX])

  const handleDateValueChange = (field: FormField, selectedDate?: Date) => {
    if (!selectedDate) return
    if (Platform.OS !== 'ios') setActiveDateField(null)
    const day = String(selectedDate.getDate()).padStart(2, '0')
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
    field.onChangeText(`${day}/${month}/${selectedDate.getFullYear()}`)
  }

  return (
    <Animated.View style={[styles.form, { transform: [{ translateX: slideX }] }]}>
      {fields.map((field) => {
        const isPasswordVisible = passwordVisibility[field.key] ?? false
        const textInput = (
          <TextInput
            value={field.value}
            placeholder={field.placeholder}
            placeholderTextColor={colors.mutedText}
            secureTextEntry={field.secureTextEntry && !(field.showPasswordToggle && isPasswordVisible)}
            autoCapitalize={field.autoCapitalize ?? 'none'}
            keyboardType={field.keyboardType ?? 'default'}
            onChangeText={field.onChangeText}
            onFocus={onFieldFocus}
            style={[
              styles.input,
              field.showPasswordToggle ? styles.inputWithPasswordToggle : null,
              { backgroundColor: field.inputBackgroundColor ?? colors.surface },
              field.error ? styles.inputError : null,
            ]}
          />
        )

        return (
          <View key={field.key} style={styles.fieldGroup}>
            <Text style={styles.label}>{field.label}</Text>
            {field.type === 'date' ? (
              <>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setActiveDateField(field.key)}
                  style={[styles.input, { backgroundColor: field.inputBackgroundColor ?? colors.surface }, field.error ? styles.inputError : null]}
                >
                  <Text style={field.value ? styles.inputText : styles.placeholderText}>
                    {field.value || field.placeholder}
                  </Text>
                </Pressable>
                {activeDateField === field.key ? (
                  <DateTimePicker
                    value={new Date()}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    maximumDate={new Date()}
                    onValueChange={(_, selectedDate) => handleDateValueChange(field, selectedDate)}
                    onDismiss={() => setActiveDateField(null)}
                  />
                ) : null}
              </>
            ) : field.showPasswordToggle ? (
              <View style={styles.passwordInputWrapper}>
                {textInput}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t(isPasswordVisible ? 'auth.hidePassword' : 'auth.showPassword')}
                  onPress={() => setPasswordVisibility((current) => ({
                    ...current,
                    [field.key]: !isPasswordVisible,
                  }))}
                  style={styles.passwordToggle}
                >
                  <Ionicons
                    name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.secondaryLight}
                  />
                </Pressable>
              </View>
            ) : textInput}
            {field.error ? <Text style={styles.errorText}>{field.error}</Text> : null}
          </View>
        )
      })}

      <View style={styles.actionsRow}>
        {onBack ? <Button onPress={onBack} 
        label={t('common.back')}
        style={styles.backButton}/>
         : null}
        <Button
          onPress={isLastStep ? onSubmit : onNext}
          disabled={isSubmitting}
          label={statusVariant === 'success' ? t('form.done') : isSubmitting ? (submittingText ?? submitText) : isLastStep ? submitText : t('common.continue')}
          style={[styles.primaryButton, !isLastStep && styles.primaryButtonWithBack, isSubmitting && styles.primaryButtonDisabled]}
        />
      </View>

      {statusMessage ? (
        <View style={styles.statusContainer}>
          <Alert message={statusMessage} title={statusTitle} presentation="modal" variant={statusVariant} loading={statusLoading} />
        </View>
      ) : null}
      {helperLabel && helperActionLabel ? <LinkRow label={helperLabel} actionLabel={helperActionLabel} href={helperHref} /> : null}
      {secondaryPrompt && secondaryActionLabel && secondaryActionHref ? <LinkRow label={secondaryPrompt} actionLabel={secondaryActionLabel} href={secondaryActionHref} /> : null}
    </Animated.View>
  )
}

function LinkRow({ label, actionLabel, href }: { label: string; actionLabel: string; href: string }) {
  return (
    <View style={styles.inlineLinkRow}>
      <Text style={styles.inlineText}>{label}</Text>
      <Pressable onPress={() => router.push(href)}><Text style={styles.linkText}>{actionLabel}</Text></Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  form: { width: '100%' },
  fieldGroup: { marginBottom: spacing.md, width: '100%' },
  label: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: spacing.sm, textAlign: 'left' },
  input: { backgroundColor: colors.surface, borderColor: '#e3dfe0', borderRadius: 12, borderWidth: 1, color: colors.text, fontSize: 16, paddingHorizontal: spacing.md, paddingVertical: spacing.md, width: '100%',  textAlign: 'left' },
  passwordInputWrapper: { position: 'relative', width: '100%' },
  inputWithPasswordToggle: { paddingRight: 48 },
  passwordToggle: { alignItems: 'center', bottom: 0, justifyContent: 'center', position: 'absolute', right: 0, top: 0, width: 48 },
  inputText: { color: colors.text, fontSize: 16, textAlign: 'left' },
  placeholderText: { color: colors.mutedText, fontSize: 16,  textAlign: 'left' },
  inputError: { backgroundColor: '#fff5f5', borderColor: colors.error },
  errorText: { color: colors.error, fontSize: 12, marginTop: 6 },
  actionsRow: { alignItems: 'stretch', flexDirection: 'row', gap: spacing.md },
  primaryButton: { backgroundColor: colors.primary, borderRadius: 12, flex: 1, marginTop: spacing.md, paddingVertical: spacing.md },
  primaryButtonWithBack: { flex: 1 },
  primaryButtonDisabled: { opacity: 0.7 },
  backButton: { borderRadius: 12, flex: 1, marginTop: spacing.md, paddingVertical: spacing.md },
  statusContainer: { marginTop: spacing.md },
  inlineLinkRow: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.md, width: '100%' },
  inlineText: { color: colors.secondary, fontSize: 14 },
  linkText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
})