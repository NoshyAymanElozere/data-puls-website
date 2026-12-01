import type { ComponentType, CSSProperties, ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Camera, Lock, Smartphone, User } from 'lucide-react'
import { alpha, usePreview } from '../context'
import {
  AppCheckbox,
  AuthBackground,
  AuthColumn,
  AuthFooter,
  AuthHeader,
  AuthPrimaryButton,
  AuthTextField,
  LanguageSwitchButton,
  OrangeKasra,
} from '../auth'
import { BRAND, HirzLogo, PhoneScreen } from '../shared'

/** `lib/views/auth/login/login_view.dart` + `login_form.dart`. */
export function LoginPreview() {
  const { c, isDark, tr } = usePreview()
  return (
    <PhoneScreen backdrop={<AuthBackground />}>
      <AuthColumn>
        <AuthHeader title={tr('auth_welcome')} subtitle={tr('auth_login_subtitle')} />
        <div style={{ height: 18 }} />
        <AuthTextField label={tr('auth_mobile_number')} hint={tr('auth_mobile_hint')} icon={Smartphone} ltrHint />
        <div style={{ height: 16 }} />
        <AuthTextField label={tr('auth_password')} hint={tr('auth_password_hint')} icon={Lock} isPassword />
        <div className="flex items-center justify-between" style={{ marginTop: 12, minHeight: 30 }}>
          <div className="flex items-center" style={{ gap: 8 }}>
            <AppCheckbox checked borderColor={c.border} />
            <span style={{ fontSize: 12, fontWeight: 700, color: isDark ? BRAND.softPurple : BRAND.purple }}>
              {tr('auth_remember_me')}
            </span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: BRAND.orange }}>{tr('auth_forgot_password')}</span>
        </div>
        <div style={{ height: 18 }} />
        <AuthPrimaryButton label={tr('auth_login_button')} />
        <div style={{ height: 16 }} />
        <AuthFooter isLoginMode showGuest />
      </AuthColumn>
    </PhoneScreen>
  )
}

/* ------------------------------------------------------------------------------------------------
 * Splash + onboarding: `lib/views/splash/splash_view.dart` (one widget, two phases / screen keys).
 * ---------------------------------------------------------------------------------------------- */

/** Scaffold color under the auth artwork on the splash / intro (hardcoded in the app). */
function splashScaffold(isDark: boolean) {
  return isDark ? '#150B28' : '#FCF7EB'
}

/** `HirzLogo(size: lg, layout: vertical, variant: textOnly, showSlogan: true, slogan: …)`. */
function HirzWordmark({ slogan }: { slogan: string }) {
  const { c, isDark } = usePreview()
  const title: CSSProperties = { fontSize: 20, fontWeight: 900, lineHeight: 1.2 }
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center">
        <span style={{ ...title, color: c.textPrimary }}>
          ح<span style={{ color: BRAND.orange }}>{'ِ'}</span>رز
        </span>
        <span style={{ width: 12, height: 2, margin: '0 4px', borderRadius: 2, backgroundColor: BRAND.orange }} />
        <span style={{ ...title, color: isDark ? BRAND.orange : c.textPrimary }}>Hirz</span>
      </div>
      <p
        className="text-center"
        style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: isDark ? '#D2D2D3' : '#64748B' }}
      >
        {slogan}
      </p>
    </div>
  )
}

/** Splash phase: drawn logo (settled on the logo image), name + tagline, footer with the version. */
export function SplashPreview() {
  const { c, isDark, tr } = usePreview()
  return (
    <PhoneScreen background={splashScaffold(isDark)} backdrop={<AuthBackground />}>
      <div className="flex h-full flex-col items-center">
        <div style={{ flex: 3 }} />
        {/* HirzLogoDrawLoader(size: 90.w): width 90, height from the shield's 455×638 shape. */}
        <HirzLogo height={(90 * 638) / 455} />
        <div style={{ height: 14 }} />
        <HirzWordmark slogan={tr('splash_tagline')} />
        <div style={{ flex: 2 }} />
        <div className="flex flex-col items-center">
          <p style={{ fontSize: 13, fontWeight: 700, color: alpha(c.textPrimary, 0.5) }}>حِرز - Hirz</p>
          <p style={{ marginTop: 4, fontSize: 11, fontWeight: 500, color: BRAND.muted }}>v1.0.0</p>
        </div>
        <div style={{ height: 48 }} />
      </div>
    </PhoneScreen>
  )
}

