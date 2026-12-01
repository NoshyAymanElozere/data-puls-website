import {
  Calendar,
  CircleCheck,
  CreditCard,
  Crown,
  FileText,
  Lock,
  Package,
  ShieldCheck,
  Sparkles,
  Ticket,
  User,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { alpha, usePreview } from '../../context'
import { PageHeader, PhoneScreen, Riyal, STATUS_BAR_HEIGHT } from '../../shared'
import { Divider, ForwardChevron, Ic, Ltr, M, SLATE_900, fill, softDivider, useL } from './common'

const GREEN_ACTIVE = '#22C55E'

interface SamplePackage {
  id: number
  name: string
  description: string
  monthly: number
  yearly: number
  discountPct: number
  members: number
}

function usePackages(): SamplePackage[] {
  const l = useL()
  return [
    {
      id: 1,
      name: l('الباقة الأساسية', 'Basic Plan'),
      description: l('وصول أساسي لحفظ الفواتير والضمانات للأفراد.', 'Essential invoice and warranty storage for individuals.'),
      monthly: 29,
      yearly: 290,
      discountPct: 17,
      members: 0,
    },
    {
      id: 2,
      name: l('باقة العائلة', 'Family Plan'),
      description: l('شارك المزايا مع عائلتك وتابع فواتير المنزل معاً.', 'Share the benefits with your family and track home invoices together.'),
      monthly: 49,
      yearly: 470,
      discountPct: 20,
      members: 5,
    },
    {
      id: 3,
      name: l('الباقة الشاملة', 'Comprehensive Plan'),
      description: l('كل المميزات المتقدمة مع تخزين سحابي غير محدود وتقارير مالية.', 'All advanced features with unlimited cloud storage and financial reports.'),
      monthly: 79,
      yearly: 790,
      discountPct: 17,
      members: 10,
    },
  ]
}

/* ───────────────────────── subscription ───────────────────────── */

function SubscriptionStatusCard({ pkg }: { pkg: SamplePackage }) {
  const { tr } = usePreview()
  const box = {
    padding: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
  } as const
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 24,
        background: 'linear-gradient(to bottom right, #20143A, #1A0F32, #110826)',
        border: `1px solid ${alpha(M.amber, 0.3)}`,
        boxShadow: '0 8px 15px rgba(0,0,0,0.2)',
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center" style={{ gap: 10 }}>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{
              width: 40,
              height: 40,
              borderRadius: 16,
              background: 'linear-gradient(to top right, #F59E0B, #FCD34D)',
              boxShadow: `0 4px 8px ${alpha(M.amber, 0.2)}`,
            }}
          >
            <Ic icon={Crown} size={20} color={SLATE_900} />
          </div>
          <div>
            <p style={{ fontSize: 10, fontWeight: 800, color: M.amber300, letterSpacing: 0.5 }}>{tr('subscription_status_title')}</p>
            <p style={{ marginTop: 2, fontSize: 14, fontWeight: 900, color: '#FFFFFF' }}>{pkg.name}</p>
          </div>
        </div>
        {/* StatusBadge (active) */}
        <div
          className="flex items-center"
          style={{
            padding: '4px 10px',
            gap: 4,
            borderRadius: 20,
            backgroundColor: alpha(GREEN_ACTIVE, 0.2),
            border: `1px solid ${alpha(GREEN_ACTIVE, 0.3)}`,
          }}
        >
          <Ic icon={CircleCheck} size={12} color={GREEN_ACTIVE} />
          <span style={{ fontSize: 10, fontWeight: 800, color: GREEN_ACTIVE }}>{tr('subscription_active_status')}</span>
        </div>
      </div>
      <div className="flex" style={{ marginTop: 16, paddingTop: 12, gap: 10, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="min-w-0 flex-1" style={box}>
          <div className="flex items-center" style={{ gap: 6 }}>
            <Ic icon={Calendar} size={14} color={M.amber400} />
            <span className="truncate" style={{ fontSize: 10, fontWeight: 700, color: M.grey400 }}>
              {tr('subscription_expiry_date_label')}
            </span>
          </div>
          <p style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: '#FFFFFF' }}>
            <Ltr>2027-03-14</Ltr>
          </p>
        </div>
        <div className="min-w-0 flex-1" style={box}>
          <div className="flex items-center" style={{ gap: 6 }}>
            <Ic icon={Zap} size={14} color={M.cyan400} />
            <span className="truncate" style={{ fontSize: 10, fontWeight: 700, color: M.grey400 }}>
              {tr('subscription_days_remaining_label')}
            </span>
          </div>
          <p style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: M.cyan300 }}>{fill(tr('subscription_days_remaining_val'), 103)}</p>
        </div>
      </div>
    </div>
  )
}

