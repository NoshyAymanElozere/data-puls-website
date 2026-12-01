import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, EyeOff, Globe, User, type LucideIcon } from 'lucide-react'
import { alpha, usePreview } from './context'
import { BRAND, HirzLogo } from './shared'
import authBackgroundUrl from './assets/auth_background.webp'

/**
 * Widgets shared by the splash, onboarding and auth screens (`lib/views/auth/shared/*`).
 * Many of their colors are hardcoded in the app, so only some follow the dashboard colors.
 */

/** `AuthBackground`: the artwork in light mode; the screen color with soft bottom waves in dark. */
export function AuthBackground() {
  const { c, isDark } = usePreview()
  if (!isDark) {
    return <img src={authBackgroundUrl} alt="" className="h-full w-full object-cover" draggable={false} />
  }
  return (
    <div className="relative h-full w-full" style={{ backgroundColor: c.background }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 844" preserveAspectRatio="none">
        <path d="M0 725.8 C117 675.2 241.8 801.8 390 658.3 L390 844 L0 844 Z" fill="rgba(255,255,255,0.03)" />
        <path d="M0 784.9 C136.5 725.8 273 835.6 390 751.2 L390 844 L0 844 Z" fill="rgba(255,255,255,0.03)" />
      </svg>
    </div>
  )
}

/** `LanguageSwitchButton`: pill with a globe and the other language's name. */
export function LanguageSwitchButton() {
  const { c, lang } = usePreview()
  return (
    <div
      className="inline-flex items-center"
      dir="ltr"
      style={{
        padding: '6px 12px',
        gap: 6,
        backgroundColor: c.card,
        borderRadius: 20,
        border: `1px solid ${c.border}`,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      }}
    >
      <Globe style={{ width: 16, height: 16, color: BRAND.orange }} />
      <span style={{ fontSize: 12, fontWeight: 700, color: c.textPrimary }}>{lang === 'ar' ? 'English' : 'العربية'}</span>
    </div>
  )
}

/** Text with the kasra of every «حِرز» in the brand orange (`withOrangeKasra`). */
export function OrangeKasra({ text }: { text: string }) {
  const name = 'حِرز'
  const parts = text.split(name)
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <>
              ح<span style={{ color: BRAND.orange }}>{'ِ'}</span>رز
            </>
          )}
        </span>
      ))}
    </>
  )
}

/** `AuthHeader`: shield logo, "Hirz - حِرز" wordmark, title with an orange swoosh, subtitle. */
export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const { c, isDark } = usePreview()
  const ink = isDark ? '#FFFFFF' : BRAND.purple
  return (
    <div className="flex flex-col items-center">
      <HirzLogo height={118} />
      <p dir="ltr" style={{ marginTop: 4, fontSize: 28, fontWeight: 900, color: ink, letterSpacing: -0.5, lineHeight: 1.2 }}>
        Hirz<span style={{ color: BRAND.orange }}> - </span>ح<span style={{ color: BRAND.orange }}>{'ِ'}</span>رز
      </p>
      <div className="inline-flex flex-col" style={{ marginTop: 8 }}>
        <p className="text-center" style={{ fontSize: 28, fontWeight: 900, color: ink, lineHeight: 1.15 }}>
          <OrangeKasra text={title} />
        </p>
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{ height: 10, width: '100%' }}>
          <path d="M12 9.5 Q40 0 82 1.5 Q42 4 12 9.5 Z" fill={BRAND.orange} stroke={BRAND.orange} strokeWidth={2.2} strokeLinejoin="round" />
        </svg>
      </div>
      <p
        className="text-center"
        style={{ marginTop: 8, fontSize: 13, fontWeight: 700, lineHeight: 1.5, color: isDark ? c.textSecondary : '#3B2C5E' }}
      >
        {subtitle}
      </p>
    </div>
  )
}

/** `AuthPrimaryButton`: deep purple pill with a warm edge and a direction-aware arrow (hardcoded colors). */
export function AuthPrimaryButton({ label, showArrow = true }: { label: string; showArrow?: boolean }) {
  const { isRtl } = usePreview()
  const Arrow = isRtl ? ArrowLeft : ArrowRight
  return (
    <div
      className="flex items-center justify-center"
      style={{
        height: 52,
        gap: 10,
        borderRadius: 30,
        background: 'linear-gradient(180deg, #5A2A6E, #2E1240)',
        border: `1.2px solid ${alpha('#F5B04A', 0.7)}`,
        boxShadow: `0 4px 14px ${alpha(BRAND.orange, 0.28)}`,
      }}
    >
      <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 900 }}>{label}</span>
      {showArrow && <Arrow style={{ width: 18, height: 18, color: '#FFFFFF' }} />}
    </div>
  )
}

