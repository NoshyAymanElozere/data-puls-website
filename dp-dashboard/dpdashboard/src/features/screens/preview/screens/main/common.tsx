import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AlarmClock, ShieldCheck, ShieldOff } from 'lucide-react'
import { usePreview } from '../../context'

/** Flutter Material palette shades used by these screens (`Colors.x.shadeN`). */
export const M = {
  purple: '#9C27B0',
  purple200: '#CE93D8',
  purple300: '#BA68C8',
  purple400: '#AB47BC',
  purple500: '#9C27B0',
  purple600: '#8E24AA',
  red: '#F44336',
  red300: '#E57373',
  red400: '#EF5350',
  red500: '#F44336',
  red600: '#E53935',
  red700: '#D32F2F',
  red800: '#C62828',
  green: '#4CAF50',
  green300: '#81C784',
  green400: '#66BB6A',
  green500: '#4CAF50',
  green600: '#43A047',
  green700: '#388E3C',
  orange: '#FF9800',
  orange200: '#FFCC80',
  orange300: '#FFB74D',
  orange700: '#F57C00',
  orange800: '#EF6C00',
  orangeAccent: '#FFAB40',
  teal: '#009688',
  teal400: '#26A69A',
  teal500: '#009688',
  teal600: '#00897B',
  teal800: '#00695C',
  cyan: '#00BCD4',
  cyan400: '#26C6DA',
  cyan600: '#00ACC1',
  amber: '#FFC107',
  amber300: '#FFD54F',
  amber500: '#FFC107',
  amber600: '#FFB300',
  blue: '#2196F3',
  blue600: '#1E88E5',
  grey: '#9E9E9E',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey600: '#757575',
  grey700: '#616161',
  grey800: '#424242',
}

/** `AppColors` (lib/core/utils/app_colors.dart). */
export const APP = {
  primary: '#C59A3A',
  orange: '#F07522',
  purple: '#A855F7',
  purpleLight: '#C084FC',
  subtitleLight: '#736A86',
  textLight: '#291B4E',
  bgDark: '#150D28',
  bgLight: '#FCF8ED',
  cardDark: '#20143A',
  borderDark: '#37275D',
  borderLight: '#E0D5C6',
}

/** The Material 3 default text color (`ColorScheme.fromSeed(0xFF29245A).onSurface`), for Text without a color. */
export function useDefaultText() {
  const { isDark } = usePreview()
  return isDark ? '#E6E1E9' : '#1C1B20'
}

/** `#RRGGBB` / `#AARRGGBB` → rgba with an alpha (Flutter `withValues(alpha:)`), for any hex. */
export function rgba(hex: string, a: number): string {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 8 ? h.slice(2) : h, 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

export const SHADOW_SM = '0 1px 2px rgba(0,0,0,0.12)'

/** Resets the dashboard's inherited line-height so text boxes size like Flutter's (font metrics). */
export function Root({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ lineHeight: 'normal', ...style }}>{children}</div>
}

/** Text helper: `<T s={14} w={900} c={color}>`. */
export function T({
  s,
  w = 400,
  c,
  children,
  style,
  className,
  ltr,
}: {
  s: number
  w?: number
  c: string
  children: ReactNode
  style?: CSSProperties
  className?: string
  ltr?: boolean
}) {
  return (
    <span
      className={className}
      dir={ltr ? 'ltr' : undefined}
      style={{ fontSize: s, fontWeight: w, color: c, ...style }}
    >
      {children}
    </span>
  )
}

/** Lucide `file-text`: the app's `RiyalReceiptIcon`. */
export function ReceiptIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}

/** Single-arg easy_localization keys use `{}`; the preview's `tr` replaces `{name}`, so pass `''`. */
export function useTr1() {
  const { tr } = usePreview()
  return (key: string, arg: string | number) => tr(key, { '': arg })
}

/** `WarrantyStatusBadge`. */
export function WarrantyBadge({
  status,
  label,
  showIcon = true,
}: {
  status: 'active' | 'expiring_soon' | 'expired'
  label?: string
  showIcon?: boolean
}) {
  const { isDark, tr } = usePreview()
  const [base, s300, s700, fallback] =
    status === 'expiring_soon'
      ? [M.orange, M.orange300, M.orange700, 'warranty_status_expiring_soon']
      : status === 'expired'
        ? [M.red, M.red300, M.red700, 'warranty_status_expired']
        : [M.green, M.green300, M.green700, 'warranty_status_active']
  const text = isDark ? s300 : s700
  const Icon = status === 'expiring_soon' ? AlarmClock : status === 'expired' ? ShieldOff : ShieldCheck
  return (
    <span
      className="inline-flex items-center"
      style={{ padding: '3px 8px', backgroundColor: rgba(base, 0.12), borderRadius: 12 }}
    >
      {showIcon && (
        <>
          <Icon style={{ width: 11, height: 11, color: text }} />
          <span style={{ width: 4 }} />
        </>
      )}
      <T s={10} w={700} c={text}>
        {label || tr(fallback)}
      </T>
    </span>
  )
}

/** Flutter `FittedBox(fit: BoxFit.scaleDown)` for one line of text. */
export function FitText({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const ratio = o.clientWidth / i.scrollWidth
    setScale(ratio < 1 ? ratio : 1)
  })
  return (
    <div ref={outer} className="flex w-full min-w-0 justify-center overflow-hidden">
      <div ref={inner} className="whitespace-nowrap" style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>
        {children}
      </div>
    </div>
  )
}