function PlanOptionCard({
  selected,
  title,
  price,
  unit,
  description,
  badge,
  activeColor,
}: {
  selected: boolean
  title: string
  price: number
  unit: string
  description: string
  badge?: string
  activeColor: string
}) {
  const { c } = usePreview()
  return (
    <div className="relative min-w-0 flex-1">
      <div
        style={{
          height: '100%',
          padding: 14,
          borderRadius: 16,
          backgroundColor: selected ? alpha(activeColor, 0.1) : c.background,
          border: `${selected ? 1.5 : 1}px solid ${selected ? activeColor : c.border}`,
        }}
      >
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, fontWeight: 900, color: c.textPrimary }}>{title}</span>
          <span
            className="flex items-center justify-center rounded-full"
            style={{
              width: 16,
              height: 16,
              border: `${selected ? 2 : 1}px solid ${selected ? activeColor : M.grey400}`,
              backgroundColor: selected ? activeColor : 'transparent',
            }}
          >
            {selected && <span className="rounded-full bg-white" style={{ width: 6, height: 6 }} />}
          </span>
        </div>
        <div className="flex items-baseline" style={{ marginTop: 8, gap: 4 }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: c.textPrimary }}>{price}</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: activeColor }}>{unit}</span>
        </div>
        <p style={{ marginTop: 4, fontSize: 9, fontWeight: 500, color: c.textSecondary }}>{description}</p>
      </div>
      {badge && (
        // Positioned(top: -8, left: 8): physical left in both directions
        <span
          className="absolute"
          style={{
            top: -8,
            left: 8,
            padding: '2px 8px',
            borderRadius: 10,
            backgroundColor: M.amber500,
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            fontSize: 8,
            fontWeight: 900,
            color: SLATE_900,
          }}
        >
          {badge}
        </span>
      )}
    </div>
  )
}

