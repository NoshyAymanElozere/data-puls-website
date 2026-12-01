import type { ComponentType, CSSProperties } from 'react'
import {
  ArrowLeftRight,
  CheckCircle2,
  FileText,
  Pencil,
  RotateCcw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Store,
  Trash2,
  Users,
} from 'lucide-react'
import { usePreview } from '../../context'
import { PageHeader, PhoneScreen } from '../../shared'
import { APP, M, ReceiptIcon, Root, rgba, T, useTr1, WarrantyBadge } from './common'
import { AvatarPlaceholder } from './home'

type Icon = ComponentType<{ style?: CSSProperties }>

const CARD_SHADOW = '0 2px 4px rgba(0,0,0,0.05)'

function HeaderAction({ Icon, color }: { Icon: Icon; color: string }) {
  return (
    <div style={{ padding: 10, backgroundColor: rgba(color, 0.1), border: `1px solid ${rgba(color, 0.3)}`, borderRadius: 16 }}>
      <Icon style={{ width: 20, height: 20, color, display: 'block' }} />
    </div>
  )
}

function useSample() {
  const { lang } = usePreview()
  const ar = lang === 'ar'
  return {
    number: '10482',
    store: ar ? 'مكتبة جرير' : 'Jarir Bookstore',
    date: '2026/11/24',
    total: '4,299',
    creator: ar ? 'أسامة الحربي' : 'Osama Alharbi',
    notes: ar ? 'تم الشراء من فرع الرياض - طريق الملك فهد، مع حماية الشاشة.' : 'Bought at the Riyadh branch on King Fahd Rd, with a screen protector.',
    products: [
      {
        name: ar ? 'لابتوب ماك بوك إير M3' : 'MacBook Air M3 Laptop',
        qty: 1,
        price: 4099,
        warranty: { period: ar ? 'سنتان' : '2 Years', end: '2028/11/24', status: 'active' as const, remaining: 724 },
      },
      { name: ar ? 'حقيبة لابتوب' : 'Laptop sleeve', qty: 1, price: 200, warranty: null },
    ],
  }
}

/** `invoice_main_info_card.dart`. */
function MainInfoCard() {
  const { c, isDark, tr } = usePreview()
  const inv = useSample()
  const cyan = isDark ? M.cyan400 : M.cyan600
  return (
    <div
      className="flex flex-col"
      style={{ padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24, boxShadow: CARD_SHADOW }}
    >
      <div className="flex items-start">
        <div
          className="flex shrink-0 items-center justify-center"
          style={{ width: 48, height: 48, padding: 4, backgroundColor: c.background, borderRadius: 16, border: `1px solid ${c.border}` }}
        >
          <Store style={{ width: 24, height: 24, color: c.textSecondary }} />
        </div>
        <div style={{ width: 12 }} />
        <div className="flex min-w-0 flex-1 flex-col">
          <T s={14} w={700} c={c.textPrimary}>
            {inv.store}
          </T>
          <div style={{ height: 6 }} />
          <div className="flex items-center">
            <T s={12} w={500} c={c.textSecondary} className="flex-1">
              {`#${inv.number}`}
            </T>
            <div style={{ width: 8 }} />
            <T s={12} w={700} c="#F07522" style={{ whiteSpace: 'pre' }}>
              {'SAR '}
            </T>
            <T s={18} w={900} c={c.textPrimary}>
              {inv.total}
            </T>
          </div>
        </div>
      </div>

      <div style={{ height: 16 }} />
      <div
        className="flex items-start"
        style={{
          padding: 10,
          backgroundColor: isDark ? rgba('#150D28', 0.6) : rgba('#FCF8ED', 0.6),
          borderRadius: 16,
          border: `1px solid ${isDark ? '#37275D' : rgba('#E0D5C6', 0.4)}`,
        }}
      >
        <Users style={{ width: 16, height: 16, color: cyan, flexShrink: 0 }} />
        <div style={{ width: 6 }} />
        <T s={12} w={700} c={c.textPrimary} className="shrink-0">
          أُضيفت بواسطة:
        </T>
        <div style={{ width: 8 }} />
        <div className="shrink-0 overflow-hidden rounded-full" style={{ width: 24, height: 24, border: `1px solid ${rgba(M.cyan, 0.3)}` }}>
          <AvatarPlaceholder round />
        </div>
        <div style={{ width: 6 }} />
        <T s={12} w={700} c={c.textPrimary} className="min-w-0 flex-1">
          {inv.creator}
        </T>
      </div>

      <div style={{ height: 12 }} />
      <div
        style={{
          padding: 12,
          backgroundColor: c.background,
          borderRadius: 16,
          border: `1px solid ${isDark ? APP.borderDark : rgba(APP.borderLight, 0.6)}`,
        }}
      >
        <T s={12} w={700} c={c.textPrimary} style={{ display: 'block' }}>
          {tr('invoice_detail_notes')}
        </T>
        <T s={12} w={500} c={isDark ? '#D2D2D3' : '#291B4E'} style={{ display: 'block', marginTop: 4 }}>
          {inv.notes}
        </T>
      </div>
    </div>
  )
}

