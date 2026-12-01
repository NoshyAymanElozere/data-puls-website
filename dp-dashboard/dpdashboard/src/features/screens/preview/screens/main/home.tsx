import type { CSSProperties } from 'react'
import { Bell, Camera, ChevronLeft, ChevronRight, Plus, Search, Sparkles, Upload } from 'lucide-react'
import { alpha, usePreview } from '../../context'
import { MainTabScreen } from '../../mainLayout'
import { M, ReceiptIcon, Root, rgba, SHADOW_SM, T, useDefaultText, useTr1, WarrantyBadge } from './common'
import { sampleInvoices, sampleUser, type SampleInvoice } from './data'

/** `lib/views/home/widgets/home_header.dart`. */
function HomeHeader() {
  const { c, isDark, lang, tr } = usePreview()
  const tr1 = useTr1()
  const user = sampleUser(lang)
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            border: `2px solid ${alpha('#F07522', 0.4)}`,
            padding: 2,
            flexShrink: 0,
          }}
        >
          <AvatarPlaceholder radius={14} />
        </div>
        <div style={{ width: 12 }} />
        <div className="flex flex-col">
          <T s={16} w={900} c={c.textPrimary}>
            {tr1('home_welcome', user.name)}
          </T>
          <T s={12} w={700} c={c.textSecondary} style={{ marginTop: 2 }}>
            {`${tr1('home_registered_invoices', user.invoicesCount)} • ${user.invoicesSum} ${tr('scan_currency')}`}
          </T>
        </div>
      </div>
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{
          width: 44,
          height: 44,
          backgroundColor: c.card,
          borderRadius: 16,
          border: `1px solid ${c.border}`,
          boxShadow: SHADOW_SM,
        }}
      >
        <Bell style={{ width: 20, height: 20, color: c.textPrimary }} />
        <div
          className="absolute flex items-center justify-center rounded-full"
          style={{
            top: 8,
            right: 8,
            minWidth: 16,
            minHeight: 16,
            padding: 2,
            backgroundColor: '#F07522',
            border: `2px solid ${isDark ? '#150D28' : '#FFFFFF'}`,
          }}
        >
          <T s={10} w={900} c="#FFFFFF" style={{ lineHeight: 1 }}>
            3
          </T>
        </div>
      </div>
    </div>
  )
}

/** The API's placeholder avatar (`UserAvatar::placeholder()`): a grey person silhouette. */
export function AvatarPlaceholder({ radius, round }: { radius?: number; round?: boolean }) {
  return (
    <div
      className="h-full w-full overflow-hidden"
      style={{ borderRadius: round ? '50%' : radius, backgroundColor: '#E5E7EB' }}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full">
        <circle cx="20" cy="15" r="7.5" fill="#9CA3AF" />
        <path d="M5 40c1.5-9 8-13.5 15-13.5S33.5 31 35 40Z" fill="#9CA3AF" />
      </svg>
    </div>
  )
}