/** A rounded placeholder bar of the intro illustrations. */
function Bar({ w, h, color, style }: { w: number; h: number; color: string; style?: CSSProperties }) {
  return <div style={{ width: w, height: h, borderRadius: 4, backgroundColor: color, flexShrink: 0, ...style }} />
}

/** `InvoiceArchivingIllustration` (widgets/illustrations.dart): the bundled first intro slide. */
function InvoiceArchivingIllustration() {
  const { c, isDark, tr } = usePreview()
  const muted = BRAND.muted
  const ink = isDark ? '#FFFFFF' : BRAND.purple
  const line = alpha(muted, 0.3)
  return (
    <div className="relative flex items-center justify-center" style={{ width: 256, height: 256 }}>
      {/* Background card, tilted ~-6° */}
      <div
        className="absolute flex flex-col"
        style={{
          width: 176,
          height: 224,
          padding: 16,
          transform: 'rotate(-0.1rad)',
          backgroundColor: c.card,
          borderRadius: 16,
          border: `1px solid ${isDark ? '#37275D' : '#E5DED1'}`,
          boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
        }}
      >
        <div className="flex flex-col items-start" style={{ opacity: 0.4, gap: 8 }}>
          <Bar w={48} h={8} color={c.textPrimary} />
          <Bar w={96} h={6} color={muted} />
          <Bar w={64} h={6} color={muted} />
        </div>
        <div className="flex-1" />
        <div className="flex justify-between" style={{ paddingTop: 8, borderTop: `1px solid ${c.border}` }}>
          <Bar w={40} h={6} color={muted} />
          <Bar w={24} h={6} color={BRAND.orange} />
        </div>
      </div>
      {/* Foreground invoice card */}
      <div
        className="absolute flex flex-col"
        style={{
          width: 192,
          height: 240,
          padding: 20,
          backgroundColor: c.card,
          borderRadius: 16,
          border: `1px solid ${c.border}`,
          boxShadow: '0 8px 16px rgba(0,0,0,0.26)',
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ paddingBottom: 12, borderBottom: `1px solid ${isDark ? '#2E1D52' : '#F3EEE5'}` }}
        >
          <div className="flex items-center" style={{ gap: 8 }}>
            <div
              className="flex items-center justify-center"
              style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: alpha(BRAND.orange, 0.1) }}
            >
              <Bar w={14} h={14} color={BRAND.orange} />
            </div>
            <div className="flex flex-col items-start" style={{ gap: 4 }}>
              <Bar w={64} h={10} color={c.textPrimary} />
              <Bar w={40} h={6} color={muted} />
            </div>
          </div>
          <div
            className="flex items-center justify-center"
            style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: alpha('#009688', 0.2) }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#009688' }} />
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-evenly" style={{ padding: '12px 0' }}>
          {(
            [
              [64, 32, ink],
              [80, 40, ink],
              [48, 24, BRAND.orange],
            ] as const
          ).map(([a, b, color], i) => (
            <div key={i} className="flex justify-between">
              <Bar w={a} h={8} color={line} />
              <Bar w={b} h={8} color={color} />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between" style={{ paddingTop: 12, borderTop: `1px solid ${c.border}` }}>
          <div className="flex flex-col items-start">
            <span style={{ fontSize: 12, fontWeight: 700, color: c.textSecondary, lineHeight: 1.3 }}>{tr('total')}</span>
            <bdi dir="ltr" style={{ fontSize: 15, fontWeight: 900, color: c.textPrimary, lineHeight: 1.3 }}>
              1,499 SAR
            </bdi>
          </div>
          <div
            className="flex items-center justify-center"
            style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: BRAND.purple }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 4, border: '2px solid #FFFFFF' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Onboarding phase. The real slides are images/videos uploaded in the dashboard (they carry their own
 * text); the preview shows the app's bundled fallback for the first slide, with the real controls on top.
 */
export function OnboardingPreview() {
  const { c, isDark, isRtl, tr } = usePreview()
  const count = 3
  const active = 0
  const gradient = `linear-gradient(to ${isRtl ? 'left' : 'right'}, #F07522, #F59E0B)`
  const Arrow = isRtl ? ArrowLeft : ArrowRight
  return (
    <PhoneScreen background={splashScaffold(isDark)} backdrop={<AuthBackground />}>
      {/* Fallback slide: SafeArea + padding (16, 64, 16, 110), illustration centered. */}
      <div className="absolute inset-x-0 flex items-center justify-center" style={{ top: 47 + 64, bottom: 34 + 110, padding: '0 16px' }}>
        <InvoiceArchivingIllustration />
      </div>
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between" style={{ padding: '8px 24px' }}>
          <div
            className="flex items-center justify-center"
            style={{ minWidth: 64, minHeight: 40, padding: '8px 12px', borderRadius: 20 }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: BRAND.muted }}>{tr('onboarding_skip')}</span>
          </div>
          <LanguageSwitchButton />
        </div>
        <div className="flex-1" />
        <div className="flex items-center" style={{ padding: '12px 24px 24px' }}>
          <div className="flex flex-col items-start">
            <bdi dir="ltr" style={{ fontSize: 13, fontWeight: 800, color: alpha(c.textPrimary, 0.55) }}>
              {active + 1} / {count}
            </bdi>
            <div className="flex" style={{ marginTop: 8 }}>
              {Array.from({ length: count }, (_, i) => (
                <div
                  key={i}
                  style={{
                    height: 6,
                    width: i === active ? 26 : 6,
                    marginInlineEnd: 6,
                    borderRadius: 4,
                    background: i === active ? gradient : alpha(c.textPrimary, 0.18),
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex-1" />
          <div
            className="flex items-center justify-center"
            style={{
              height: 58,
              minWidth: 58,
              borderRadius: 29,
              background: gradient,
              boxShadow: `0 8px 18px ${alpha(BRAND.orange, 0.35)}`,
            }}
          >
            <Arrow style={{ width: 22, height: 22, color: '#FFFFFF' }} />
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

/* ------------------------------------------------------------------------------------------------
 * Register / OTP / forgot password (`lib/views/auth/register/*`, `lib/views/auth/forgot_password/*`).
 * ---------------------------------------------------------------------------------------------- */

/** Register / OTP body: centered scroll column (24 × 20 padding), language switch, 8px, content. */
function AuthFormColumn({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col justify-center" style={{ padding: '20px 24px' }}>
      <div className="flex justify-end">
        <LanguageSwitchButton />
      </div>
      <div style={{ height: 8 }} />
      {children}
    </div>
  )
}

/** Material `Checkbox` (unchecked) with the app's 1px `side` and 4px radius. */
function EmptyCheckbox({ borderColor }: { borderColor: string }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center" style={{ width: 24, height: 24 }}>
      <span style={{ width: 18, height: 18, borderRadius: 4, border: `1px solid ${borderColor}` }} />
    </span>
  )
}

/** `register_view.dart` + `register_form.dart`. */
export function RegisterPreview() {
  const { c, isDark, tr } = usePreview()
  const termsInk = isDark ? BRAND.softPurple : BRAND.purple
  return (
    <PhoneScreen backdrop={<AuthBackground />}>
      <AuthFormColumn>
        <AuthHeader title={tr('auth_register_title')} subtitle={tr('auth_register_subtitle')} />
        <div style={{ height: 24 }} />
        {/* Profile picture */}
        <div className="flex flex-col items-center">
          <div className="relative" style={{ width: 80, height: 80 }}>
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                borderRadius: '50%',
                backgroundColor: c.card,
                border: `2px solid ${c.border}`,
                boxShadow: '0 0 4px rgba(0,0,0,0.12)',
              }}
            >
              <User style={{ width: 36, height: 36, color: BRAND.muted }} />
            </div>
            <div
              className="absolute flex items-center justify-center"
              style={{
                bottom: 0,
                right: 0,
                width: 28,
                height: 28,
                borderRadius: '50%',
                backgroundColor: BRAND.orange,
                boxShadow: '0 2px 4px rgba(0,0,0,0.26)',
              }}
            >
              <Camera style={{ width: 14, height: 14, color: '#FFFFFF' }} />
            </div>
          </div>
          <p style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: c.textSecondary }}>
            {tr('auth_profile_picture_optional')}
          </p>
        </div>
        <div style={{ height: 16 }} />
        <AuthTextField label={tr('auth_full_name')} hint={tr('auth_full_name_hint')} icon={User} />
        <div style={{ height: 12 }} />
        <AuthTextField label={tr('auth_mobile_number')} hint={tr('auth_mobile_hint')} icon={Smartphone} ltrHint />
        <div style={{ height: 12 }} />
        <AuthTextField label={tr('auth_password')} hint={tr('auth_password_hint')} icon={Lock} isPassword />
        <div style={{ height: 12 }} />
        <AuthTextField label={tr('auth_confirm_password')} hint={tr('auth_confirm_password_hint')} icon={Lock} isPassword />
        <div style={{ height: 16 }} />
        {/* Terms agreement */}
        <div className="flex items-start" style={{ gap: 8 }}>
          <EmptyCheckbox borderColor={c.border} />
          <div className="flex flex-1 flex-wrap" style={{ paddingTop: 2, fontSize: 12, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
            <span style={{ fontWeight: 600, color: termsInk }}>{tr('auth_agree_to')}</span>
            <span
              style={{
                fontWeight: 900,
                color: BRAND.orange,
                textDecoration: 'underline',
                textDecorationColor: BRAND.orange,
              }}
            >
              {tr('auth_terms_conditions')}
            </span>
            <span style={{ fontWeight: 600, color: termsInk }}>
              <OrangeKasra text={tr('auth_hirz_app')} />
            </span>
          </div>
        </div>
        <div style={{ height: 24 }} />
        <AuthPrimaryButton label={tr('auth_register_button')} />
        <div style={{ height: 24 }} />
        <AuthFooter isLoginMode={false} />
      </AuthFormColumn>
    </PhoneScreen>
  )
}

/** `otp_view.dart` + `otp_form.dart` (two digits typed: the third box is focused). */
export function OtpVerificationPreview() {
  const { c, isDark, tr } = usePreview()
  const phone = '0551234567'
  const code = '48'
  return (
    <PhoneScreen backdrop={<AuthBackground />}>
      <AuthFormColumn>
        <AuthHeader title={tr('auth_otp_title')} subtitle={tr('auth_otp_subtitle').replace('{}', phone)} />
        <div style={{ height: 24 }} />
        <div className="flex flex-col items-center">
          <p style={{ fontSize: 14, fontWeight: 900, color: isDark ? BRAND.softPurple : BRAND.purple }}>{tr('auth_otp_title')}</p>
          <div className="flex w-full justify-between" style={{ marginTop: 8 }}>
            {Array.from({ length: 4 }, (_, i) => {
              const focused = code.length === i || (code.length === 4 && i === 3)
              return (
                <div
                  key={i}
                  className="flex items-center justify-center"
                  style={{
                    width: 72,
                    height: 72,
                    backgroundColor: c.card,
                    borderRadius: 16,
                    border: focused ? `2px solid ${BRAND.orange}` : `1px solid ${c.border}`,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.12)',
                  }}
                >
                  <span style={{ fontSize: 28, fontWeight: 900, color: c.textPrimary }}>{code[i] ?? ''}</span>
                </div>
              )
            })}
          </div>
        </div>
        <div style={{ height: 24 }} />
        <AuthPrimaryButton label={tr('auth_confirm_otp_button')} />
        <div style={{ height: 12 }} />
        <div className="flex items-center justify-between">
          <span className="flex items-center" style={{ minHeight: 30, fontSize: 14, fontWeight: 700, color: BRAND.orange }}>
            {tr('auth_resend_otp')}
          </span>
          <span className="flex items-center" style={{ minHeight: 30, fontSize: 14, fontWeight: 700, color: c.textSecondary }}>
            {tr('auth_edit_data')}
          </span>
        </div>
        <div style={{ height: 24 }} />
        <AuthFooter isLoginMode={false} />
      </AuthFormColumn>
    </PhoneScreen>
  )
}

/** `forgot_password_view.dart`, step 1 (`Step1PhoneForm`): pinned back + language row, centered form. */
export function ForgotPasswordPreview() {
  const { c, isRtl, tr } = usePreview()
  const Back = isRtl ? ArrowRight : ArrowLeft
  return (
    <PhoneScreen backdrop={<AuthBackground />} contentStyle={{ overflow: 'hidden' }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between" style={{ padding: '8px 24px' }}>
          {/* IconButton: 48×48 tap area, 24px icon */}
          <div className="flex items-center justify-center" style={{ width: 48, height: 48 }}>
            <Back style={{ width: 24, height: 24, color: c.textPrimary }} />
          </div>
          <LanguageSwitchButton />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
          <div className="flex min-h-full flex-col justify-center" style={{ padding: '12px 24px' }}>
            <AuthHeader title={tr('forgot_password_title')} subtitle={tr('forgot_password_subtitle_step1')} />
            <div style={{ height: 24 }} />
            <AuthTextField label={tr('auth_mobile_number')} hint={tr('auth_mobile_hint')} icon={Smartphone} ltrHint />
            <div style={{ height: 24 }} />
            <AuthPrimaryButton label={tr('forgot_password_send_otp_button')} />
            <div style={{ height: 24 }} />
            <AuthFooter isLoginMode />
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

export const authPreviews: Record<string, ComponentType> = {
  splash: SplashPreview,
  onboarding: OnboardingPreview,
  login: LoginPreview,
  register: RegisterPreview,
  otp_verification: OtpVerificationPreview,
  forgot_password: ForgotPasswordPreview,
}