function PlanSelectionSection({ pkg }: { pkg: SamplePackage }) {
  const { c, isDark, tr } = usePreview()
  return (
    <div style={{ padding: 16, backgroundColor: c.card, borderRadius: 24, border: `1px solid ${c.border}` }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center" style={{ gap: 8 }}>
          <Ic icon={CreditCard} size={16} color={M.cyan600} />
          <span style={{ fontSize: 12, fontWeight: 900, color: c.textPrimary }}>{tr('subscription_options_title')}</span>
        </div>
        <span style={{ fontSize: 10, fontWeight: 500, color: c.textSecondary }}>{tr('subscription_options_subtitle')}</span>
      </div>
      <div style={{ height: 12 }} />
      <Divider color={softDivider(isDark)} height={1} />
      <div style={{ height: 16 }} />
      <div className="flex items-stretch" style={{ gap: 12 }}>
        <PlanOptionCard
          selected={false}
          title={tr('subscription_monthly_title')}
          price={pkg.monthly}
          unit={fill(tr('subscription_per_month'), 'SAR')}
          description={tr('subscription_monthly_desc')}
          activeColor={M.cyan600}
        />
        <PlanOptionCard
          selected
          title={tr('subscription_annual_title')}
          price={pkg.yearly}
          unit={fill(tr('subscription_per_year'), 'SAR')}
          description={tr('subscription_annual_desc')}
          badge={fill(tr('subscription_save_pct'), pkg.discountPct)}
          activeColor={M.amber600}
        />
      </div>
      <div style={{ height: 16 }} />

      {/* DiscountCodeField (empty) */}
      <div className="flex items-center" style={{ gap: 6 }}>
        <Ic icon={Ticket} size={14} color={M.amber700} />
        <span style={{ fontSize: 12, fontWeight: 800, color: c.textPrimary }}>{tr('discount_have_code')}</span>
      </div>
      <div className="flex items-center" style={{ marginTop: 8, gap: 8 }}>
        <div
          className="flex min-w-0 flex-1 items-center"
          style={{ height: 44, padding: '0 12px', backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: 12 }}
        >
          <span style={{ fontSize: 12, color: c.textSecondary }}>{tr('discount_code_hint')}</span>
        </div>
        <div
          className="flex shrink-0 items-center justify-center"
          style={{ height: 44, padding: '0 16px', borderRadius: 12, backgroundColor: '#291B4E' }}
        >
          <span style={{ fontSize: 12, fontWeight: 900, color: '#FFFFFF' }}>{tr('discount_apply')}</span>
        </div>
      </div>
      <div style={{ height: 16 }} />

      <div
        className="flex items-center justify-center"
        style={{
          height: 48,
          padding: '0 16px',
          gap: 8,
          borderRadius: 16,
          backgroundColor: M.amber500,
          boxShadow: `0 4px 8px ${alpha(M.amber, 0.3)}`,
        }}
      >
        <Ic icon={Crown} size={16} color={SLATE_900} />
        <span className="truncate" style={{ fontSize: 12, fontWeight: 900, color: SLATE_900 }}>
          {fill(tr('subscription_subscribe_to_package'), pkg.name)}
        </span>
        <Ic icon={Sparkles} size={16} color={SLATE_900} />
      </div>
    </div>
  )
}

function FeatureItemRow({ title, description, color }: { title: string; description: string; color: string }) {
  const { c } = usePreview()
  return (
    <div className="flex items-start" style={{ gap: 10 }}>
      <div
        className="flex shrink-0 items-center justify-center rounded-full"
        style={{ marginTop: 2, width: 20, height: 20, backgroundColor: alpha(color, 0.1) }}
      >
        <Ic icon={CircleCheck} size={12} color={color} />
      </div>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 12, fontWeight: 700, color: c.textPrimary }}>{title}</p>
        <p style={{ marginTop: 2, fontSize: 10, fontWeight: 400, lineHeight: 1.3, color: c.textSecondary }}>{description}</p>
      </div>
    </div>
  )
}

function SubscriptionFeaturesBanner({ pkg }: { pkg: SamplePackage }) {
  const { c, isDark, tr } = usePreview()
  const core = ['ocr', 'cloud', 'alert', 'reports']
  const sharing = ['share', 'added_by', 'sync']
  const sectionHeader = (icon: typeof FileText, color: string, title: string) => (
    <>
      <div className="flex items-center" style={{ gap: 8 }}>
        <Ic icon={icon} size={16} color={color} />
        <span style={{ fontSize: 12, fontWeight: 800, color: c.textPrimary }}>{title}</span>
      </div>
      <div style={{ height: 8 }} />
      <Divider color={softDivider(isDark)} height={1} />
      <div style={{ height: 12 }} />
    </>
  )
  return (
    <div style={{ padding: 20, backgroundColor: c.card, borderRadius: 24, border: `1px solid ${c.border}` }}>
      <div
        style={{
          padding: 14,
          borderRadius: 16,
          background: `linear-gradient(to right, ${alpha(M.cyan, 0.1)}, ${alpha(M.purple, 0.1)}, ${alpha(M.amber, 0.1)})`,
          border: `1px solid ${alpha(M.cyan, 0.2)}`,
        }}
      >
        <div className="flex items-center" style={{ gap: 8 }}>
          <Ic icon={Sparkles} size={16} color={M.amber500} />
          <span style={{ fontSize: 12, fontWeight: 900, color: c.textPrimary }}>{fill(tr('subscription_package_features'), pkg.name)}</span>
        </div>
        <p style={{ marginTop: 6, fontSize: 11, fontWeight: 400, lineHeight: 1.4, color: c.textSecondary }}>{pkg.description}</p>
      </div>
      <div style={{ height: 16 }} />
      {sectionHeader(FileText, M.purple400, tr('subscription_core_features_title'))}
      {core.map((k) => (
        <div key={k} style={{ paddingBottom: 10 }}>
          <FeatureItemRow
            title={tr(`subscription_feature_${k}_title`)}
            description={tr(`subscription_feature_${k}_desc`)}
            color="#10B981"
          />
        </div>
      ))}
      <div style={{ height: 16 }} />
      {sectionHeader(Users, M.cyan500, tr('subscription_sharing_features_title'))}
      {sharing.map((k) => (
        <div key={k} style={{ paddingBottom: 10 }}>
          <FeatureItemRow
            title={tr(`subscription_feature_${k}_title`)}
            description={tr(`subscription_feature_${k}_desc`)}
            color={M.cyan600}
          />
        </div>
      ))}
    </div>
  )
}

