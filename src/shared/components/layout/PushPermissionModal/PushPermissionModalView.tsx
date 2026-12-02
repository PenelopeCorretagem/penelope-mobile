import { Ionicons } from '@expo/vector-icons'
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, spacing } from '@shared/styles/style'

type PushPermissionModalViewProps = {
  visible: boolean
  onAllow: () => Promise<void>
  onLater: () => void
  onOpenSettings: () => void
}

export default function PushPermissionModalView({
  visible,
  onAllow,
  onLater,
  onOpenSettings,
}: PushPermissionModalViewProps) {
  if (!visible) return null

  return (
    <Modal animationType="slide" presentationStyle="pageSheet" transparent={false} visible={visible}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="notifications-outline" size={48} color={colors.primary} />
        </View>

        <Text style={styles.title}>Ative as notificações</Text>

        <Text style={styles.description}>
          Receba alertas de novos imóveis nas suas cidades favoritas e sugestões personalizadas
          baseadas no seu perfil. Você controla tudo nas configurações.
        </Text>

        <View style={styles.benefits}>
          {[
            { icon: 'home-outline', text: 'Novos imóveis favoritos' },
            { icon: 'sparkles-outline', text: 'Sugestões personalizadas' },
            { icon: 'settings-outline', text: 'Controle total nas configurações' },
          ].map((item, index) => (
            <View key={index} style={styles.benefitItem}>
              <Ionicons name={item.icon} size={20} color={colors.primary} />
              <Text style={styles.benefitText}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttons}>
          <Pressable accessibilityRole="button" onPress={onLater} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Agora não</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onAllow}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Ativar notificações</Text>
          </Pressable>
        </View>

        <Pressable accessibilityRole="button" onPress={onOpenSettings} style={styles.settingsButton}>
          <Text style={styles.settingsButtonText}>
            Permissão negada? Abrir configurações do app
          </Text>
        </Pressable>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    flex: 1,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  description: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  benefits: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  benefitItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  benefitText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '500',
  },
  buttons: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: spacing.md,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderColor: colors.primaryLight,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: spacing.md,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  settingsButton: {
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
  },
  settingsButtonText: {
    color: colors.mutedText,
    fontSize: 13,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
})