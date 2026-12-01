import type { ReactNode } from 'react'
import {
  Building2,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  ChartColumn,
  Crown,
  FileText,
  Headphones,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  PenLine,
  Phone,
  ScanFace,
  Settings,
  ShieldCheck,
  SlidersVertical,
  Smartphone,
  Store,
  User,
  X,
  type LucideIcon,
} from 'lucide-react'
import { alpha, usePreview } from '../../context'
import { Fa, PageHeader, PhoneScreen } from '../../shared'
import { MainTabScreen } from '../../mainLayout'
import { DialogOverlay, Divider, ForwardChevron, Ic, Ltr, M, ORANGE, softDivider, useL, WithGlobalColors } from './common'

const SAMPLE_PHONE = '0532132113'

function useSampleUser() {
  const l = useL()
  return { name: l('أسامة العتيبي', 'Osama Alotaibi'), city: l('الرياض', 'Riyadh') }
}

/* ───────────────────────── profile (My Account tab) ───────────────────────── */

/** `ProfileUserCard`. */
function ProfileUserCard() {
  const { c, isDark } = usePreview()
  const user = useSampleUser()
  return (
    <div
      className="flex items-center"
      style={{
        padding: 16,
        gap: 14,
        backgroundColor: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 24,
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
      }}
    >
      <div className="relative shrink-0">
        <div
          className="flex items-center justify-center"
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            border: `2px solid ${alpha(ORANGE, 0.3)}`,
            backgroundColor: c.background,
          }}
        >
          <Ic icon={User} size={24} color={ORANGE} />
        </div>
        {/* Positioned(bottom: -4, right: -4) — physical right in both directions */}
        <div
          className="absolute flex items-center justify-center rounded-full"
          style={{ bottom: -4, right: -4, width: 20, height: 20, backgroundColor: ORANGE, border: '1.5px solid #FFFFFF' }}
        >
          <Ic icon={PenLine} size={10} color="#FFFFFF" />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate" style={{ fontSize: 16, fontWeight: 700, color: c.textPrimary }}>
          {user.name}
        </p>
        <p style={{ marginTop: 2, fontSize: 14, fontWeight: 600, color: c.textSecondary }}>
          <Ltr>{SAMPLE_PHONE}</Ltr>
        </p>
      </div>
      <div className="flex shrink-0" style={{ padding: 8, backgroundColor: c.background, borderRadius: 12 }}>
        <Ic icon={SlidersVertical} size={16} color={isDark ? M.purple200 : '#291B4E'} />
      </div>
    </div>
  )
}

function MenuRowShell({ children }: { children: ReactNode }) {
  const { c, isDark } = usePreview()
  return (
    <div
      className="flex items-center"
      style={{
        padding: 14,
        gap: 12,
        backgroundColor: c.card,
        borderBottom: `1px solid ${isDark ? alpha('#37275D', 0.8) : alpha('#E0D5C6', 0.6)}`,
      }}
    >
      {children}
    </div>
  )
}

/** `ProfileMenuItem`. */
function ProfileMenuItem({
  title,
  subtitle,
  icon,
  iconColor,
  bgColor,
  badge,
}: {
  title: string
  subtitle: string
  icon: LucideIcon
  iconColor: string
  bgColor: string
  badge?: string
}) {
  const { c } = usePreview()
  return (
    <MenuRowShell>
      <div className="flex shrink-0 items-center justify-center" style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: bgColor }}>
        <Ic icon={icon} size={18} color={iconColor} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center" style={{ columnGap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{title}</span>
          {badge && (
            <span
              style={{
                padding: '2px 6px',
                borderRadius: 12,
                backgroundColor: alpha(M.orange, 0.1),
                border: `1px solid ${alpha(M.orange, 0.2)}`,
                fontSize: 12,
                fontWeight: 700,
                color: M.orange700,
              }}
            >
              {badge}
            </span>
          )}
        </div>
        <p style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{subtitle}</p>
      </div>
      <ForwardChevron size={16} color={c.textSecondary} />
    </MenuRowShell>
  )
}