/** `lib/views/subscription/subscription_view.dart` — an active subscription to the family plan. */
export function SubscriptionPreview() {
  const { c } = usePreview()
  const pkg = usePackages()[1]
  return (
    <PhoneScreen>
      <div style={{ padding: 16 }}>
        <PageHeader
          title={pkg.name}
          subtitle={pkg.description}
          icon={<Ic icon={Crown} size={24} color={M.amber} />}
          iconColor={M.amber}
        />
        <div style={{ height: 16 }} />
        <SubscriptionStatusCard pkg={pkg} />
        <div style={{ height: 16 }} />

        {/* browse all packages */}
        <div
          className="flex items-center justify-between"
          style={{
            padding: '14px 16px',
            backgroundColor: c.card,
            borderRadius: 16,
            border: `1px solid ${alpha(M.amber, 0.5)}`,
            boxShadow: `0 4px 8px ${alpha(M.amber, 0.1)}`,
          }}
        >
          <div className="flex items-center" style={{ gap: 12 }}>
            <div className="flex shrink-0 rounded-full" style={{ padding: 8, backgroundColor: alpha(M.amber, 0.15) }}>
              <Ic icon={Package} size={18} color={M.amber600} />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: c.textPrimary }}>استعراض وتصفح كافة الباقات المتاحة</p>
              <p style={{ marginTop: 2, fontSize: 10, fontWeight: 500, color: c.textSecondary }}>
                عرض الباقات والأسعار واختيار الباقة المناسبة
              </p>
            </div>
          </div>
          <ForwardChevron size={16} color={M.amber600} />
        </div>
        <div style={{ height: 16 }} />
        <PlanSelectionSection pkg={pkg} />
        <div style={{ height: 16 }} />
        <SubscriptionFeaturesBanner pkg={pkg} />
      </div>
    </PhoneScreen>
  )
}

/* ───────────────────────── packages ───────────────────────── */

