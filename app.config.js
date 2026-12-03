module.exports = ({ config }) => {
  const android = config.android ?? {}

  return {
    ...config,
    android: {
      ...android,
      googleServicesFile:
        process.env.GOOGLE_SERVICES_JSON || android.googleServicesFile || './google-services.json',
    },
  }
}
