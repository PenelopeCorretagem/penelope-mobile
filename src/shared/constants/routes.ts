export const APP_ROUTES = {
    auth: {
        login: 'login',
        cadastro: 'cadastro',
        recuperar_senha: 'recuperar-senha',
    },
    root: '',
    conta: 'configuracoes/conta',
    trendAnalysis: 'trend-analysis',
    configuracoes: 'configuracoes',
    sobre: 'configuracoes/sobre',
    contato: 'configuracoes/contato',
    senha: 'configuracoes/senha',
    recuperacao_senha: 'configuracoes/recuperar-senha',
    notificacoes: 'configuracoes/notificacoes',
    imoveis: 'imoveis',
    detalhes: 'imoveis/detalhes-imovel',
    detalhesGaleria: 'galeria',
    detalhesPlanta: 'planta',
    detalhesVideo: 'video',
    favoritos: 'favoritos',
} as const

export type AppRouteKey = keyof typeof APP_ROUTES
export type AppRoutePath =
  | (typeof APP_ROUTES.auth)[keyof typeof APP_ROUTES.auth]
  | Exclude<(typeof APP_ROUTES)[keyof typeof APP_ROUTES], typeof APP_ROUTES.auth>

const normalizePathname = (pathname: string) => pathname.replace(/^\/+|\/+$/g, '')

const getRouteCandidates = (route: string) => {
  const normalizedRoute = normalizePathname(route)

  return normalizedRoute.startsWith('auth/')
    ? [normalizedRoute]
    : [normalizedRoute, `app/${normalizedRoute}`]
}

export function isAppRouteActive(pathname: string, route: AppRoutePath) {
  const normalizedPathname = normalizePathname(pathname)

  return getRouteCandidates(route).some((candidate) => normalizedPathname === candidate)
}

export function isAuthRoute(pathname: string) {
  const normalizedPathname = normalizePathname(pathname)
  const authRoutes = Object.values(APP_ROUTES.auth).map(normalizePathname)

  return normalizedPathname === 'auth'
    || normalizedPathname.startsWith('auth/')
    || authRoutes.includes(normalizedPathname)
}

export function isEntryRoute(pathname: string) {
  return normalizePathname(pathname) === ''
}

export function isSettingsSubmoduleRoute(pathname: string) {
  const normalizedPathname = normalizePathname(pathname)

  return getRouteCandidates(APP_ROUTES.configuracoes).some(
    (candidate) => normalizedPathname.startsWith(`${candidate}/`),
  )
}

export function isSettingsRootRoute(pathname: string) {
  return isAppRouteActive(pathname, APP_ROUTES.configuracoes)
}
