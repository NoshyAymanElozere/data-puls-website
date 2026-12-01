import type { ComponentType, CSSProperties } from 'react'
import {
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  ShieldX,
  SlidersHorizontal,
  User,
  Users,
  X,
} from 'lucide-react'
import { PreviewProvider, usePreview } from '../../context'
import { MainTabScreen } from '../../mainLayout'
import { Fa, SheetOverlay } from '../../shared'
import { APP, M, ReceiptIcon, Root, rgba, SHADOW_SM, T, useTr1, WarrantyBadge } from './common'
import { sampleInvoices, type SampleInvoice } from './data'
import { AvatarPlaceholder } from './home'

export const INVOICES_TOTAL = 12

/** `invoices_page_header.dart` (tab: no back button, icon = the bar's invoices icon). */
function InvoicesPageHeader() {
  const { c, tr } = usePreview()
  return (
    <div className="flex items-center">
      <div
        className="flex shrink-0 items-center justify-center"
        style={{
          width: 48,
          height: 48,
          backgroundColor: rgba(APP.purple, 0.1),
          borderRadius: 16,
          border: `1px solid ${rgba(APP.purple, 0.2)}`,
        }}
      >
        <Fa name="receipt" size={22} color={APP.purple} />
      </div>
      <div style={{ width: 16 }} />
      <div className="flex min-w-0 flex-1 flex-col">
        <T s={22} w={900} c={c.textPrimary}>
          {tr('invoices_title')}
        </T>
        <T s={14} w={600} c={c.textSecondary} style={{ marginTop: 4 }}>
          {tr('invoices_subtitle')}
        </T>
      </div>
    </div>
  )
}

/** `invoices_search_bar.dart` (no active filters). */
function InvoicesSearchBar() {
  const { c, isDark, tr } = usePreview()
  const box: CSSProperties = {
    height: 48,
    backgroundColor: c.card,
    borderRadius: 16,
    border: `1px solid ${c.border}`,
    boxShadow: SHADOW_SM,
  }
  return (
    <div className="flex items-center">
      <div className="flex min-w-0 flex-1 items-center" style={box}>
        <div className="flex shrink-0 items-center justify-center" style={{ width: 48 }}>
          <Search style={{ width: 16, height: 16, color: c.textSecondary }} />
        </div>
        <T s={13} c={isDark ? rgba(APP.purpleLight, 0.5) : rgba(APP.subtitleLight, 0.7)} className="truncate">
          {tr('invoices_search_hint')}
        </T>
      </div>
      <div style={{ width: 10 }} />
      <div className="flex items-center" style={{ ...box, padding: '0 16px' }}>
        <SlidersHorizontal style={{ width: 18, height: 18, color: c.textPrimary }} />
        <div style={{ width: 8 }} />
        <T s={14} w={700} c={c.textPrimary}>
          {tr('invoices_filter_btn')}
        </T>
      </div>
    </div>
  )
}

/** `invoices_results_header.dart`. */
function InvoicesResultsHeader({ count }: { count: number }) {
  const { c, isDark, tr } = usePreview()
  const tr1 = useTr1()
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <T s={14} w={700} c={c.textSecondary}>
          {tr('invoices_results')}
        </T>
        <div style={{ width: 6 }} />
        <span
          style={{
            padding: '2px 8px',
            backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : rgba(APP.textLight, 0.1),
            borderRadius: 6,
          }}
        >
          <T s={13} w={900} c={isDark ? '#FFFFFF' : APP.textLight}>
            {tr1('invoices_count', count)}
          </T>
        </span>
      </div>
      <div
        className="flex items-center"
        style={{ padding: '6px 10px', backgroundColor: c.card, borderRadius: 10, border: `1px solid ${c.border}` }}
      >
        <ArrowUpDown style={{ width: 14, height: 14, color: c.primary }} />
        <div style={{ width: 6 }} />
        <T s={12} w={700} c={c.textPrimary}>
          {tr('invoices_sort_newest')}
        </T>
      </div>
    </div>
  )
}

