import type { CSSProperties, ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { alpha, usePreview } from './context'
import logoUrl from './assets/logo.webp'

/**
 * All preview screens are written in the app's design units: a 390 × 844 canvas
 * (`ScreenUtilInit(designSize: Size(390, 844))`), so `16.w` / `16.h` / `16.sp` / `16.r` in the Dart
 * code is simply `16` (px) here. The frame scales the canvas down to fit the side panel.
 */
export const CANVAS_WIDTH = 390
export const CANVAS_HEIGHT = 844
/** iPhone status bar height (the app draws below it through SafeArea). */
export const STATUS_BAR_HEIGHT = 47
/** iPhone home indicator area. */
export const HOME_INDICATOR_HEIGHT = 34

export const APP_FONT = "'Tajawal', system-ui, sans-serif"

/** Brand colors hardcoded in the app (not editable from the dashboard). */
export const BRAND = {
  orange: '#F07522',
  purple: '#291B4E',
  purpleLight: '#42327F',
  softPurple: '#E9D5FF',
  hint: '#9CA3AF',
  muted: '#736A86',
}

function StatusBar() {
  const { isDark } = usePreview()
  const color = isDark ? '#FFFFFF' : '#000000'
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-center justify-between px-8"
      style={{ height: STATUS_BAR_HEIGHT, color }}
      dir="ltr"
    >
      <span style={{ fontSize: 16, fontWeight: 600, fontFamily: 'system-ui, sans-serif' }}>9:41</span>
      <span className="absolute left-1/2 top-[11px] h-[30px] w-[118px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <i className="fa-solid fa-signal" style={{ fontSize: 13 }} />
        <i className="fa-solid fa-wifi" style={{ fontSize: 13 }} />
        <i className="fa-solid fa-battery-full" style={{ fontSize: 16 }} />
      </span>
    </div>
  )
}

/** Device bezel + the 390×844 canvas, scaled to [width] px. */
export function PhoneFrame({ width = 248, children }: { width?: number; children: ReactNode }) {
  const { isRtl } = usePreview()
  const bezel = 6
  const inner = width - bezel * 2
  const scale = inner / CANVAS_WIDTH
  return (
    <div
      className="relative overflow-hidden rounded-[2.2rem] bg-zinc-900 shadow-xl"
      style={{ width, height: CANVAS_HEIGHT * scale + bezel * 2, padding: bezel }}
    >
      <div className="relative overflow-hidden rounded-[1.9rem]" style={{ width: inner, height: CANVAS_HEIGHT * scale }}>
        <div
          className="absolute left-0 top-0 origin-top-left overflow-hidden"
          style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, transform: `scale(${scale})`, fontFamily: APP_FONT }}
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          {children}
          <StatusBar />
          {/* home indicator */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </div>
    </div>
  )
}

interface PhoneScreenProps {
  /** Scaffold background color. */
  background?: string
  /** Layer drawn behind the content (e.g. the auth artwork). */
  backdrop?: ReactNode
  /** Layer fixed above the scrolling content (e.g. the bottom bar, a sheet, a sticky footer). */
  overlay?: ReactNode
  /** Space kept free at the bottom of the scroll area (e.g. the bottom bar height). */
  bottomInset?: number
  /** Content starts under the status bar (SafeArea). false = content draws from the very top. */
  safeTop?: boolean
  contentStyle?: CSSProperties
  contentClassName?: string
  children?: ReactNode
}

/** A Flutter `Scaffold`: background, optional backdrop, scrolling body and fixed overlays. */
export function PhoneScreen({
  background,
  backdrop,
  overlay,
  bottomInset = HOME_INDICATOR_HEIGHT,
  safeTop = true,
  contentStyle,
  contentClassName,
  children,
}: PhoneScreenProps) {
  const { c } = usePreview()
  return (
    <div className="absolute inset-0" style={{ backgroundColor: background ?? c.background }}>
      {backdrop && <div className="absolute inset-0">{backdrop}</div>}
      <div
        className={`absolute inset-0 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${contentClassName ?? ''}`}
        style={{ paddingTop: safeTop ? STATUS_BAR_HEIGHT : 0, paddingBottom: bottomInset, ...contentStyle }}
      >
        {children}
      </div>
      {overlay}
    </div>
  )
}