/** `BiometricToggleItem` (iOS device: Face ID icon + Cupertino switch, off). */
function BiometricToggleItem() {
  const { c, isDark, tr } = usePreview()
  return (
    <MenuRowShell>
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: alpha(M.blue, 0.1) }}
      >
        <Ic icon={ScanFace} size={18} color={M.blue} />
      </div>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('profile_biometric')}</p>
        <p style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{tr('profile_biometric_desc')}</p>
      </div>
      {/* Switch.adaptive on iOS = CupertinoSwitch (off) */}
      <div
        className="relative shrink-0 rounded-full"
        style={{ width: 51, height: 31, backgroundColor: isDark ? '#39393D' : '#E9E9EA' }}
      >
        <div
          className="absolute rounded-full bg-white"
          style={{ top: 2, insetInlineStart: 2, width: 27, height: 27, boxShadow: '0 3px 8px rgba(0,0,0,0.15)' }}
        />
      </div>
    </MenuRowShell>
  )
}

/** `ProfileSectionsMenu` in its default order (member account). */
function ProfileSectionsMenu() {
  const { c, tr } = usePreview()
  return (
    <div
      className="overflow-hidden"
      style={{
        backgroundColor: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 24,
        boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.05)',
      }}
    >
      <ProfileMenuItem
        title={tr('profile_subscription')}
        subtitle={tr('profile_subscription_desc')}
        icon={Crown}
        iconColor={M.orange}
        bgColor={alpha(M.cyan, 0.1)}
        badge={tr('profile_subscription_badge')}
      />
      <ProfileMenuItem
        title={tr('profile_analytics')}
        subtitle={tr('profile_analytics_desc')}
        icon={ChartColumn}
        iconColor={M.purple}
        bgColor={alpha(M.purple, 0.1)}
      />
      <ProfileMenuItem
        title={tr('profile_settings')}
        subtitle={tr('profile_settings_desc')}
        icon={Settings}
        iconColor={M.indigo}
        bgColor={alpha(M.indigo, 0.1)}
      />
      <BiometricToggleItem />
      <ProfileMenuItem
        title={tr('profile_categories')}
        subtitle={tr('profile_categories_desc')}
        icon={Layers}
        iconColor={M.purple}
        bgColor={alpha(M.purple, 0.1)}
      />
      <ProfileMenuItem
        title={tr('profile_partners')}
        subtitle={tr('profile_partners_desc')}
        icon={Store}
        iconColor={M.teal}
        bgColor={alpha(M.teal, 0.1)}
      />
      <ProfileMenuItem
        title={tr('profile_privacy')}
        subtitle={tr('profile_privacy_desc')}
        icon={ShieldCheck}
        iconColor={M.teal}
        bgColor={alpha(M.teal, 0.1)}
      />
      <ProfileMenuItem
        title={tr('profile_contact')}
        subtitle={tr('profile_contact_desc')}
        icon={Headphones}
        iconColor={M.cyan}
        bgColor={alpha(M.cyan, 0.1)}
      />
      <ProfileMenuItem
        title={tr('profile_terms')}
        subtitle={tr('profile_terms_desc')}
        icon={FileText}
        iconColor={M.orange}
        bgColor={alpha(M.orange, 0.1)}
      />
    </div>
  )
}