/** `AuthSecondaryButton`: light outlined pill (e.g. Face ID). */
export function AuthSecondaryButton({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  const { isDark } = usePreview()
  const textColor = isDark ? '#FFFFFF' : BRAND.purple
  return (
    <div
      className="flex items-center justify-center"
      style={{
        height: 52,
        gap: 8,
        borderRadius: 30,
        backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.7)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.24)' : '#E8DCCB'}`,
      }}
    >
      <Icon style={{ width: 22, height: 22, color: textColor }} />
      <span style={{ color: textColor, fontSize: 14, fontWeight: 800 }}>{label}</span>
    </div>
  )
}

/** `CustomTextField` of the auth screens: bold label above a rounded card field. */
export function AuthTextField({
  label,
  hint,
  value,
  icon: Icon,
  isPassword,
  ltrHint,
}: {
  label: string
  hint: string
  value?: string
  icon: LucideIcon
  isPassword?: boolean
  /** Phone hints are isolated LTR (`05********`). */
  ltrHint?: boolean
}) {
  const { c, isDark } = usePreview()
  return (
    <div>
      <p style={{ fontSize: 14, fontWeight: 900, color: isDark ? BRAND.softPurple : BRAND.purple }}>{label}</p>
      <div
        className="flex items-center"
        style={{
          marginTop: 6,
          backgroundColor: c.card,
          borderRadius: 26,
          border: `1px solid ${alpha(c.border, 0.7)}`,
          boxShadow: `0 4px 14px ${alpha(BRAND.purple, 0.06)}`,
          padding: '14px 12px',
          gap: 12,
        }}
      >
        <Icon style={{ width: 20, height: 20, color: BRAND.muted, flexShrink: 0 }} />
        <span
          className="flex-1 truncate"
          style={{ fontSize: 14, fontWeight: value ? 700 : 400, color: value ? c.textPrimary : BRAND.hint }}
        >
          {value ?? (ltrHint ? <bdi dir="ltr">{hint}</bdi> : hint)}
        </span>
        {isPassword && <EyeOff style={{ width: 20, height: 20, color: BRAND.muted, flexShrink: 0 }} />}
      </div>
    </div>
  )
}

/** Material checkbox as the app draws it (24px, 4px radius). */
export function AppCheckbox({ checked, activeColor = BRAND.orange, borderColor }: { checked: boolean; activeColor?: string; borderColor: string }) {
  return (
    <span className="inline-flex items-center justify-center" style={{ width: 24, height: 24 }}>
      <span
        className="inline-flex items-center justify-center"
        style={{
          width: 18,
          height: 18,
          borderRadius: 4,
          backgroundColor: checked ? activeColor : 'transparent',
          border: checked ? 'none' : `2px solid ${borderColor}`,
        }}
      >
        {checked && <Check style={{ width: 14, height: 14, color: '#FFFFFF', strokeWidth: 3.5 }} />}
      </span>
    </span>
  )
}

/** `AuthFooter`: "no account? create one" and, on login, the guest entry. */
export function AuthFooter({ isLoginMode, showGuest }: { isLoginMode: boolean; showGuest?: boolean }) {
  const { c, isDark, tr } = usePreview()
  return (
    <div className="flex flex-col items-center">
      <p className="text-center" style={{ fontSize: 14 }}>
        <span style={{ fontWeight: 700, color: isDark ? c.textSecondary : BRAND.purple }}>
          {tr(isLoginMode ? 'auth_no_account' : 'auth_have_account')}
        </span>{' '}
        <span style={{ fontWeight: 900, color: BRAND.orange }}>{tr(isLoginMode ? 'auth_create_account' : 'auth_login_link')}</span>
      </p>
      {isLoginMode && showGuest && (
        <>
          <div style={{ marginTop: 14, width: '50%', height: 1, backgroundColor: isDark ? '#37275D' : '#D9CFC3' }} />
          <div className="flex items-center" style={{ marginTop: 8, padding: '8px 12px', gap: 8 }}>
            <User style={{ width: 20, height: 20, color: BRAND.orange }} />
            <span style={{ fontSize: 15, fontWeight: 900, color: BRAND.orange }}>{tr('auth_guest_login')}</span>
          </div>
        </>
      )}
      <div style={{ height: 8 }} />
    </div>
  )
}

/** Centered auth column: language switch at the top end, then the content (24px side padding). */
export function AuthColumn({ children, showLanguage = true }: { children: ReactNode; showLanguage?: boolean }) {
  return (
    <div className="flex min-h-full flex-col justify-center" style={{ padding: '8px 24px' }}>
      {showLanguage && (
        <div className="flex justify-end">
          <LanguageSwitchButton />
        </div>
      )}
      {children}
    </div>
  )
}
