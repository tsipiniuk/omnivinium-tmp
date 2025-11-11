/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_API: string
  readonly AUTH_API: string
  readonly VITE_LOGO_LIGHT: string
  readonly VITE_LOGO_DARK: string
  readonly VITE_MOBILE_ANDROID: string
  readonly VITE_MOBILE_IOS: string
  readonly VITE_DOCS: string
  readonly VITE_SUPPORT: string
  readonly VITE_I18N_LOCALE: string
  readonly VITE_I18N_FALLBACK_LOCALE: string
  readonly VITE_PARTNERNET_ISSUER: string
  readonly VITE_PARTNERNET_IDENTIFIER: string
  readonly VITE_PARTNERNET_FRONT_REDIRECT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