/**
 * A modal bottom sheet over a dimmed screen. [behind] is the screen under it (drawn as-is, dimmed);
 * the sheet uses [background] (default: card color) with the app's 24px top radius and grab handle.
 */
export function SheetOverlay({
  behind,
  background,
  radius = 24,
  handle = true,
  maxHeight = 0.85,
  children,
  style,
}: {
  behind?: ReactNode
  background?: string
  radius?: number
  handle?: boolean
  /** Fraction of the canvas height the sheet may take. */
  maxHeight?: number
  children: ReactNode
  style?: CSSProperties
}) {
  const { c } = usePreview()
  return (
    <div className="absolute inset-0">
      {behind}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.54)' }} />
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden"
        style={{
          backgroundColor: background ?? c.card,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
          maxHeight: CANVAS_HEIGHT * maxHeight,
          paddingBottom: HOME_INDICATOR_HEIGHT,
          ...style,
        }}
      >
        {handle && (
          <div className="flex justify-center pt-3 pb-1">
            <div className="h-[5px] w-[40px] rounded-full" style={{ backgroundColor: alpha(c.textSecondary, 0.3) }} />
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

/** The app's shield logo (`HirzLogo`). [height] in design px. */
export function HirzLogo({ height = 84, style }: { height?: number; style?: CSSProperties }) {
  return <img src={logoUrl} alt="" draggable={false} style={{ height, width: (height * 455) / 638, ...style }} />
}

/** Material `Icons.chevron_left` / lucide `chevronLeft` that flips with the text direction (Flutter mirrors it in RTL). */
export function BackChevron({ size = 20, color }: { size?: number; color: string }) {
  const { isRtl } = usePreview()
  const Icon = isRtl ? ChevronRight : ChevronLeft
  return <Icon style={{ width: size, height: size, color }} />
}

/**
 * `CustomPageHeader`: back button box, tinted icon box, title + subtitle, optional action.
 * Used at the top of most inner screens (padding is the caller's).
 */
export function PageHeader({
  title,
  subtitle,
  icon,
  iconColor,
  action,
}: {
  title: string
  subtitle: string
  icon: ReactNode
  iconColor: string
  action?: ReactNode
}) {
  const { c } = usePreview()
  return (
    <div className="flex items-center" style={{ gap: 12 }}>
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ padding: 10, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 16 }}
      >
        <BackChevron color={c.textPrimary} />
      </div>
      <div
        className="flex shrink-0 items-center justify-center"
        style={{
          width: 40,
          height: 40,
          borderRadius: 16,
          backgroundColor: alpha(iconColor, 0.1),
          border: `1px solid ${alpha(iconColor, 0.2)}`,
          color: iconColor,
          fontSize: 24,
        }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate" style={{ fontSize: 16, fontWeight: 900, color: c.textPrimary }}>
          {title}
        </p>
        <p className="line-clamp-2" style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>
          {subtitle}
        </p>
      </div>
      {action}
    </div>
  )
}

/** Font Awesome icon (the bottom bar and some headers use FA, like the app). */
export function Fa({ name, size, color, style }: { name: string; size: number; color?: string; style?: CSSProperties }) {
  return <i className={`fa-solid fa-${name}`} style={{ fontSize: size, color, lineHeight: 1, ...style }} />
}

/** The Saudi riyal sign the app draws next to amounts (`RiyalIcon`: Lucide `saudi-riyal`). */
export function Riyal({ size = 14, color }: { size?: number; color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: size, height: size, display: 'inline-block', flexShrink: 0 }}
    >
      <path d="m20 19.5-5.5 1.2" />
      <path d="M14.5 4v11.22a1 1 0 0 0 1.242.97L20 15.2" />
      <path d="m2.978 19.351 5.549-1.363A2 2 0 0 0 10 16V2" />
      <path d="M20 10 4 13.5" />
    </svg>
  )
}