function PackageCard({ pkg, selected, current }: { pkg: SamplePackage; selected: boolean; current: boolean }) {
  const { c, isDark, lang, tr } = usePreview()
  return (
    <div
      style={{
        marginBottom: 12,
        padding: 16,
        backgroundColor: c.card,
        borderRadius: 24,
        border: `${selected ? 2 : 1}px solid ${selected ? M.amber500 : c.border}`,
        boxShadow: `0 4px 10px ${selected ? alpha(M.amber, 0.15) : 'rgba(0,0,0,0.04)'}`,
      }}
    >
      <div className="flex items-center justify-between" style={{ gap: 8 }}>
        <div className="flex min-w-0 flex-1 items-center" style={{ gap: 10 }}>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              backgroundColor: selected ? alpha(M.amber, 0.2) : c.background,
              border: `1px solid ${selected ? M.amber400 : c.border}`,
            }}
          >
            <Ic icon={Crown} size={20} color={selected ? M.amber500 : isDark ? 'rgba(255,255,255,0.7)' : '#291B4E'} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate" style={{ fontSize: 11, fontWeight: 900, color: c.textPrimary }}>
              {pkg.name}
            </p>
            <div className="flex items-center" style={{ marginTop: 2, gap: 4 }}>
              <Ic icon={pkg.members > 0 ? Users : User} size={11} color={M.cyan600} />
              <span className="truncate" style={{ fontSize: 9, fontWeight: 600, color: M.cyan600 }}>
                {pkg.members > 0 ? fill(tr('subscription_max_family_limit'), pkg.members) : tr('subscription_single_user')}
              </span>
            </div>
          </div>
        </div>
        {current ? (
          <span
            className="shrink-0"
            style={{
              padding: '4px 8px',
              borderRadius: 12,
              backgroundColor: alpha('#10B981', 0.15),
              border: `1px solid ${alpha('#10B981', 0.3)}`,
              fontSize: 8,
              fontWeight: 800,
              color: '#10B981',
            }}
          >
            {tr('subscription_current_active_badge')}
          </span>
        ) : (
          <span
            className="flex shrink-0 items-center justify-center rounded-full"
            style={{
              width: 20,
              height: 20,
              border: `${selected ? 2 : 1}px solid ${selected ? M.amber500 : M.grey400}`,
              backgroundColor: selected ? M.amber500 : 'transparent',
            }}
          >
            {selected && <span className="rounded-full" style={{ width: 8, height: 8, backgroundColor: SLATE_900 }} />}
          </span>
        )}
      </div>
      <p className="line-clamp-2" style={{ marginTop: 10, fontSize: 10, fontWeight: 400, color: c.textSecondary }}>
        {pkg.description}
      </p>
      <div style={{ height: 12 }} />
      <Divider color={softDivider(isDark)} height={1} />
      <div className="flex items-center justify-between" style={{ marginTop: 10, gap: 8 }}>
        <div className="flex min-w-0 flex-1 items-baseline" style={{ gap: 3 }}>
          <span style={{ fontSize: 9, fontWeight: 500, color: c.textSecondary }}>تبدأ من</span>
          <span style={{ fontSize: 15, fontWeight: 900, color: M.amber500 }}>{pkg.monthly}</span>
          <span className="truncate" style={{ fontSize: 9, fontWeight: 700, color: M.amber500 }}>
            SAR / {lang === 'ar' ? 'شهري' : 'Monthly'}
          </span>
        </div>
        <div className="flex shrink-0 items-center" style={{ gap: 2 }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: c.textPrimary }}>{tr('subscription_view_details')}</span>
          <ForwardChevron size={13} color={c.textPrimary} />
        </div>
      </div>
    </div>
  )
}

/** `lib/views/subscription/packages_list_view.dart`. */
export function PackagesPreview() {
  const { tr } = usePreview()
  const packages = usePackages()
  return (
    <PhoneScreen>
      <div style={{ padding: 16 }}>
        <PageHeader
          title={tr('subscription_packages_title')}
          subtitle={tr('subscription_packages_subtitle')}
          icon={<Ic icon={Crown} size={24} color={M.amber} />}
          iconColor={M.amber}
        />
        <div style={{ height: 20 }} />
        {packages.map((pkg, i) => (
          <PackageCard key={pkg.id} pkg={pkg} selected={i === 0} current={pkg.id === 2} />
        ))}
      </div>
    </PhoneScreen>
  )
}

/* ───────────────────────── payment (WebView) ───────────────────────── */

/**
 * `lib/views/subscription/payment_webview_screen.dart`: a Material 3 `AppBar` (the app's seeded
 * color scheme, not the dashboard colors) over the payment gateway's checkout page.
 */
