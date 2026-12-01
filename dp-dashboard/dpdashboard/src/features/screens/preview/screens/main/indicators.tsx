import type { ComponentType, CSSProperties } from 'react'
import {
  AlarmClock,
  BarChart2,
  Box,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Laptop,
  ShieldCheck,
  ShieldOff,
  ShoppingBag,
  Sofa,
  TrendingUp,
  Tv,
} from 'lucide-react'
import { usePreview } from '../../context'
import { PhoneScreen } from '../../shared'
import { APP, FitText, M, Root, rgba, T, useTr1 } from './common'

type Icon = ComponentType<{ style?: CSSProperties }>

/** Sample `GET /api/indicators` data (the API's texts follow the app language). */
function useIndicatorsData() {
  const { lang, tr } = usePreview()
  const tr1 = useTr1()
  const ar = lang === 'ar'
  const cur = ar ? 'ر.س' : 'SAR'
  return {
    dateFilters: [
      { key: 'all', label: tr('indicators_date_all') },
      { key: 'this_month', label: tr('indicators_date_this_month') },
      { key: 'custom', label: tr('indicators_date_custom') },
    ],
    metrics: [
      {
        title: 'إجمالي الإنفاق',
        value: `18,640 ${cur}`,
        subtitle: ar ? 'متوسط 1,553 ر.س / فاتورة' : 'Avg 1,553 SAR / invoice',
        Icon: TrendingUp as Icon,
        iconColor: M.purple,
        iconBase: M.purple,
      },
      {
        title: 'الفواتير المسجلة',
        value: '12 فاتورة',
        subtitle: ar ? 'خلال هذا الشهر' : 'During this month',
        subtitleColor: M.teal,
        Icon: FileText as Icon,
        iconColor: M.purple400,
        iconBase: M.purple,
      },
      {
        title: 'الضمانات السارية',
        value: ar ? '8 من 11' : '8 of 11',
        valueColor: M.teal,
        subtitle: ar ? '2 تنتهي قريباً' : '2 expiring soon',
        Icon: ShieldCheck as Icon,
        iconColor: M.teal,
        iconBase: M.teal,
      },
      {
        title: tr('indicators_expiring_soon_warranties'),
        value: '2',
        valueColor: M.orange800,
        subtitle: tr1('indicators_expiring_soon_subtitle', 30),
        Icon: AlarmClock as Icon,
        iconColor: M.orange700,
        iconBase: M.orange,
      },
      {
        title: tr('indicators_expired_warranties'),
        value: `1 ${tr('indicators_of')} 11`,
        valueColor: M.red700,
        subtitle: tr('indicators_expired_subtitle'),
        Icon: ShieldOff as Icon,
        iconColor: M.red600,
        iconBase: M.red,
      },
      {
        title: 'قيمة الأصول',
        value: `17,420 ${cur}`,
        subtitle: ar ? '9 أجهزة وممتلكات' : '9 devices & assets',
        Icon: Box as Icon,
        iconColor: M.orange,
        iconBase: M.orange,
      },
    ] as {
      title: string
      value: string
      subtitle: string
      Icon: Icon
      iconColor: string
      iconBase: string
      valueColor?: string
      subtitleColor?: string
    }[],
    trend: {
      title: ar ? 'حركة الإنفاق الشهرية' : 'Monthly spending',
      subtitle: ar ? 'آخر 6 أشهر' : 'Last 6 months',
      months: (ar
        ? ['يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر']
        : ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
      ).map((name, i) => ({ name, amount: [2140, 980, 3560, 1720, 4410, 5830][i], current: i === 5 })),
    },
    categories: {
      title: ar ? 'المصروفات حسب الفئة' : 'Expenses by category',
      countText: ar ? '4 فئات' : '4 categories',
      items: [
        { name: ar ? 'إلكترونيات' : 'Electronics', amount: '9,520', pct: 51, count: ar ? '5 فواتير' : '5 invoices', color: '#8B5CF6', Icon: Laptop as Icon, subs: true },
        { name: ar ? 'أجهزة منزلية' : 'Home Appliances', amount: '4,980', pct: 27, count: ar ? '3 فواتير' : '3 invoices', color: '#F59E0B', Icon: Tv as Icon, subs: false },
        { name: ar ? 'أثاث' : 'Furniture', amount: '2,870', pct: 15, count: ar ? 'فاتورتان' : '2 invoices', color: '#10B981', Icon: Sofa as Icon, subs: false },
        { name: ar ? 'نثريات' : 'Miscellaneous', amount: '1,270', pct: 7, count: ar ? 'فاتورتان' : '2 invoices', color: '#EC4899', Icon: ShoppingBag as Icon, subs: false },
      ],
    },
    warranties: {
      title: ar ? 'الضمانات والعمليات' : 'Warranties & operations',
      filters: [
        { key: 'all', label: `${tr('indicators_filter_all')} (11)` },
        { key: 'active', label: `${tr('indicators_filter_active')} (8)` },
        { key: 'expiring_soon', label: `${tr('indicators_filter_expiring_soon')} (2)` },
        { key: 'expired', label: `${tr('indicators_filter_expired')} (1)` },
      ],
      items: [
        {
          title: ar ? 'غسالة سامسونج 9 كجم' : 'Samsung Washer 9kg',
          store: ar ? 'إكسترا' : 'eXtra',
          end: '2026/12/08',
          status: 'expiring_soon',
          badge: ar ? 'متبقي 7 أيام' : '7 days left',
        },
        {
          title: ar ? 'لابتوب ماك بوك إير M3' : 'MacBook Air M3 Laptop',
          store: ar ? 'مكتبة جرير' : 'Jarir Bookstore',
          end: '2028/11/24',
          status: 'active',
          badge: ar ? 'متبقي 724 يوم' : '724 days left',
        },
        {
          title: ar ? 'سماعات سوني لاسلكية' : 'Sony Wireless Headphones',
          store: ar ? 'الدكان' : 'Aldukan',
          end: '2026/09/05',
          status: 'expired',
          badge: ar ? 'منتهي' : 'Expired',
        },
      ],
    },
  }
}

