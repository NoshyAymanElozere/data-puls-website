import { useMemo, type ComponentType } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { ScreenThemeValues } from '../api/useScreens'
import { HEX_COLOR_REGEX, type ThemeMode } from '../constants'
import type { ScreenFormValues } from '../pages/validationSchema'
import { makeTr, PreviewProvider, type AppLang, type PreviewColors } from './context'
import { PhoneFrame } from './shared'
import { authPreviews } from './screens/auth'
import { mainPreviews } from './screens/main'
import { scannerPreviews } from './screens/scanner'
import { accountPreviews } from './screens/account'

/** One preview per screen key, each a copy of the app's real screen. */
const PREVIEWS: Record<string, ComponentType> = {
  ...authPreviews,
  ...mainPreviews,
  ...scannerPreviews,
  ...accountPreviews,
}

/** The global theme shows on every screen; preview it on the home tab. */
const FALLBACK_SCREEN = 'home'

/** The app's bundled colors (`ScreenColors.light` / `.dark`), used when neither the screen nor global sets one. */
const APP_DEFAULTS: Record<ThemeMode, PreviewColors> = {
  light: {
    primary: '#F07522',
    secondary: '#291B4E',
    background: '#FCF8ED',
    card: '#FFFFFF',
    border: '#E0D5C6',
    textPrimary: '#291B4E',
    textSecondary: '#736A86',
    icon: '#736A86',
    button: '#F07522',
    buttonText: '#FFFFFF',
    homeIconStart: '',
    homeIconEnd: '',
    navBackground: '',
  },
  dark: {
    primary: '#F07522',
    secondary: '#8E7CC3',
    background: '#150D28',
    card: '#221838',
    border: '#3A2F55',
    textPrimary: '#FCF8ED',
    textSecondary: '#B3ABC4',
    icon: '#B3ABC4',
    button: '#F07522',
    buttonText: '#FFFFFF',
    homeIconStart: '',
    homeIconEnd: '',
    navBackground: '',
  },
}

const FIELD_MAP: Record<keyof PreviewColors, string> = {
  primary: 'primary_color',
  secondary: 'secondary_color',
  background: 'background_color',
  card: 'card_color',
  border: 'border_color',
  textPrimary: 'text_primary_color',
  textSecondary: 'text_secondary_color',
  icon: 'icon_color',
  button: 'button_color',
  buttonText: 'button_text_color',
  homeIconStart: 'home_icon_background_color',
  homeIconEnd: 'home_icon_background_end_color',
  navBackground: 'nav_background_color',
}

/** A theme mode's values (form values or an API theme object); unknown fields are ignored. */
type ColorSource = object | null | undefined

/** First valid `#RRGGBB` of [sources] per field, like the app's `global.merge(override)`. */
function resolveColors(mode: ThemeMode, ...sources: ColorSource[]): PreviewColors {
  const result = { ...APP_DEFAULTS[mode] }
  for (const key of Object.keys(FIELD_MAP) as (keyof PreviewColors)[]) {
    for (const source of sources) {
      const value = (source as Record<string, unknown> | null | undefined)?.[FIELD_MAP[key]]
      if (typeof value === 'string' && HEX_COLOR_REGEX.test(value)) {
        result[key] = value.toUpperCase()
        break
      }
    }
  }
  return result
}

interface ScreenPreviewViewProps {
  screenKey: string
  mode: ThemeMode
  isGlobal: boolean
  /** This screen's own values for [mode] ('' / missing = inherit). */
  values: ColorSource
  /** Global theme values for this mode (null for the global row itself). */
  globalValues: ColorSource
  width?: number
}

/**
 * The real app screen drawn with these colors:
 * color = this screen's value ?? global value ?? the app's default, as the app resolves it.
 */
export function ScreenPreviewView({ screenKey, mode, isGlobal, values, globalValues, width }: ScreenPreviewViewProps) {
  const { i18n } = useTranslation()
  const lang: AppLang = i18n.language === 'ar' ? 'ar' : 'en'
  const tr = useMemo(() => makeTr(lang), [lang])

  const global = isGlobal ? resolveColors(mode, values) : resolveColors(mode, globalValues)
  const c = isGlobal ? global : resolveColors(mode, values, globalValues)

  const Screen = PREVIEWS[screenKey] ?? PREVIEWS[FALLBACK_SCREEN] ?? PREVIEWS.login

  return (
    <PreviewProvider value={{ c, global, isDark: mode === 'dark', isRtl: lang === 'ar', lang, screenKey, tr }}>
      <PhoneFrame width={width}>
        <Screen />
      </PhoneFrame>
    </PreviewProvider>
  )
}

interface ScreenPreviewProps {
  screenKey: string
  mode: ThemeMode
  isGlobal: boolean
  globalValues: ScreenThemeValues | null
  width?: number
}

/** Live preview inside the screen editor: redrawn from the form values on every change. */
export function ScreenPreview({ screenKey, mode, isGlobal, globalValues, width }: ScreenPreviewProps) {
  const { control } = useFormContext<ScreenFormValues>()
  const values = useWatch({ control, name: `theme.${mode}` })
  return (
    <ScreenPreviewView
      screenKey={screenKey}
      mode={mode}
      isGlobal={isGlobal}
      values={values as ColorSource}
      globalValues={globalValues as ColorSource}
      width={width}
    />
  )
}
