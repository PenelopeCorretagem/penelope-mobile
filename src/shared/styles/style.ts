import { StyleSheet } from 'react-native'

export const colors = {
  primary: '#b33c8e',
  primaryLight: '#e9bedc',
  secondary: '#36221d',
  secondaryLight: '#816862',
  background: '#ebe9e9',
  surface: '#dedede',
  text: '#1f1d1f',
  mutedText: '#777676',
  white: '#ffffff',
  error: '#a52525',
  warning: '#8a4b08',
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  paddingTab: {
    paddingBottom: spacing.md + 10,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.md,
  }
})