const CARD = (c: { card: string; border: string }): CSSProperties => ({
  backgroundColor: c.card,
  borderRadius: 20,
  border: `1px solid ${c.border}`,
})

/** `indicators_view.dart` content. [period] is the selected period chip. */
export function IndicatorsScreen({ period = 'this_month' }: { period?: string }) {
  const { c, isDark, isRtl } = usePreview()
  const data = useIndicatorsData()
  const Back = isRtl ? ChevronRight : ChevronLeft
  const maxAmount = Math.max(...data.trend.months.map((m) => m.amount))

  return (
    <PhoneScreen background={c.background}>
      <Root>
        {/* Header bar */}
        <div className="flex items-center" style={{ padding: '12px 16px' }}>
          <div style={{ padding: 8, backgroundColor: c.card, borderRadius: 12, border: `1px solid ${c.border}` }}>
            <Back style={{ width: 20, height: 20, color: c.textPrimary, display: 'block' }} />
          </div>
          <div style={{ width: 12 }} />
          <div style={{ padding: 10, backgroundColor: rgba(APP.primary, 0.1), borderRadius: 14 }}>
            <BarChart2 style={{ width: 22, height: 22, color: APP.primary, display: 'block' }} />
          </div>
          <div style={{ width: 12 }} />
          <div className="flex min-w-0 flex-1 flex-col">
            <T s={18} w={700} c={c.textPrimary}>
              المؤشرات والعمليات
            </T>
            <T s={12} c={c.textSecondary}>
              ملخص المصروفات والضمانات
            </T>
          </div>
        </div>

        <div style={{ padding: '12px 16px 24px' }}>
          {/* 1. Period tabs */}
          <div className="flex" style={{ padding: 4, ...CARD(c), borderRadius: 16 }}>
            {data.dateFilters.map((f) => {
              const selected = f.key === period
              const color = selected ? '#FFFFFF' : APP.subtitleLight
              return (
                <div
                  key={f.key}
                  className="flex flex-1 items-center justify-center"
                  style={{ padding: '10px 0', backgroundColor: selected ? '#F96D11' : 'transparent', borderRadius: 12 }}
                >
                  {f.key === 'custom' && (
                    <>
                      <Calendar style={{ width: 14, height: 14, color }} />
                      <div style={{ width: 4 }} />
                    </>
                  )}
                  <T s={14} w={700} c={color}>
                    {f.label}
                  </T>
                </div>
              )
            })}
          </div>
          <div style={{ height: 16 }} />

          {/* 2. Metric cards */}
          <div className="grid grid-cols-2" style={{ gap: 12 }}>
            {data.metrics.map((m) => (
              <div
                key={m.title}
                className="flex flex-col justify-between"
                style={{ padding: 14, ...CARD(c), aspectRatio: '1.25' }}
              >
                <div className="flex items-center justify-between">
                  <T s={13} w={500} c={c.textSecondary} className="min-w-0 flex-1 truncate">
                    {m.title}
                  </T>
                  <div style={{ padding: 6, backgroundColor: rgba(m.iconBase, 0.1), borderRadius: 10 }}>
                    <m.Icon style={{ width: 16, height: 16, color: m.iconColor, display: 'block' }} />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col">
                  <T s={16} w={700} c={m.valueColor ?? c.textPrimary} className="truncate">
                    {m.value}
                  </T>
                  <T s={11} c={m.subtitleColor ?? c.textSecondary} className="truncate" style={{ marginTop: 2 }}>
                    {m.subtitle}
                  </T>
                </div>
              </div>
            ))}
          </div>
          <div style={{ height: 16 }} />

          {/* 3. Monthly spending chart */}
          <div style={{ padding: 16, ...CARD(c) }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp style={{ width: 18, height: 18, color: M.purple }} />
                <div style={{ width: 8 }} />
                <T s={15} w={700} c={c.textPrimary}>
                  {data.trend.title}
                </T>
              </div>
              <T s={12} c={c.textSecondary}>
                {data.trend.subtitle}
              </T>
            </div>
            <div style={{ height: 24 }} />
            <div className="flex items-end justify-around" style={{ height: 140 }}>
              {data.trend.months.map((m) => {
                const h = Math.min(90, Math.max(16, (m.amount / maxAmount) * 90))
                return (
                  <div key={m.name} className="flex flex-col items-center justify-end">
                    <T s={10} c={c.textSecondary}>
                      {m.amount.toLocaleString('en-US')}
                    </T>
                    <div style={{ height: 6 }} />
                    <div
                      style={{
                        width: 28,
                        height: h,
                        borderRadius: 8,
                        backgroundColor: m.current ? '#F96D11' : isDark ? M.purple400 : M.purple300,
                      }}
                    />
                    <div style={{ height: 8 }} />
                    <T s={12} w={700} c={m.current ? '#F96D11' : c.textSecondary}>
                      {m.name}
                    </T>
                  </div>
                )
              })}
            </div>
          </div>
          <div style={{ height: 16 }} />

          {/* 4. Expenses by category */}
          <div style={{ padding: 16, ...CARD(c) }}>
            <div className="flex items-center justify-between">
              <T s={15} w={700} c={c.textPrimary}>
                {data.categories.title}
              </T>
              <span style={{ padding: '4px 10px', backgroundColor: rgba(M.purple, 0.1), borderRadius: 12 }}>
                <T s={12} w={700} c={M.purple}>
                  {data.categories.countText}
                </T>
              </span>
            </div>
            <div style={{ height: 16 }} />
            <div className="flex flex-col" style={{ gap: 14 }}>
              {data.categories.items.map((cat) => (
                <div key={cat.name} className="flex items-center">
                  <div
                    className="flex shrink-0 items-center justify-center"
                    style={{ width: 34, height: 34, backgroundColor: rgba(cat.color, 0.15), borderRadius: 34 * 0.35 }}
                  >
                    <cat.Icon style={{ width: 17, height: 17, color: cat.color }} />
                  </div>
                  <div style={{ width: 10 }} />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center">
                      <T s={14} w={700} c={c.textPrimary} className="min-w-0 flex-1 truncate">
                        {cat.name}
                      </T>
                      <div style={{ width: 6 }} />
                      <T s={12} w={700} c={c.textPrimary}>
                        {`${cat.amount} ر.س (${cat.pct}%)`}
                      </T>
                      {cat.subs && (
                        <>
                          <div style={{ width: 4 }} />
                          <ChevronDown style={{ width: 18, height: 18, color: c.textSecondary }} />
                        </>
                      )}
                    </div>
                    <T s={11} c={c.textSecondary} style={{ marginTop: 2 }}>
                      {cat.count}
                    </T>
                    <div
                      className="overflow-hidden"
                      style={{ marginTop: 6, height: 6, borderRadius: 6, backgroundColor: isDark ? '#322353' : '#F3EFEA' }}
                    >
                      <div style={{ width: `${cat.pct}%`, height: '100%', backgroundColor: cat.color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: 16 }} />

          {/* 5. Warranties & operations */}
          <div style={{ padding: 16, ...CARD(c) }}>
            <div className="flex items-center">
              <ShieldCheck style={{ width: 18, height: 18, color: M.teal }} />
              <div style={{ width: 8 }} />
              <T s={15} w={700} c={c.textPrimary}>
                {data.warranties.title}
              </T>
            </div>
            <div style={{ height: 12 }} />
            <div className="flex" style={{ gap: 6 }}>
              {data.warranties.filters.map((f) => {
                const selected = f.key === 'all'
                return (
                  <div
                    key={f.key}
                    className="flex min-w-0 flex-1 items-center justify-center"
                    style={{
                      padding: '6px 6px',
                      borderRadius: 12,
                      backgroundColor: selected ? '#281C44' : isDark ? '#2B1D47' : '#F6F2EC',
                    }}
                  >
                    <FitText>
                      <T s={12} w={700} c={selected ? '#FFFFFF' : c.textSecondary}>
                        {f.label}
                      </T>
                    </FitText>
                  </div>
                )
              })}
            </div>
            <div style={{ height: 16 }} />
            <div className="flex flex-col" style={{ gap: 12 }}>
              {data.warranties.items.map((w) => {
                const [bg, text] =
                  w.status === 'expiring_soon'
                    ? [rgba(M.orange, 0.15), M.orange800]
                    : w.status === 'active'
                      ? [rgba(M.teal, 0.15), M.teal800]
                      : [rgba(M.red, 0.15), M.red800]
                return (
                  <div
                    key={w.title}
                    style={{
                      padding: 14,
                      backgroundColor: isDark ? '#20143A' : '#FFFDF9',
                      borderRadius: 16,
                      border: `1px solid ${isDark ? '#37275D' : '#E8DFC6'}`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <T s={14} w={700} c={c.textPrimary} className="min-w-0 flex-1 truncate">
                        {w.title}
                      </T>
                      <span style={{ padding: '4px 10px', backgroundColor: bg, borderRadius: 10 }}>
                        <T s={11} w={700} c={text}>
                          {w.badge}
                        </T>
                      </span>
                    </div>
                    <div style={{ height: 6 }} />
                    <div className="flex items-center justify-between">
                      <div className="flex min-w-0 flex-1 flex-col">
                        <T s={12} c={c.textSecondary}>
                          {w.store}
                        </T>
                        <T s={11} c={c.textSecondary}>
                          {`ينتهي: ${w.end}`}
                        </T>
                      </div>
                      <div
                        className="flex items-center"
                        style={{ padding: '6px 12px', backgroundColor: rgba(M.purple, 0.1), borderRadius: 10 }}
                      >
                        <FileText style={{ width: 13, height: 13, color: M.purple }} />
                        <div style={{ width: 4 }} />
                        <T s={12} w={700} c={M.purple}>
                          الفاتورة
                        </T>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Root>
    </PhoneScreen>
  )
}

export function IndicatorsPreview() {
  return <IndicatorsScreen />
}
