import { useRef } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native'
import Section from '@shared/components/layout/Section'
import Form, { type FormField } from '@shared/components/forms/Form'
import Logo from '@shared/components/ui/Logo'
import Text from '@shared/components/ui/Text'
import type { AlertVariant } from '@shared/components/feedback/Alert'
import { colors, spacing } from '@shared/styles/style'
import { useTranslation } from 'react-i18next'

export type AuthInputField = FormField

type AuthScreenProps = {
  title: string
  subtitle: string
  fields: AuthInputField[]
  submitText: string
  submittingText?: string
  isSubmitting: boolean
  onSubmit: () => void
  onNext?: () => void
  onBack?: () => void
  isLastStep?: boolean
  step?: number
  totalSteps?: number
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

export default function AuthScreenView({
  title,
  subtitle,
  fields,
  submitText,
  submittingText,
  isSubmitting,
  onSubmit,
  onNext,
  onBack,
  isLastStep = true,
  step,
  totalSteps,
  helperLabel,
  helperHref,
  helperActionLabel,
  secondaryPrompt,
  secondaryActionLabel,
  secondaryActionHref,
  statusMessage,
  statusTitle,
  statusVariant,
  statusLoading,
}: AuthScreenProps) {
  const { t } = useTranslation()
  const scrollViewRef = useRef<ScrollView>(null)
  const scrollToFocusedField = () => {
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 250)
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.screen}>
      <ScrollView ref={scrollViewRef} automaticallyAdjustKeyboardInsets contentContainerStyle={[styles.scrollContent]} keyboardShouldPersistTaps="handled">
        <Section style={styles.formPanel}>
          <Logo width={160} height={62} color={colors.primary} style={styles.logo} />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {step && totalSteps ? <Text style={styles.stepIndicator}>{t('auth.step', { step, total: totalSteps })}</Text> : null}
          <Form
            fields={fields}
            submitText={submitText}
            submittingText={submittingText}
            isSubmitting={isSubmitting}
            onSubmit={onSubmit}
            onFieldFocus={scrollToFocusedField}
            onNext={onNext}
            onBack={onBack}
            isLastStep={isLastStep}
            helperLabel={helperLabel}
            helperHref={helperHref}
            helperActionLabel={helperActionLabel}
            secondaryPrompt={secondaryPrompt}
            secondaryActionLabel={secondaryActionLabel}
            secondaryActionHref={secondaryActionHref}
            statusMessage={statusMessage}
            statusTitle={statusTitle}
            statusVariant={statusVariant}
            statusLoading={statusLoading}
          />
        </Section>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1, width: '100%', height: '100%' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', width: '100%' },
  formPanel: { backgroundColor: colors.white, flex: 1, width: '100%' },
  logo: { marginBottom: spacing.xl },
  title: { color: colors.text, fontSize: 32, fontWeight: '700', marginBottom: spacing.sm, textTransform: 'uppercase'},
  subtitle: { color: colors.mutedText, fontSize: 16, marginBottom: spacing.xl },
  stepIndicator: { color: colors.primary, fontSize: 13, fontWeight: '700', marginBottom: spacing.md },
})