/** `invoice_list_item.dart`. */
function InvoiceListItem({ inv }: { inv: SampleInvoice }) {
  const { c, isDark, lang, tr } = usePreview()
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight
  const teal = M.teal500
  return (
    <div
      className="flex flex-col"
      style={{ padding: 14, backgroundColor: c.card, borderRadius: 16, border: `1px solid ${c.border}`, boxShadow: SHADOW_SM }}
    >
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 flex-1 items-center">
          <div
            className="flex shrink-0 items-center justify-center"
            style={{
              width: 44,
              height: 44,
              padding: 4,
              backgroundColor: c.background,
              borderRadius: 16,
              border: `1px solid ${isDark ? rgba('#37275D', 0.8) : rgba('#E0D5C6', 0.7)}`,
            }}
          >
            <ReceiptIcon size={20} color={M.grey} />
          </div>
          <div style={{ width: 12 }} />
          <div className="flex min-w-0 flex-1 flex-col">
            <T s={16} w={900} c={c.textPrimary} className="truncate">
              {inv.store}
            </T>
            <T s={13} w={600} c={c.textSecondary} className="truncate" style={{ marginTop: 2 }}>
              {`${inv.category} • ${inv.date}`}
            </T>
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex flex-col items-end">
            <div className="flex items-center">
              <T s={16} w={900} c={isDark ? APP.bgLight : APP.textLight} ltr>
                {inv.amount}
              </T>
              <div style={{ width: 4 }} />
              <T s={11} w={700} c={APP.orange}>
                {tr('scan_currency')}
              </T>
            </div>
            <T s={12} w={600} c={c.textSecondary} ltr>
              {`#${inv.number}`}
            </T>
          </div>
          <div style={{ width: 8 }} />
          <Chevron style={{ width: 16, height: 16, color: c.textSecondary }} />
        </div>
      </div>
      <div style={{ height: 12 }} />
      <div style={{ height: 1, backgroundColor: isDark ? '#2E1D52' : '#FCF8ED' }} />
      <div style={{ height: 8 }} />
      <div className="flex items-center">
        <div className="flex min-w-0 flex-1 items-center">
          <div className="shrink-0 overflow-hidden rounded-full" style={{ width: 16, height: 16, border: '1px solid #E0D5C6' }}>
            <AvatarPlaceholder round />
          </div>
          <div style={{ width: 6 }} />
          <T s={10} w={700} c={c.textSecondary} className="truncate">
            {inv.creator}
          </T>
        </div>
        <div style={{ width: 8 }} />
        {inv.warranty ? (
          <WarrantyBadge status={inv.warranty} />
        ) : (
          <span
            className="inline-flex items-center"
            style={{ padding: '2px 6px', backgroundColor: rgba(teal, 0.1), borderRadius: 12 }}
          >
            <span className="rounded-full" style={{ width: 6, height: 6, backgroundColor: teal }} />
            <span style={{ width: 4 }} />
            <T s={10} w={700} c={isDark ? M.teal400 : M.teal600}>
              {tr('home_category_verified')}
            </T>
          </span>
        )}
      </div>
    </div>
  )
}

/** `invoices_view.dart` body (the invoices tab). */
export function InvoicesScreen() {
  const { c, lang } = usePreview()
  const invoices = sampleInvoices(lang)
  return (
    <MainTabScreen active="invoices" background={c.background}>
      <Root style={{ padding: '16px 16px 24px' }}>
        <InvoicesPageHeader />
        <div style={{ height: 16 }} />
        <InvoicesSearchBar />
        <div style={{ height: 12 }} />
        <InvoicesResultsHeader count={INVOICES_TOTAL} />
        <div style={{ height: 12 }} />
        <div className="flex flex-col" style={{ gap: 12 }}>
          {invoices.map((inv) => (
            <InvoiceListItem key={inv.number} inv={inv} />
          ))}
        </div>
      </Root>
    </MainTabScreen>
  )
}

export function InvoicesPreview() {
  return <InvoicesScreen />
}

type LucideIcon = ComponentType<{ style?: CSSProperties }>