/** `lib/views/home/widgets/dashboard_banner.dart` (with the API's stat tiles). */
function DashboardBanner() {
  const { lang, tr } = usePreview()
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight
  const stats =
    lang === 'ar'
      ? [
          { key: 'warranties', count: 8, label: 'ضمانات سارية' },
          { key: 'expiring_soon', count: 2, label: 'تنتهي قريباً' },
          { key: 'expired', count: 1, label: 'ضمانات منتهية' },
        ]
      : [
          { key: 'warranties', count: 8, label: 'Active warranties' },
          { key: 'expiring_soon', count: 2, label: 'Expiring soon' },
          { key: 'expired', count: 1, label: 'Expired' },
        ]
  const valueColor = (key: string) =>
    key === 'warranties' ? '#4ADE80' : key === 'expiring_soon' ? '#B8B3CC' : key === 'expired' ? '#F87171' : '#FFFFFF'

  return (
    <div
      style={{
        padding: 14,
        borderRadius: 20,
        background: 'linear-gradient(to left, #291B4E, #42327F)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.26)',
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 flex-1 items-center">
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ width: 36, height: 36, backgroundColor: '#F07522', borderRadius: 12 }}
          >
            <Sparkles style={{ width: 18, height: 18, color: '#FFFFFF' }} />
          </div>
          <div style={{ width: 12 }} />
          <div className="flex min-w-0 flex-1 flex-col">
            <T s={15} w={900} c="#FFFFFF" className="truncate">
              {tr('home_dashboard_title')}
            </T>
            <T s={12} c={M.purple200} className="truncate" style={{ marginTop: 2 }}>
              {tr('home_dashboard_subtitle')}
            </T>
          </div>
        </div>
        <div style={{ width: 8 }} />
        <div
          className="flex items-center"
          style={{ padding: '6px 10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12 }}
        >
          <T s={13} w={700} c="#F07522">
            {tr('home_open')}
          </T>
          <span style={{ width: 4 }} />
          <Chevron style={{ width: 14, height: 14, color: '#F07522' }} />
        </div>
      </div>
      <div style={{ padding: '12px 0' }}>
        <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.12)' }} />
      </div>
      <div className="flex items-stretch" style={{ gap: 6 }}>
        {stats.map((s) => (
          <div
            key={s.key}
            className="flex flex-1 flex-col items-center justify-center"
            style={{ padding: '10px 4px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14 }}
          >
            <T s={18} w={900} c={valueColor(s.key)}>
              {s.count}
            </T>
            <T s={11} c={M.purple200} className="text-center" style={{ marginTop: 2, lineHeight: 1.3 }}>
              {s.label}
            </T>
          </div>
        ))}
      </div>
    </div>
  )
}

/** `lib/views/home/widgets/action_cards.dart`. */
function ActionCards() {
  const { c, isDark, tr } = usePreview()
  const white = {
    backgroundColor: c.card,
    borderRadius: 24,
    border: `1px solid ${c.border}`,
    boxShadow: SHADOW_SM,
  }
  const card = (
    Icon: typeof Camera,
    title: string,
    subtitle: string,
    iconColor: string,
    iconBg: string,
    titleColor: string,
    subtitleColor: string,
    style: CSSProperties,
  ) => (
    <div className="flex flex-1 flex-col justify-between" style={{ minHeight: 128, padding: 12, ...style }}>
      <div className="flex items-center justify-center" style={{ width: 36, height: 36, backgroundColor: iconBg, borderRadius: 12 }}>
        <Icon style={{ width: 20, height: 20, color: iconColor }} />
      </div>
      <div style={{ height: 8 }} />
      <div className="flex flex-col">
        <T s={14} w={900} c={titleColor}>
          {title}
        </T>
        <T s={12} c={subtitleColor} style={{ marginTop: 2 }}>
          {subtitle}
        </T>
      </div>
    </div>
  )
  return (
    <div className="flex flex-col">
      <div className="flex items-stretch" style={{ gap: 10 }}>
        {card(Camera, tr('home_scan_ai'), tr('home_scan_ai_desc'), '#FFFFFF', 'rgba(255,255,255,0.2)', '#FFFFFF', rgba(M.orange200, 0.9), {
          borderRadius: 24,
          background: 'linear-gradient(to bottom right, #291B4E, #42327F, #F07522)',
          border: `1px solid ${isDark ? rgba('#37275D', 0.6) : 'transparent'}`,
          boxShadow: `0 4px 10px ${rgba('#F07522', 0.2)}`,
        })}
        {card(
          Upload,
          tr('home_scan_gallery'),
          tr('home_scan_gallery_desc'),
          '#8B5CF6',
          isDark ? '#291B4E' : '#F3EEFF',
          c.textPrimary,
          c.textSecondary,
          white,
        )}
      </div>
      <div style={{ height: 10 }} />
      <div className="flex items-center" style={{ height: 48, padding: '0 8px', ...white, borderRadius: 16 }}>
        <div
          className="flex shrink-0 items-center justify-center"
          style={{ width: 32, height: 32, backgroundColor: isDark ? '#291B4E' : '#FCF8ED', borderRadius: 10 }}
        >
          <Plus style={{ width: 18, height: 18, color: '#F07522' }} />
        </div>
        <div style={{ width: 10 }} />
        <T s={14} w={900} c={c.textPrimary} className="truncate">
          {tr('home_add_manual')}
        </T>
      </div>
    </div>
  )
}

/** `lib/views/home/widgets/home_search_bar.dart`. */
function HomeSearchBar() {
  const { c, isDark, tr } = usePreview()
  return (
    <div
      className="flex items-center"
      style={{ height: 48, backgroundColor: c.card, borderRadius: 16, border: `1px solid ${c.border}`, boxShadow: SHADOW_SM }}
    >
      <div className="flex shrink-0 items-center justify-center" style={{ width: 48 }}>
        <Search style={{ width: 16, height: 16, color: c.textSecondary }} />
      </div>
      <T s={14} c={isDark ? rgba(M.purple300, 0.5) : rgba('#736A86', 0.7)} className="truncate">
        {tr('home_search_hint')}
      </T>
    </div>
  )
}

/** `InvoiceCard` in `recent_invoices_list.dart`. */
function HomeInvoiceCard({ inv }: { inv: SampleInvoice }) {
  const { c, isDark } = usePreview()
  return (
    <div
      className="flex items-center justify-between"
      style={{ padding: 12, backgroundColor: c.card, borderRadius: 16, border: `1px solid ${c.border}`, boxShadow: SHADOW_SM }}
    >
      <div className="flex min-w-0 flex-1 items-center">
        <div
          className="flex shrink-0 items-center justify-center"
          style={{
            width: 40,
            height: 40,
            backgroundColor: isDark ? '#291B4E' : '#FCF8ED',
            borderRadius: 12,
            border: `1px solid ${c.border}`,
          }}
        >
          <ReceiptIcon size={20} color={M.grey} />
        </div>
        <div style={{ width: 12 }} />
        <div className="flex min-w-0 flex-1 flex-col">
          <T s={14} w={900} c={c.textPrimary} className="truncate">
            {inv.store}
          </T>
          <T s={12} w={600} c={c.textSecondary} className="truncate" style={{ marginTop: 2 }}>
            {`${inv.date} • ${inv.category}`}
          </T>
        </div>
      </div>
      <div style={{ width: 8 }} />
      <div className="flex flex-col items-end">
        <T s={14} w={900} c={c.textPrimary} ltr>
          {`${inv.amount} SAR`}
        </T>
        {inv.warranty && (
          <div style={{ marginTop: 4 }}>
            <WarrantyBadge status={inv.warranty} showIcon={false} />
          </div>
        )}
      </div>
    </div>
  )
}

/** `lib/views/home/widgets/recent_invoices_list.dart`. */
function RecentInvoices() {
  const { lang, tr } = usePreview()
  const text = useDefaultText()
  const invoices = sampleInvoices(lang).slice(0, 4)
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <ReceiptIcon size={20} color={M.purple} />
          <div style={{ width: 8 }} />
          <T s={16} w={900} c={text}>
            {tr('home_recent_invoices')}
          </T>
          <div style={{ width: 8 }} />
          <span style={{ padding: '2px 8px', backgroundColor: rgba(M.grey, 0.15), borderRadius: 10 }}>
            <T s={12} w={700} c={text}>
              {invoices.length}
            </T>
          </span>
        </div>
        <div className="flex items-center">
          <T s={14} w={900} c="#F07522">
            {tr('home_view_all')}
          </T>
          <span style={{ width: 2 }} />
          <Chevron style={{ width: 14, height: 14, color: '#F07522' }} />
        </div>
      </div>
      <div style={{ height: 12 }} />
      <div className="flex flex-col" style={{ gap: 8 }}>
        {invoices.map((inv) => (
          <HomeInvoiceCard key={inv.number} inv={inv} />
        ))}
      </div>
    </div>
  )
}

/** `lib/views/home/home_view.dart` inside `MainLayout` (home tab). */
export function HomePreview() {
  const { c } = usePreview()
  return (
    <MainTabScreen active="home" background={c.background}>
      <Root style={{ padding: '16px 16px 20px' }}>
        <HomeHeader />
        <div style={{ height: 16 }} />
        <DashboardBanner />
        <div style={{ height: 16 }} />
        <ActionCards />
        <div style={{ height: 16 }} />
        <HomeSearchBar />
        <div style={{ height: 24 }} />
        <RecentInvoices />
      </Root>
    </MainTabScreen>
  )
}

