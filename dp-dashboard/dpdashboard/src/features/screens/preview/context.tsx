import { createContext, useContext, type ReactNode } from 'react'
import arJson from './assets/ar.json'
import enJson from './assets/en.json'

/**
 * The 10 dashboard colors as the Flutter app names them (`ScreenColors`), plus the bottom bar's own
 * colors. Already resolved: screen override ?? global ?? the app's bundled fallback.
 */
export interface PreviewColors {
  primary: string
  secondary: string
  background: string
  card: string
  border: string
  textPrimary: string
  textSecondary: string
  icon: string
  button: string
  buttonText: string
  /** Bottom bar only: home button gradient start/end ('' = the app's default purple gradient). */
  homeIconStart: string
  homeIconEnd: string
  /** Bottom bar background ('' = card). */
  navBackground: string
}

export type AppLang = 'ar' | 'en'

export interface PreviewContextValue {
  /** Colors of the screen being edited. */
  c: PreviewColors
  /** Colors outside the edited screen (e.g. the bottom bar under the home tab): the global ones. */
  global: PreviewColors
  isDark: boolean
  isRtl: boolean
  lang: AppLang
  screenKey: string
  /** Bottom bar colors when they differ from both [c] and [global] (the bar previewed under another tab). */
  nav?: PreviewColors
  /** App translation (`assets/translations/*.json` of the Flutter app), `{name}` args replaced. */
  tr: (key: string, args?: Record<string, string | number>) => string
}

const PreviewContext = createContext<PreviewContextValue | null>(null)

export function PreviewProvider({ value, children }: { value: PreviewContextValue; children: ReactNode }) {
  return <PreviewContext.Provider value={value}>{children}</PreviewContext.Provider>
}

export function usePreview(): PreviewContextValue {
  const ctx = useContext(PreviewContext)
  if (!ctx) throw new Error('usePreview must be used inside <PreviewProvider>')
  return ctx
}

const DICTS: Record<AppLang, Record<string, string>> = {
  ar: arJson as Record<string, string>,
  en: enJson as Record<string, string>,
}

export function makeTr(lang: AppLang) {
  return (key: string, args?: Record<string, string | number>) => {
    let text = DICTS[lang][key] ?? DICTS.en[key] ?? key
    if (args) {
      for (const [k, v] of Object.entries(args)) text = text.split(`{${k}}`).join(String(v))
    }
    return text
  }
}

/** `#RRGGBB` + alpha (0..1) → `rgba(...)`, like Flutter's `withValues(alpha:)`. */
export function alpha(hex: string, a: number): string {
  const h = hex.replace('#', '')
  if (h.length !== 6) return hex
  const n = parseInt(h, 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}