/** `invoice_products_list.dart`. */
function ProductsList() {
  const { c, isDark, tr } = usePreview()
  const tr1 = useTr1()
  const inv = useSample()
  const green = isDark ? M.green400 : M.green700
  return (
    <div
      className="flex flex-col"
      style={{ padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24, boxShadow: CARD_SHADOW }}
    >
      <div className="flex items-center justify-between">
        <T s={12} w={700} c={c.textPrimary}>
          {tr('invoice_detail_products')}
        </T>
        <span
          style={{
            padding: '2px 8px',
            backgroundColor: c.background,
            border: `1px solid ${isDark ? APP.borderDark : rgba(APP.borderLight, 0.6)}`,
            borderRadius: 12,
          }}
        >
          <T s={10} w={500} c={isDark ? M.purple300 : '#736A86'}>
            {tr1('invoice_detail_products_count', inv.products.length)}
          </T>
        </span>
      </div>
      <div style={{ height: 12 }} />
      {inv.products.map((p, i) => (
        <div key={p.name}>
          {i > 0 && (
            <div style={{ padding: '11.5px 0' }}>
              <div style={{ height: 1, backgroundColor: isDark ? rgba(APP.borderDark, 0.8) : rgba(APP.borderLight, 0.6) }} />
            </div>
          )}
          <div className="flex items-start">
            <div className="flex min-w-0 flex-1 flex-col">
              <T s={14} w={700} c={c.textPrimary}>
                {p.name}
              </T>
              <div className="flex items-center" style={{ marginTop: 4 }}>
                <T s={10} w={500} c={c.textSecondary}>
                  {tr('invoice_detail_quantity')}
                </T>
                <div style={{ width: 4 }} />
                <T s={10} w={700} c={c.textPrimary}>
                  {p.qty}
                </T>
                <div style={{ width: 4 }} />
                <T s={10} w={500} c={c.textSecondary}>
                  {`× ${p.price} SAR`}
                </T>
              </div>
            </div>
            <T s={12} w={700} c={c.textPrimary}>
              {`${p.price * p.qty} SAR`}
            </T>
          </div>
          <div style={{ height: 8 }} />
          {p.warranty && (
            <>
              <div className="flex items-center">
                <WarrantyBadge status={p.warranty.status} />
                <div style={{ width: 8 }} />
                <T s={10} w={500} c={c.textSecondary}>
                  {tr1('warranty_remaining_days', p.warranty.remaining)}
                </T>
              </div>
              <div style={{ height: 8 }} />
            </>
          )}
          <div className="flex items-center justify-between">
            {p.warranty ? (
              <div
                className="flex items-center"
                style={{
                  padding: '4px 10px',
                  backgroundColor: isDark ? rgba(M.green500, 0.2) : rgba(M.green500, 0.1),
                  border: `1px solid ${rgba(M.green500, 0.3)}`,
                  borderRadius: 12,
                }}
              >
                <ShieldCheck style={{ width: 14, height: 14, color: M.green600 }} />
                <div style={{ width: 6 }} />
                <T s={10} w={700} c={green}>
                  {p.warranty.period}
                </T>
                <div style={{ width: 4 }} />
                <T s={9} w={500} c={green}>
                  {tr1('invoice_detail_warranty_until', p.warranty.end)}
                </T>
              </div>
            ) : (
              <div
                className="flex items-center"
                style={{ padding: '6px 10px', backgroundColor: isDark ? M.grey800 : M.grey200, borderRadius: 12 }}
              >
                <ShieldAlert style={{ width: 14, height: 14, color: isDark ? M.grey400 : M.grey600 }} />
                <div style={{ width: 6 }} />
                <T s={10} w={700} c={isDark ? M.grey300 : M.grey700}>
                  لا يوجد ضمان
                </T>
              </div>
            )}
            <div className="flex items-center">
              <Pencil style={{ width: 12, height: 12, color: '#F07522' }} />
              <div style={{ width: 4 }} />
              <T s={11} w={700} c="#F07522">
                {tr('scan_warranty_edit')}
              </T>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/** `invoice_warranty_section.dart` (return + exchange available). */
function WarrantySection() {
  const { c } = usePreview()
  const status = '#10B981'
  const period = (Icon: Icon, iconColor: string, label: string, days: number, end: string) => (
    <div
      className="flex items-center justify-between"
      style={{ padding: 12, backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: 18 }}
    >
      <div className="flex items-center">
        <Icon style={{ width: 18, height: 18, color: iconColor }} />
        <div style={{ width: 10 }} />
        <div className="flex flex-col">
          <T s={10} c={c.textSecondary}>
            {label}
          </T>
          <T s={13} w={700} c={c.textPrimary}>
            {`${days} يوماً`}
          </T>
        </div>
      </div>
      <T s={11} w={500} c={c.textSecondary}>
        {`حتى ${end}`}
      </T>
    </div>
  )
  return (
    <div
      className="flex flex-col items-start"
      style={{ padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24, boxShadow: CARD_SHADOW }}
    >
      <div className="flex items-center">
        <div
          className="flex items-center justify-center"
          style={{ width: 34, height: 34, backgroundColor: rgba('#F96D11', 0.1), borderRadius: 12 }}
        >
          <RotateCcw style={{ width: 18, height: 18, color: '#F96D11' }} />
        </div>
        <div style={{ width: 10 }} />
        <T s={14} w={700} c={c.textPrimary}>
          مهلة استرجاع الفاتورة
        </T>
      </div>
      <div style={{ height: 10 }} />
      <div
        className="flex items-center"
        style={{ padding: '6px 12px', backgroundColor: rgba(status, 0.1), border: `1px solid ${rgba(status, 0.3)}`, borderRadius: 16 }}
      >
        <CheckCircle2 style={{ width: 14, height: 14, color: status }} />
        <div style={{ width: 6 }} />
        <T s={11} w={700} c={status}>
          متاح للاسترجاع والاستبدال
        </T>
      </div>
      <div style={{ height: 14 }} />
      <div className="flex w-full flex-col">
        {period(RotateCcw, '#F96D11', 'مهلة الاسترجاع', 14, '2026-12-08')}
        <div style={{ height: 10 }} />
        {period(ArrowLeftRight, M.purple, 'مهلة الاستبدال', 30, '2026-12-24')}
        <div style={{ height: 12 }} />
      </div>
      <div className="flex items-start">
        <FileText style={{ width: 14, height: 14, color: '#F96D11', flexShrink: 0 }} />
        <div style={{ width: 6 }} />
        <p style={{ margin: 0 }}>
          <T s={11} w={700} c={c.textPrimary}>
            {'الشروط: '}
          </T>
          <T s={11} c={c.textSecondary}>
            يشترط إحضار الفاتورة الأصلية وأن تكون البضاعة في التغليف الأصلي وغير مستخدمة.
          </T>
        </p>
      </div>
    </div>
  )
}

/** A photographed paper receipt, standing in for the invoice image from the API. */
function ReceiptPhoto() {
  const lines = [0, 1, 2, 3, 4, 5, 6]
  return (
    <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="hirz-receipt-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8A7F72" />
          <stop offset="1" stopColor="#5E554B" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill="url(#hirz-receipt-bg)" />
      <g transform="rotate(-4 160 110)">
        <rect x="95" y="-10" width="130" height="250" fill="#FBFAF6" />
        <rect x="125" y="8" width="70" height="8" rx="2" fill="#3A3A3A" />
        <rect x="115" y="22" width="90" height="4" rx="2" fill="#9A9A9A" />
        {lines.map((i) => (
          <g key={i}>
            <rect x="108" y={40 + i * 14} width={60 - (i % 3) * 10} height="4" rx="2" fill="#7A7A7A" />
            <rect x="182" y={40 + i * 14} width="30" height="4" rx="2" fill="#7A7A7A" />
          </g>
        ))}
        <rect x="108" y="142" width="104" height="1.5" fill="#BDBDBD" />
        <rect x="108" y="150" width="40" height="6" rx="2" fill="#3A3A3A" />
        <rect x="172" y="150" width="40" height="6" rx="2" fill="#3A3A3A" />
        <g transform="translate(135 166)" fill="#2B2B2B">
          <rect width="50" height="50" fill="#FBFAF6" />
          <rect x="0" y="0" width="14" height="14" />
          <rect x="36" y="0" width="14" height="14" />
          <rect x="0" y="36" width="14" height="14" />
          <rect x="20" y="4" width="6" height="6" />
          <rect x="20" y="20" width="10" height="10" />
          <rect x="36" y="22" width="6" height="6" />
          <rect x="24" y="38" width="8" height="8" />
          <rect x="40" y="38" width="8" height="8" />
          <rect x="4" y="22" width="8" height="6" />
        </g>
      </g>
    </svg>
  )
}

/** `invoice_image_card.dart` (image attachment). */
function ImageCard() {
  const { c, tr } = usePreview()
  const orange = '#F07522'
  return (
    <div
      className="flex flex-col"
      style={{ padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24, boxShadow: CARD_SHADOW }}
    >
      <div className="flex items-center justify-between">
        <T s={12} w={700} c={c.textPrimary} className="min-w-0 flex-1">
          {tr('invoice_detail_image_qr')}
        </T>
        <T s={12} w={500} c={orange}>
          إضغط للتكبير 🔍
        </T>
        <div style={{ width: 8 }} />
        <div className="flex items-center" style={{ padding: '6px 10px', backgroundColor: rgba(orange, 0.1), borderRadius: 20 }}>
          <Share2 style={{ width: 18, height: 18, color: orange }} />
          <div style={{ width: 4 }} />
          <T s={12} w={500} c={orange}>
            {tr('invoice_detail_share')}
          </T>
        </div>
      </div>
      <div style={{ height: 12 }} />
      <div className="overflow-hidden" style={{ height: 220, backgroundColor: c.background, borderRadius: 16, border: `1px solid ${c.border}` }}>
        <ReceiptPhoto />
      </div>
    </div>
  )
}

/** `lib/views/invoices/invoice_detail_view.dart`. */
export function InvoiceDetailsPreview() {
  const { c, tr } = usePreview()
  const tr1 = useTr1()
  const inv = useSample()
  return (
    <PhoneScreen background={c.background}>
      <Root style={{ padding: '24px 24px' }}>
        <PageHeader
          title={tr1('invoice_detail_title', inv.number)}
          subtitle={`${inv.store} • ${inv.date}`}
          icon={<ReceiptIcon size={24} color={M.purple400} />}
          iconColor={M.purple400}
          action={
            <div className="flex items-center" style={{ marginInlineStart: -4, gap: 8 }}>
              <HeaderAction Icon={Pencil} color={M.purple400} />
              <HeaderAction Icon={Trash2} color={M.red400} />
            </div>
          }
        />
        <div style={{ height: 24 }} />
        <MainInfoCard />
        <div style={{ height: 16 }} />
        <ProductsList />
        <div style={{ height: 16 }} />
        <WarrantySection />
        <div style={{ height: 16 }} />
        <ImageCard />
        <div style={{ height: 24 }} />
        <div
          className="flex items-center justify-center"
          style={{ padding: '14px 0', backgroundColor: M.red600, borderRadius: 18 }}
        >
          <Trash2 style={{ width: 18, height: 18, color: '#FFFFFF' }} />
          <div style={{ width: 8 }} />
          <T s={14} w={700} c="#FFFFFF">
            {tr('invoice_delete_title')}
          </T>
        </div>
        <div style={{ height: 48 }} />
      </Root>
    </PhoneScreen>
  )
}