/** `CompanyInfoSection` (from `GET /settings`). */
function CompanyInfoSection() {
  const { c, tr } = usePreview()
  const l = useL()
  const rows: { icon: LucideIcon; label: string; value: string; ltr?: boolean }[] = [
    { icon: Building2, label: tr('company_info_name'), value: l('شركة حرز للتقنية', 'Hirz Technology Co.') },
    { icon: Landmark, label: tr('company_info_cr'), value: '1010123456', ltr: true },
    { icon: FileText, label: tr('company_info_vat'), value: '310123456700003', ltr: true },
  ]
  return (
    <div
      style={{
        marginTop: 16,
        padding: '12px 16px',
        backgroundColor: c.card,
        borderRadius: 16,
        border: `1px solid ${c.border}`,
      }}
    >
      {rows.map((row, i) => (
        <div key={row.label}>
          {i > 0 && <Divider color={c.border} height={16} />}
          <div className="flex items-center">
            <Ic icon={row.icon} size={18} color={c.textSecondary} />
            <span style={{ marginInlineStart: 10, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{row.label}</span>
            <span className="flex-1 text-end" style={{ marginInlineStart: 8, fontSize: 13, fontWeight: 700, color: c.textPrimary }}>
              {row.ltr ? <Ltr>{row.value}</Ltr> : row.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

/** `lib/views/profile/profile_view.dart` — the My Account tab of `MainLayout`. */
export function ProfilePreview() {
  const { c, isRtl, tr } = usePreview()
  return (
    <MainTabScreen active="account">
      <div style={{ padding: '24px 16px' }}>
        <div className="flex items-start" style={{ gap: 12 }}>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: alpha(M.purple, 0.1) }}
          >
            <Fa name="user" size={22} color={M.purple} />
          </div>
          <div className="min-w-0 flex-1">
            <p style={{ fontSize: 18, fontWeight: 900, color: c.textPrimary }}>{tr('profile_title')}</p>
            <p style={{ marginTop: 4, fontSize: 14, fontWeight: 500, color: c.textSecondary }}>{tr('profile_subtitle')}</p>
          </div>
        </div>
        <div style={{ height: 24 }} />
        <ProfileUserCard />
        <div style={{ height: 24 }} />
        <ProfileSectionsMenu />
        <CompanyInfoSection />
        <div style={{ height: 24 }} />
        <div
          className="flex items-center justify-center"
          style={{
            padding: '14px 0',
            gap: 8,
            borderRadius: 16,
            backgroundColor: alpha(M.red, 0.1),
            border: `1px solid ${alpha(M.red, 0.2)}`,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 700, color: M.red600 }}>{tr('profile_logout')}</span>
          <Ic icon={LogOut} size={16} color={M.red400} style={{ transform: isRtl ? 'scaleX(-1)' : undefined }} />
        </div>
      </div>
    </MainTabScreen>
  )
}

/* ───────────────────────── profile_edit ───────────────────────── */

function FieldLabel({ title, optional }: { title: string; optional?: boolean }) {
  const { c, isDark } = usePreview()
  return (
    <div className="flex items-center justify-between">
      <span style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>{title}</span>
      {optional && (
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 6,
            backgroundColor: isDark ? '#37275D' : alpha('#E0D5C6', 0.5),
            fontSize: 9,
            fontWeight: 700,
            color: isDark ? '#A09AA9' : '#736A86',
          }}
        >
          اختياري
        </span>
      )}
    </div>
  )
}

/** `_buildInputField`: filled background field, 14 radius, 16px prefix icon. */
function InputField({
  icon,
  value,
  hint,
  suffix,
  ltr,
  flex,
}: {
  icon: LucideIcon
  value?: string
  hint?: string
  suffix?: ReactNode
  ltr?: boolean
  flex?: boolean
}) {
  const { c, isDark } = usePreview()
  return (
    <div
      className={`flex items-center ${flex ? 'min-w-0 flex-1' : ''}`}
      style={{
        height: 48,
        backgroundColor: c.background,
        border: `1px solid ${c.border}`,
        borderRadius: 14,
      }}
    >
      <div className="flex shrink-0 justify-center" style={{ width: 48 }}>
        <Ic icon={icon} size={16} color={c.textSecondary} />
      </div>
      <span
        className="min-w-0 flex-1 truncate"
        style={{
          fontSize: 12,
          fontWeight: value ? 700 : 500,
          color: value ? c.textPrimary : isDark ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.38)',
        }}
      >
        {ltr ? <Ltr>{value ?? hint}</Ltr> : (value ?? hint)}
      </span>
      {suffix && <div className="flex shrink-0 justify-center" style={{ width: 48 }}>{suffix}</div>}
    </div>
  )
}

function SectionTitle({ icon, color, title }: { icon: LucideIcon; color: string; title: string }) {
  const { c, isDark } = usePreview()
  return (
    <>
      <div className="flex items-center" style={{ gap: 6 }}>
        <Ic icon={icon} size={16} color={color} />
        <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{title}</span>
      </div>
      <div style={{ height: 4 }} />
      <Divider color={softDivider(isDark)} />
      <div style={{ height: 12 }} />
    </>
  )
}

/** `lib/views/profile/profile_edit_view.dart` (+ avatar and form cards). */
export function ProfileEditPreview() {
  const { c, isDark, tr } = usePreview()
  const user = useSampleUser()
  return (
    <PhoneScreen>
      <div style={{ padding: 16 }}>
        <PageHeader
          title="تعديل البيانات الشخصية"
          subtitle="تحديث وتوثيق بيانات حسابك"
          icon={<Ic icon={User} size={24} color={M.purple400} />}
          iconColor={M.purple400}
        />
        <div style={{ height: 16 }} />

        {/* ProfileEditAvatarCard */}
        <div
          className="flex flex-col items-center"
          style={{
            padding: '20px 16px',
            backgroundColor: c.card,
            border: `1px solid ${c.border}`,
            borderRadius: 24,
            boxShadow: '0 3px 8px rgba(0,0,0,0.03)',
          }}
        >
          <div className="relative">
            <div
              className="flex items-center justify-center"
              style={{
                width: 80,
                height: 80,
                borderRadius: 20,
                backgroundColor: c.background,
                border: `3px solid ${alpha(ORANGE, 0.4)}`,
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              }}
            >
              <Ic icon={User} size={36} color={ORANGE} />
            </div>
            {/* Positioned(bottom: -4, left: -4) */}
            <div
              className="absolute flex rounded-full"
              style={{
                bottom: -4,
                left: -4,
                padding: 7,
                backgroundColor: ORANGE,
                border: '2px solid #FFFFFF',
                boxShadow: `0 2px 6px ${alpha(ORANGE, 0.4)}`,
              }}
            >
              <Ic icon={Camera} size={14} color="#FFFFFF" />
            </div>
          </div>
          <p className="text-center" style={{ marginTop: 12, fontSize: 11, fontWeight: 500, color: isDark ? '#D2D2D3' : '#736A86' }}>
            انقر على أيقونة الكاميرا لاختيار صورة رمزية جديدة
          </p>
        </div>
        <div style={{ height: 14 }} />

        {/* ProfileEditFormCard */}
        <div
          style={{
            padding: 16,
            backgroundColor: c.card,
            border: `1px solid ${c.border}`,
            borderRadius: 24,
            boxShadow: '0 3px 8px rgba(0,0,0,0.03)',
          }}
        >
          <SectionTitle icon={User} color={ORANGE} title="المعلومات الشخصية الأساسية" />

          <FieldLabel title="الاسم الكامل" />
          <div style={{ height: 6 }} />
          <InputField icon={User} value={user.name} />
          <div style={{ height: 14 }} />

          <FieldLabel title="البريد الإلكتروني" optional />
          <div style={{ height: 6 }} />
          <InputField icon={Mail} value="osama@example.com" ltr />
          <div style={{ height: 14 }} />

          <FieldLabel title={tr('profile_date_of_birth')} optional />
          <div style={{ height: 6 }} />
          <InputField icon={Calendar} value="1995/04/12" ltr />
          <div style={{ height: 14 }} />

          <FieldLabel title="المدينة" optional />
          <div style={{ height: 6 }} />
          <InputField icon={MapPin} value={user.city} suffix={<Ic icon={ChevronDown} size={16} color={c.textSecondary} />} />
          <div style={{ height: 14 }} />

          <div className="flex items-center justify-between">
            <span style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>رقم الجوال المسجل</span>
            <span
              className="flex items-center"
              style={{
                padding: '3px 8px',
                gap: 4,
                borderRadius: 12,
                backgroundColor: alpha('#10B981', 0.1),
                border: `1px solid ${alpha('#10B981', 0.3)}`,
              }}
            >
              <Ic icon={ShieldCheck} size={12} color="#10B981" />
              <span style={{ fontSize: 9, fontWeight: 700, color: '#10B981' }}>موثق بالتحقق</span>
            </span>
          </div>
          <div style={{ height: 6 }} />
          <div className="flex items-center" style={{ gap: 8 }}>
            <InputField icon={Phone} value={SAMPLE_PHONE} ltr flex />
            <div
              className="flex shrink-0 items-center"
              style={{ height: 48, padding: '0 12px', gap: 8, borderRadius: 14, backgroundColor: M.purple600 }}
            >
              <Ic icon={PenLine} size={14} color="#FFFFFF" />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>تعديل الجوال</span>
            </div>
          </div>
          <p style={{ marginTop: 6, fontSize: 9, fontWeight: 500, color: c.textSecondary }}>
            لحماية حسابك، يتم إرسال كود تحقق عبر SMS لتأكيد أي تغيير لرقم الجوال.
          </p>
          <div style={{ height: 18 }} />

          <SectionTitle icon={KeyRound} color={M.amber600} title="تغيير كلمة المرور (اختياري)" />

          <FieldLabel title="كلمة المرور الحالية" />
          <div style={{ height: 6 }} />
          <InputField icon={Lock} hint="••••••••" />
          <div style={{ height: 14 }} />

          <FieldLabel title="كلمة المرور الجديدة" />
          <div style={{ height: 6 }} />
          <InputField icon={Lock} hint="••••••••" />
          <div style={{ height: 20 }} />

          <div
            className="flex items-center justify-center"
            style={{ height: 48, gap: 8, borderRadius: 16, backgroundColor: ORANGE, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
          >
            <Ic icon={Check} size={18} color="#FFFFFF" />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>حفظ التغييرات والتحديث</span>
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

/* ───────────────────────── change_phone_otp (dialog) ───────────────────────── */

/** `PhoneOtpModalWidget` (step 1: enter the new number) over the edit profile screen. */
export function ChangePhoneOtpPreview() {
  const { c, isDark, tr } = usePreview()
  return (
    <DialogOverlay
      behind={
        <WithGlobalColors screenKey="profile_edit">
          <ProfileEditPreview />
        </WithGlobalColors>
      }
    >
      <div
        style={{
          padding: 20,
          backgroundColor: c.card,
          border: `1px solid ${c.border}`,
          borderRadius: 28,
          boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center" style={{ gap: 10 }}>
            <div
              className="flex shrink-0 items-center justify-center"
              style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: alpha(M.purple, 0.15) }}
            >
              <Ic icon={Smartphone} size={20} color={M.purple400} />
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 700, color: c.textPrimary }}>تعديل وتأكيد رقم الجوال</p>
              <p style={{ fontSize: 10, fontWeight: 500, color: c.textSecondary }}>التحقق بخطوتين لضمان أمان حسابك</p>
            </div>
          </div>
          <div style={{ padding: 8 }}>
            <Ic icon={X} size={18} color={isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.54)'} />
          </div>
        </div>
        <div style={{ height: 16 }} />

        <div
          style={{
            padding: 12,
            borderRadius: 16,
            backgroundColor: alpha(M.purple, 0.08),
            border: `1px solid ${alpha(M.purple, 0.2)}`,
            fontSize: 12,
            fontWeight: 500,
            lineHeight: 1.4,
            color: c.textSecondary,
          }}
        >
          أدخل رقم جوالك الجديد وسنرسل لك رسالة SMS تحتوي على كود تحقق لتأكيد الرقم الجديد.
        </div>
        <div style={{ height: 16 }} />

        <p style={{ fontSize: 12, fontWeight: 700, color: c.textPrimary }}>رقم الجوال الجديد</p>
        <div style={{ height: 6 }} />
        <div className="flex items-stretch" style={{ gap: 8 }}>
          <div
            className="flex shrink-0 items-center"
            style={{
              padding: '12px',
              gap: 4,
              backgroundColor: c.background,
              border: `1px solid ${c.border}`,
              borderRadius: 14,
            }}
          >
            <span style={{ fontSize: 14 }}>🇸🇦</span>
            <span dir="ltr" style={{ fontSize: 14, fontWeight: 600, color: c.textPrimary }}>
              +966
            </span>
          </div>
          <div
            className="flex min-w-0 flex-1 items-center"
            style={{
              padding: '12px 14px',
              backgroundColor: c.background,
              border: `1px solid ${c.border}`,
              borderRadius: 14,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: isDark ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.38)' }}>
              <Ltr>{tr('auth_mobile_hint')}</Ltr>
            </span>
          </div>
        </div>
        <div style={{ height: 16 }} />

        <div
          className="flex items-center justify-center"
          style={{ height: 48, gap: 8, borderRadius: 16, backgroundColor: M.purple600, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
        >
          <Ic icon={MessageSquare} size={18} color="#FFFFFF" />
          <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>إرسال كود التحقق (SMS)</span>
        </div>
      </div>
    </DialogOverlay>
  )
}
