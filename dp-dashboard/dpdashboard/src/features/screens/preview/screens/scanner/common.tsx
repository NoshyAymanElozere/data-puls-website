import type { CSSProperties, ReactNode } from 'react'
import { PreviewProvider, usePreview, type PreviewColors } from '../../context'

/** Flutter `Colors.*` material swatches used by the scanner / family / reports screens. */
export const MC = {
  blue: '#2196F3',
  blue300: '#64B5F6',
  blue500: '#2196F3',
  blue600: '#1E88E5',
  blue700: '#1976D2',
  indigo: '#3F51B5',
  indigo600: '#3949AB',
  purple: '#9C27B0',
  purple300: '#BA68C8',
  purple400: '#AB47BC',
  purple500: '#9C27B0',
  purple600: '#8E24AA',
  purple700: '#7B1FA2',
  amber: '#FFC107',
  amber300: '#FFD54F',
  amber500: '#FFC107',
  amber600: '#FFB300',
  amber700: '#FFA000',
  green: '#4CAF50',
  green400: '#66BB6A',
  green500: '#4CAF50',
  green600: '#43A047',
  green700: '#388E3C',
  green800: '#2E7D32',
  teal: '#009688',
  teal300: '#4DB6AC',
  teal400: '#26A69A',
  teal500: '#009688',
  teal600: '#00897B',
  teal700: '#00796B',
  cyan: '#00BCD4',
  cyan300: '#4DD0E1',
  cyan400: '#26C6DA',
  cyan500: '#00BCD4',
  cyan600: '#00ACC1',
  cyan700: '#0097A7',
  red: '#F44336',
  red500: '#F44336',
  grey: '#9E9E9E',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey700: '#616161',
}

/** Material swatch groups (`MaterialColor` passed to widgets that pick shades). */
export const SWATCH = {
  teal: { s300: MC.teal300, s400: MC.teal400, s500: MC.teal500, s600: MC.teal600, s700: MC.teal700 },
  blue: { s300: MC.blue300, s400: '#42A5F5', s500: MC.blue500, s600: MC.blue600, s700: MC.blue700 },
  purple: { s300: MC.purple300, s400: MC.purple400, s500: MC.purple500, s600: MC.purple600, s700: MC.purple700 },
  cyan: { s300: MC.cyan300, s400: MC.cyan400, s500: MC.cyan500, s600: MC.cyan600, s700: MC.cyan700 },
  amber: { s300: MC.amber300, s400: '#FFCA28', s500: MC.amber500, s600: MC.amber600, s700: MC.amber700 },
}
export type Swatch = (typeof SWATCH)['teal']

/** Hardcoded brand / AppColors values. */
export const HC = {
  orange: '#F07522',
  muted: '#736A86',
  gold: '#C59A3A',
  cardDark: '#20143A',
  bgDark: '#150D28',
  bgLight: '#FCF8ED',
  borderDark: '#37275D',
  borderLight: '#E0D5C6',
  textLight: '#291B4E',
  subtitleDark: '#D2D2D3',
  subtitleLight: '#736A86',
}

/** `#RRGGBB` + alpha → rgba (also accepts `#RRGGBB` only). */
export function rgba(hex: string, a: number): string {
  const h = hex.replace('#', '')
  const n = parseInt(h, 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

/** en-US grouping like `NumberFormat('#,##0', 'en_US')`. */
export function fmt(n: number): string {
  return Math.round(n).toLocaleString('en-US')
}

/** easy_localization positional args: each `{}` is replaced in order. */
export function trp(tr: (key: string) => string, key: string, ...args: (string | number)[]): string {
  let text = tr(key)
  for (const arg of args) text = text.replace('{}', String(arg))
  return text
}

/** Renders [children] with another color set as `c` (another `ScreenThemeScope`). */
export function Scoped({ colors, children }: { colors: PreviewColors; children: ReactNode }) {
  const ctx = usePreview()
  return <PreviewProvider value={{ ...ctx, c: colors }}>{children}</PreviewProvider>
}

/** Material `Divider`: [height] is the box, the 1px line sits in the middle. */
export function Divider({ color, height = 16, style }: { color: string; height?: number; style?: CSSProperties }) {
  return (
    <div className="flex items-center" style={{ height, ...style }}>
      <div className="w-full" style={{ height: 1, backgroundColor: color }} />
    </div>
  )
}

/** A flat Flutter `TextFormField` look (filled, outlined). */
export function FieldBox({
  children,
  background,
  border,
  radius = 12,
  height,
  padding = '0 12px',
  style,
}: {
  children: ReactNode
  background: string
  border: string
  radius?: number
  height?: number
  padding?: string
  style?: CSSProperties
}) {
  return (
    <div
      className="flex items-center"
      style={{ backgroundColor: background, border: `1px solid ${border}`, borderRadius: radius, height, padding, gap: 8, ...style }}
    >
      {children}
    </div>
  )
}

/** Gray default avatar picture (the API's placeholder avatar). */
export function PlaceholderAvatar({ size, radius }: { size: number; radius: number }) {
  return (
    <svg viewBox="0 0 48 48" style={{ width: size, height: size, borderRadius: radius, display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id="hirz-avatar-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2F2F2" />
          <stop offset="1" stopColor="#DADADA" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill="url(#hirz-avatar-bg)" />
      <circle cx="24" cy="18" r="8.5" fill="#AFAFAF" />
      <path d="M8 48 C9 35 16 30 24 30 C32 30 39 35 40 48 Z" fill="#AFAFAF" />
    </svg>
  )
}