/** `invoices_filter_bottom_sheet.dart` over the invoices tab (all filters on their defaults). */
export function InvoicesFilterPreview() {
  const preview = usePreview()
  const { c, isDark, lang, tr } = preview
  const tr1 = useTr1()
  const divider = isDark ? APP.borderDark : rgba(APP.borderLight, 0.6)
  const offText = isDark ? '#D2D2D3' : '#291B4E'
  const members = lang === 'ar' ? ['سارة (الزوجة)', 'خالد (الابن)', 'نورة (الابنة)'] : ['Sara (Wife)', 'Khalid (Son)', 'Noura (Daughter)']

  const sectionHeader = (Icon: LucideIcon, iconColor: string, title: string) => (
    <div className="flex items-center">
      <Icon style={{ width: 14, height: 14, color: iconColor }} />
      <div style={{ width: 6 }} />
      <T s={11} w={700} c={c.textPrimary}>
        {title}
      </T>
    </div>
  )

  const chip = (opts: {
    label: string
    selected: boolean
    selectedColor: string
    Icon?: LucideIcon
    iconColor?: string
    padX?: number
    check?: boolean
  }) => {
    const { label, selected, selectedColor, Icon, iconColor, padX = 12, check = true } = opts
    return (
      <div
        key={label}
        className="inline-flex items-center"
        style={{
          padding: `10px ${padX}px`,
          backgroundColor: selected ? selectedColor : c.card,
          borderRadius: 12,
          border: `1px solid ${selected ? selectedColor : c.border}`,
        }}
      >
        {Icon && (
          <>
            <Icon style={{ width: 14, height: 14, color: selected ? '#FFFFFF' : iconColor }} />
            <div style={{ width: 6 }} />
          </>
        )}
        <T s={11} w={700} c={selected ? '#FFFFFF' : offText}>
          {label}
        </T>
        {selected && check && (
          <>
            <div style={{ width: 6 }} />
            <Check style={{ width: 12, height: 12, color: '#FFFFFF' }} />
          </>
        )}
      </div>
    )
  }

  return (
    <SheetOverlay
      behind={
        // Own stacking context, so the tab's bottom bar stays under the dimmed barrier.
        // The invoices tab keeps its own theme: draw it with the global colors, not the sheet's.
        <div className="absolute inset-0 isolate">
          <PreviewProvider value={{ ...preview, c: preview.global, screenKey: 'invoices' }}>
            <InvoicesScreen />
          </PreviewProvider>
        </div>
      }
      background={isDark ? '#1A1130' : '#FCF8ED'}
      radius={32}
      handle={false}
      style={{ borderTop: `1px solid ${c.border}`, paddingBottom: 0 }}
    >
      <Root>
        <div className="flex justify-center">
          <div style={{ marginTop: 12, marginBottom: 4, width: 40, height: 4, borderRadius: 2, backgroundColor: c.border }} />
        </div>
        <div className="flex items-center justify-between" style={{ padding: '8px 16px 12px' }}>
          <div className="flex items-center">
            <div style={{ padding: 8, backgroundColor: rgba(APP.orange, 0.1), borderRadius: 12 }}>
              <SlidersHorizontal style={{ width: 16, height: 16, color: APP.orange, display: 'block' }} />
            </div>
            <div style={{ width: 8 }} />
            <div className="flex flex-col">
              <T s={12} w={900} c={c.textPrimary}>
                {tr('invoices_filter_options')}
              </T>
              <T s={10} c={c.textSecondary}>
                {tr('invoices_filter_options_desc')}
              </T>
            </div>
          </div>
          <div
            className="rounded-full"
            style={{ padding: 6, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}
          >
            <X style={{ width: 16, height: 16, color: isDark ? '#FFFFFF' : '#736A86', display: 'block' }} />
          </div>
        </div>
        <div style={{ height: 1, backgroundColor: divider }} />

        <div className="flex flex-col" style={{ padding: 16 }}>
          {sectionHeader(Users, isDark ? M.purple400 : M.purple600, tr('invoices_filter_family'))}
          <div style={{ height: 8 }} />
          <div className="flex flex-wrap" style={{ gap: 8 }}>
            {chip({ label: tr('invoices_family_all'), selected: true, selectedColor: '#291B4E', Icon: Users, iconColor: c.textSecondary })}
            {chip({ label: tr('invoices_family_me'), selected: false, selectedColor: '#291B4E', Icon: User, iconColor: c.textSecondary })}
            {members.map((m) => chip({ label: m, selected: false, selectedColor: '#291B4E', Icon: User, iconColor: c.textSecondary }))}
          </div>

          <div style={{ height: 16 }} />
          {sectionHeader(FileCheck, isDark ? M.teal400 : M.teal600, tr('invoices_status_title'))}
          <div style={{ height: 8 }} />
          <div className="flex flex-wrap" style={{ gap: 8 }}>
            {chip({ label: tr('invoices_status_all'), selected: true, selectedColor: M.teal600, padX: 14, check: false })}
            {chip({ label: tr('invoices_status_verified'), selected: false, selectedColor: M.teal600, padX: 14, check: false })}
            {chip({ label: tr('invoices_status_pending'), selected: false, selectedColor: M.teal600, padX: 14, check: false })}
          </div>

          <div style={{ height: 16 }} />
          {sectionHeader(ShieldCheck, '#F07522', tr('invoices_warranty_title'))}
          <div style={{ height: 8 }} />
          <div className="flex flex-wrap" style={{ gap: 8 }}>
            {chip({ label: tr('invoices_warranty_all'), selected: true, selectedColor: '#F07522', Icon: ShieldCheck, iconColor: '#736A86' })}
            {chip({ label: tr('invoices_warranty_active'), selected: false, selectedColor: '#F07522', Icon: ShieldCheck, iconColor: M.teal500 })}
            {chip({ label: tr('invoices_warranty_expiring'), selected: false, selectedColor: '#F07522', Icon: ShieldAlert, iconColor: M.amber500 })}
            {chip({ label: tr('invoices_warranty_expired'), selected: false, selectedColor: '#F07522', Icon: ShieldX, iconColor: M.purple500 })}
            {chip({ label: tr('invoices_warranty_none'), selected: false, selectedColor: '#F07522', Icon: ShieldOff, iconColor: M.grey500 })}
          </div>
        </div>

        <div style={{ padding: '12px 16px 24px', borderTop: `1px solid ${divider}` }}>
          <div
            className="flex items-center justify-center"
            style={{ padding: '14px 0', backgroundColor: '#F07522', borderRadius: 16, boxShadow: '0 2px 4px rgba(0,0,0,0.12)' }}
          >
            <T s={14} w={900} c="#FFFFFF">
              {tr1('invoices_show_results', INVOICES_TOTAL)}
            </T>
          </div>
        </div>
      </Root>
    </SheetOverlay>
  )
}
