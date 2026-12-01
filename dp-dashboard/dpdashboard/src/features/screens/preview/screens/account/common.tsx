import type { CSSProperties, ReactNode } from 'react'
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'
import { alpha, PreviewProvider, usePreview } from '../../context'
import { HOME_INDICATOR_HEIGHT } from '../../shared'

/** Flutter Material palette entries the account screens hardcode (`Colors.x` / `Colors.x.shadeN`). */
export const M = {
  purple: '#9C27B0',
  purple100: '#E1BEE7',
  purple200: '#CE93D8',
  purple300: '#BA68C8',
  purple400: '#AB47BC',
  purple500: '#9C27B0',
  purple600: '#8E24AA',
  indigo: '#3F51B5',
  indigo100: '#C5CAE9',
  indigo300: '#7986CB',
  teal: '#009688',
  cyan: '#00BCD4',
  cyan300: '#4DD0E1',
  cyan400: '#26C6DA',
  cyan500: '#00BCD4',
  cyan600: '#00ACC1',
  orange: '#FF9800',
  orange700: '#F57C00',
  amber: '#FFC107',
  amber300: '#FFD54F',
  amber400: '#FFCA28',
  amber500: '#FFC107',
  amber600: '#FFB300',
  amber700: '#FFA000',
  amber800: '#FF8F00',
  red: '#F44336',
  red300: '#E57373',
  red400: '#EF5350',
  red600: '#E53935',
  green: '#4CAF50',
  green600: '#43A047',
  green700: '#388E3C',
  blue: '#2196F3',
  lightBlue: '#03A9F4',
  pink: '#E91E63',
  grey: '#9E9E9E',
  grey100: '#F5F5F5',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
} as const

export const ORANGE = '#F07522'
export const EMERALD = '#10B981'
export const SLATE_900 = '#0F172A'

/** `Divider` color the account screens hardcode: `isDark ? #37275D : #E0D5C6 @ 0.6`. */
export function softDivider(isDark: boolean, darkAlpha = 1) {
  return isDark ? alpha('#37275D', darkAlpha) : alpha('#E0D5C6', 0.6)
}

/** A Flutter `Divider(height: h)`: a 1px line centered in [h] px of space. */
export function Divider({ color, height = 16 }: { color: string; height?: number }) {
  return (
    <div className="flex items-center" style={{ height }}>
      <div style={{ height: 1, width: '100%', backgroundColor: color }} />
    </div>
  )
}

/** Lucide icon with the app's size/color props. */
export function Ic({ icon: Icon, size, color, style }: { icon: LucideIcon; size: number; color: string; style?: CSSProperties }) {
  return <Icon style={{ width: size, height: size, color, flexShrink: 0, ...style }} />
}

/** `isRtl ? chevronLeft : chevronRight` (points forward in the reading direction). */
export function ForwardChevron({ size, color }: { size: number; color: string }) {
  const { isRtl } = usePreview()
  return <Ic icon={isRtl ? ChevronLeft : ChevronRight} size={size} color={color} />
}

/** Isolated LTR run inside RTL text (phones, emails, codes). */
export function Ltr({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <bdi dir="ltr" style={style}>
      {children}
    </bdi>
  )
}

/** easy_localization's positional `{}` argument. */
export function fill(text: string, ...args: (string | number)[]) {
  let i = 0
  return text.replace(/\{\}/g, () => String(args[i++] ?? ''))
}

/** Pick the sample value for the current language. */
export function useL() {
  const { lang } = usePreview()
  return <T,>(ar: T, en: T) => (lang === 'ar' ? ar : en)
}

/**
 * Draws [children] (another screen) with the global colors, as the app does for the screen that
 * opened a sheet/dialog: that screen uses its own theme, not the one being edited.
 */
export function WithGlobalColors({ screenKey, children }: { screenKey: string; children: ReactNode }) {
  const ctx = usePreview()
  return <PreviewProvider value={{ ...ctx, c: ctx.global, screenKey }}>{children}</PreviewProvider>
}

/** `showDialog` + `Dialog(insetPadding: 16 × 24)`: centered over a black54 barrier. */
export function DialogOverlay({ behind, children }: { behind: ReactNode; children: ReactNode }) {
  return (
    <div className="absolute inset-0">
      {behind}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.54)' }} />
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ padding: `24px 16px`, paddingBottom: 24 + HOME_INDICATOR_HEIGHT / 2 }}
      >
        <div className="w-full">{children}</div>
      </div>
    </div>
  )
}

/** The square back button of the categories screens (`padding 8, radius 12`, card + border). */
export function SquareBack() {
  const { c, isRtl } = usePreview()
  return (
    <div
      className="flex shrink-0 items-center justify-center"
      style={{ padding: 8, backgroundColor: c.card, borderRadius: 12, border: `1px solid ${c.border}` }}
    >
      <Ic icon={isRtl ? ChevronRight : ChevronLeft} size={20} color={c.textPrimary} />
    </div>
  )
}

/** Header row of the categories screens: back, purple icon box, title 18 bold + subtitle 12. */
export function CategoriesHeader({ icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle: string }) {
  const { c } = usePreview()
  return (
    <div className="flex items-center" style={{ padding: '12px 16px', gap: 12 }}>
      <SquareBack />
      <div className="flex shrink-0" style={{ padding: 10, backgroundColor: alpha(M.purple, 0.1), borderRadius: 14 }}>
        <Ic icon={icon} size={22} color={M.purple} />
      </div>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 18, fontWeight: 700, color: c.textPrimary, lineHeight: 1.3 }}>{title}</p>
        <p style={{ fontSize: 12, fontWeight: 400, color: c.textSecondary, lineHeight: 1.3 }}>{subtitle}</p>
      </div>
    </div>
  )
}

/** Material `ElevatedButton` look used by the app's filled buttons. */
export function FilledButton({
  background,
  color = '#FFFFFF',
  radius = 16,
  height,
  paddingY = 14,
  children,
  shadow = true,
  style,
}: {
  background: string
  color?: string
  radius?: number
  height?: number
  paddingY?: number
  children: ReactNode
  shadow?: boolean
  style?: CSSProperties
}) {
  return (
    <div
      className="flex items-center justify-center"
      style={{
        height,
        padding: height ? '0 16px' : `${paddingY}px 16px`,
        gap: 8,
        backgroundColor: background,
        color,
        borderRadius: radius,
        boxShadow: shadow ? '0 1px 3px rgba(0,0,0,0.2)' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
