import { useEffect, useState } from 'react'
import { createNotificationsViewModel, type NotificationsViewModel } from './NotificationsModel'

export function useNotificationsViewModel() {
  const [viewModel, setViewModel] = useState<NotificationsViewModel | null>(null)
  const [preferences, setPreferences] = useState<NotificationsViewModel['preferences']>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [systemPermissionGranted, setSystemPermissionGranted] = useState(false)

  useEffect(() => {
    let mounted = true
    let unsubscribe: (() => void) | null = null

    async function init() {
      const vm = await createNotificationsViewModel()
      if (!mounted) return
      setViewModel(vm)

      unsubscribe = vm.subscribe(() => {
        if (!mounted) return
        setPreferences(vm.preferences)
        setIsLoading(vm.isLoading)
        setError(vm.error)
        setSystemPermissionGranted(vm.systemPermissionGranted)
      })

      await vm.load()
    }

    void init()

    return () => {
      mounted = false
      unsubscribe?.()
    }
  }, [])

  const updatePreference = async <K extends keyof NonNullable<NotificationsViewModel['preferences']>>(
    key: K,
    value: NonNullable<NotificationsViewModel['preferences']>[K]
  ) => {
    if (!viewModel) return
    await viewModel.updatePreference(key, value)
  }

  const openSystemSettings = () => {
    if (!viewModel) return
    viewModel.openSystemSettings()
  }

  return {
    preferences,
    isLoading,
    error,
    systemPermissionGranted,
    updatePreference,
    openSystemSettings,
  }
}