export function PaymentPreview() {
  const { global, isDark, lang } = usePreview()
  const l = useL()
  // ColorScheme.fromSeed(0xFF29245A): surface / onSurface / onSurfaceVariant.
  const surface = isDark ? '#141318' : '#FCF8FF'
  const onSurface = isDark ? '#E5E1E9' : '#1C1B20'
  const onSurfaceVariant = isDark ? '#C8C5D0' : '#47464F'
  // The gateway's own page (always light, like most hosted checkouts).
  const ink = '#1F2937'
  const muted = '#6B7280'
  const line = '#E5E7EB'
  const field = (label: string, value: string, ltr = true) => (
    <div>
      <p style={{ fontSize: 12, fontWeight: 600, color: muted, marginBottom: 6 }}>{label}</p>
      <div style={{ padding: '12px 14px', border: `1px solid ${line}`, borderRadius: 8, fontSize: 15, color: ink, backgroundColor: '#FFFFFF' }}>
        {ltr ? <Ltr>{value}</Ltr> : value}
      </div>
    </div>
  )
  return (
    <PhoneScreen background={global.background} bottomInset={0} safeTop={false}>
      {/* AppBar (draws under the status bar) */}
      <div style={{ paddingTop: STATUS_BAR_HEIGHT, backgroundColor: surface }}>
      <div className="relative flex items-center justify-center" style={{ height: 56 }}>
        <div className="absolute flex items-center justify-center" style={{ insetInlineStart: 4, width: 48, height: 48 }}>
          <Ic icon={X} size={24} color={onSurfaceVariant} />
        </div>
        <span style={{ fontSize: 22, fontWeight: 700, color: onSurface }}>إتمام عملية الدفع</span>
      </div>
      </div>
      {/* WebView */}
      <div style={{ minHeight: 844 - 47 - 56, backgroundColor: '#F9FAFB', padding: '20px 20px 40px' }} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: `1px solid ${line}`, padding: 18 }}>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 13, color: muted }}>{l('باقة العائلة — سنوي', 'Family Plan — yearly')}</span>
            <span className="flex items-center" style={{ gap: 4, fontSize: 20, fontWeight: 800, color: ink }}>
              470.00 <Riyal size={16} color={ink} />
            </span>
          </div>
          <div style={{ height: 1, backgroundColor: line, margin: '16px 0' }} />
          <div className="flex" style={{ gap: 8, marginBottom: 16 }}>
            {['visa', 'mastercard', 'apple-pay'].map((b) => (
              <div
                key={b}
                className="flex flex-1 items-center justify-center"
                style={{ height: 40, borderRadius: 8, border: `1px solid ${b === 'visa' ? '#2563EB' : line}`, color: ink }}
              >
                <i className={`fa-brands fa-cc-${b === 'apple-pay' ? 'apple-pay' : b}`} style={{ fontSize: 24 }} />
              </div>
            ))}
          </div>
          <div className="flex flex-col" style={{ gap: 14 }}>
            {field(l('الاسم على البطاقة', 'Name on card'), 'OSAMA ALOTAIBI')}
            {field(l('رقم البطاقة', 'Card number'), '4111 1111 1111 ••••')}
            <div className="flex" style={{ gap: 12 }}>
              <div className="flex-1">{field(l('تاريخ الانتهاء', 'Expiry'), 'MM / YY')}</div>
              <div className="flex-1">{field('CVC', '•••')}</div>
            </div>
          </div>
          <div
            className="flex items-center justify-center"
            style={{ marginTop: 20, height: 48, borderRadius: 8, backgroundColor: '#2563EB', color: '#FFFFFF', gap: 8 }}
          >
            <Ic icon={Lock} size={16} color="#FFFFFF" />
            <span style={{ fontSize: 15, fontWeight: 700 }}>{l('ادفع 470.00 ر.س', 'Pay SAR 470.00')}</span>
          </div>
        </div>
        <div className="flex items-center justify-center" style={{ marginTop: 16, gap: 6, color: muted, fontSize: 12 }}>
          <Ic icon={ShieldCheck} size={14} color={muted} />
          {l('دفع آمن ومشفّر', 'Secure encrypted payment')}
        </div>
      </div>
    </PhoneScreen>
  )
}
