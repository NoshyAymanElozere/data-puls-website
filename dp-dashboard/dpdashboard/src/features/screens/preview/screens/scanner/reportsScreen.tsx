import { BarChart3, Calendar, FileText, PieChart, ShieldCheck, TrendingUp, User, Users } from 'lucide-react'
import { usePreview } from '../../context'
import { BackChevron, PhoneScreen } from '../../shared'
import { HC, MC, PlaceholderAvatar, fmt, rgba, trp } from './common'

const REPORT = {
  ar: {
    members: [
      { name: 'أسامة', me: true },
      { name: 'سارة الحربي', me: false },
      { name: 'خالد الحربي', me: false },
    ],
    selected: 1,
    relation: 'الزوجة',
    categories: [
      { name: 'إلكترونيات', amount: 1299, pct: 53.0 },
      { name: 'بقالة', amount: 612, pct: 25.0 },
      { name: 'مطاعم وأغذية', amount: 539, pct: 22.0 },
    ],
    invoices: [
      { store: 'إكسترا', date: '2026/11/24', category: 'إلكترونيات', amount: 1299 },
      { store: 'بنده', date: '2026/11/18', category: 'بقالة', amount: 612 },
      { store: 'البيك', date: '2026/11/09', category: 'مطاعم وأغذية', amount: 539 },
    ],
  },
  en: {
    members: [
      { name: 'Osama', me: true },
      { name: 'Sara Alharbi', me: false },
      { name: 'Khalid Alharbi', me: false },
    ],
    selected: 1,
    relation: 'Wife',
    categories: [
      { name: 'Electronics', amount: 1299, pct: 53.0 },
      { name: 'Groceries', amount: 612, pct: 25.0 },
      { name: 'Restaurants & Food', amount: 539, pct: 22.0 },
    ],
    invoices: [
      { store: 'eXtra', date: '2026/11/24', category: 'Electronics', amount: 1299 },
      { store: 'Panda', date: '2026/11/18', category: 'Groceries', amount: 612 },
      { store: 'Albaik', date: '2026/11/09', category: 'Restaurants & Food', amount: 539 },
    ],
  },
}

/** `lib/views/analytics/analytics_view.dart`, opened from a member's "Reports" button (member selected). */
export function FamilyReportsPreview() {
  const { c, isDark, lang, tr } = usePreview()
  const data = REPORT[lang]
  const member = data.members[data.selected]
  const firstName = member.name.split(' ')[0]
  const total = data.categories.reduce((s, x) => s + x.amount, 0)

  const card = {
    padding: 20,
    backgroundColor: c.card,
    border: `1px solid ${c.border}`,
    borderRadius: 24,
    boxShadow: '0 0 10px rgba(0,0,0,0.02)',
  }

  const chips = [{ name: tr('analytics_all_family'), all: true, selected: false }].concat(
    data.members.map((m, i) => ({ name: m.me ? `${m.name}${tr('me_suffix')}` : m.name, all: false, selected: i === data.selected })),
  )
  const filters = [
    { key: 'this_month', label: tr('analytics_this_month') },
    { key: 'this_year', label: tr('analytics_this_year') },
    { key: 'custom', label: tr('analytics_custom') },
  ]

  return (
    <PhoneScreen>
      <div style={{ padding: '24px 0' }}>
        {/* Header */}
        <div className="flex items-center" style={{ padding: '0 24px' }}>
          <div className="flex shrink-0 items-center justify-center" style={{ padding: 12, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 16 }}>
            <BackChevron color={c.textPrimary} />
          </div>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ marginInlineStart: 12, width: 48, height: 48, borderRadius: 16, backgroundColor: rgba(MC.purple, 0.1), border: `1px solid ${rgba(MC.purple, 0.2)}` }}
          >
            <BarChart3 style={{ width: 24, height: 24, color: MC.purple500 }} />
          </div>
          <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
            <p style={{ fontSize: 16, fontWeight: 900, color: c.textPrimary }}>{tr('analytics_title')}</p>
            <p style={{ marginTop: 4, fontSize: 14, fontWeight: 500, color: c.textSecondary }}>{tr('analytics_subtitle')}</p>
          </div>
        </div>

        {/* Family filter bar */}
        <p style={{ marginTop: 24, padding: '0 24px', fontSize: 12, fontWeight: 700, color: c.textSecondary }}>{tr('analytics_filter_by')}</p>
        <div className="flex overflow-hidden" style={{ marginTop: 8, height: 48, padding: '0 24px', gap: 8 }}>
          {chips.map((chip) => {
            const Icon = chip.all ? Users : User
            return (
              <div
                key={chip.name}
                className="flex shrink-0 items-center"
                style={{
                  padding: '8px 12px',
                  gap: 8,
                  borderRadius: 16,
                  background: chip.selected ? 'linear-gradient(to right, #7E22CE, #4F46E5)' : c.card,
                  border: `1px solid ${chip.selected ? MC.purple400 : c.border}`,
                }}
              >
                <span
                  className="flex items-center justify-center rounded-full"
                  style={{ width: 28, height: 28, backgroundColor: chip.selected ? 'rgba(255,255,255,0.24)' : rgba(MC.purple, 0.1) }}
                >
                  <Icon style={{ width: 14, height: 14, color: chip.selected ? '#FFFFFF' : MC.purple }} fill={chip.selected ? '#FFFFFF' : MC.purple} />
                </span>
                <span className="whitespace-nowrap" style={{ fontSize: 12, fontWeight: 700, color: chip.selected ? '#FFFFFF' : c.textPrimary }}>
                  {chip.name}
                </span>
              </div>
            )
          })}
        </div>

        {/* Selected member hero (hardcoded dark colors) */}
        <div style={{ marginTop: 16, padding: '0 24px' }}>
          <div
            className="flex items-center justify-between"
            style={{
              padding: 16,
              borderRadius: 24,
              border: `1px solid ${HC.borderDark}`,
              background: `linear-gradient(to right, ${HC.cardDark}, ${HC.bgDark}, ${HC.cardDark})`,
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            }}
          >
            <div className="flex min-w-0 items-center">
              <div style={{ border: `2px solid ${HC.gold}`, borderRadius: 16, overflow: 'hidden', boxShadow: '0 0 4px rgba(0,0,0,0.1)', flexShrink: 0 }}>
                <PlaceholderAvatar size={44} radius={0} />
              </div>
              <div className="min-w-0" style={{ marginInlineStart: 12 }}>
                <div className="flex items-center" style={{ gap: 8 }}>
                  <span className="whitespace-nowrap" style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{member.name}</span>
                  <span
                    className="whitespace-nowrap"
                    style={{ padding: '2px 8px', borderRadius: 10, backgroundColor: rgba(HC.gold, 0.2), border: `1px solid ${rgba(HC.gold, 0.4)}`, fontSize: 9, fontWeight: 700, color: HC.subtitleDark }}
                  >
                    {data.relation}
                  </span>
                </div>
                <p className="whitespace-nowrap" style={{ marginTop: 4, fontSize: 12 }}>
                  <span style={{ fontWeight: 500, color: HC.subtitleDark }}>{tr('analytics_total_invoices')}</span>
                  <span style={{ fontWeight: 700, color: HC.gold }}>{trp(tr, 'analytics_invoices_count', data.invoices.length)}</span>
                </p>
              </div>
            </div>
            <span
              className="shrink-0"
              style={{ padding: '6px 12px', borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}
            >
              {tr('analytics_reset')}
            </span>
          </div>
        </div>

        {/* Period pills */}
        <div style={{ marginTop: 24, padding: '0 24px' }}>
          <div className="flex" style={{ padding: 6, gap: 8, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 16 }}>
            {filters.map((f) => {
              const selected = f.key === 'this_month'
              return (
                <div
                  key={f.key}
                  className="flex flex-1 items-center justify-center"
                  style={{
                    padding: '8px 0',
                    gap: 6,
                    borderRadius: 12,
                    backgroundColor: selected ? HC.orange : 'transparent',
                    boxShadow: selected ? `0 0 4px ${rgba(HC.orange, 0.2)}` : undefined,
                  }}
                >
                  {f.key === 'custom' && <Calendar style={{ width: 14, height: 14, color: selected ? '#FFFFFF' : c.textSecondary }} />}
                  <span style={{ fontSize: 14, fontWeight: 700, color: selected ? '#FFFFFF' : c.textSecondary }}>{f.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary cards */}
        <div className="flex" style={{ marginTop: 24, padding: '0 24px', gap: 12 }}>
          <div className="min-w-0 flex-1" style={card}>
            <p style={{ fontSize: 14, fontWeight: 700, color: c.textSecondary }}>{`مشتريات ${firstName}`}</p>
            <div className="flex items-end" style={{ marginTop: 4, gap: 4 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: isDark ? HC.bgLight : HC.textLight, lineHeight: 1.2 }}>{fmt(total)}</span>
              <span style={{ paddingBottom: 2, fontSize: 12, fontWeight: 700, color: HC.gold }}>{tr('scan_currency')}</span>
            </div>
            <div className="flex items-center" style={{ marginTop: 4, gap: 4 }}>
              <TrendingUp style={{ width: 12, height: 12, color: isDark ? MC.green400 : MC.green600, flexShrink: 0 }} />
              <span className="truncate" style={{ fontSize: 12, fontWeight: 700, color: isDark ? MC.green400 : MC.green600 }}>
                {tr('analytics_monthly_coverage')}
              </span>
            </div>
          </div>
          <div className="min-w-0 flex-1" style={card}>
            <p style={{ fontSize: 14, fontWeight: 700, color: c.textSecondary }}>{`أصول ${firstName}`}</p>
            <div className="flex items-end" style={{ marginTop: 4, gap: 4 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: isDark ? HC.bgLight : HC.textLight, lineHeight: 1.2 }}>{fmt(1299)}</span>
              <span style={{ paddingBottom: 2, fontSize: 12, fontWeight: 700, color: HC.orange }}>SAR</span>
            </div>
            <p style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: isDark ? MC.purple300 : MC.purple600 }}>
              {trp(tr, 'analytics_digital_assets_count', 1)}
            </p>
          </div>
        </div>

        {/* Expense distribution */}
        <div style={{ marginTop: 16, padding: '0 24px' }}>
          <div style={card}>
            <div className="flex items-center justify-between">
              <div className="flex items-center" style={{ gap: 6 }}>
                <PieChart style={{ width: 20, height: 20, color: HC.orange }} />
                <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('analytics_expense_distribution')}</span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: isDark ? MC.purple300 : HC.subtitleLight }}>100%</span>
            </div>
            <div style={{ marginTop: 16 }}>
              {data.categories.map((cat) => (
                <div key={cat.name} style={{ marginBottom: 12 }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 12, fontWeight: 700, color: c.textPrimary }}>{cat.name}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary }}>
                      {`${fmt(cat.amount)} SAR (${cat.pct.toFixed(1)}%)`}
                    </span>
                  </div>
                  <div
                    className="flex"
                    style={{
                      marginTop: 4,
                      height: 8,
                      borderRadius: 8,
                      backgroundColor: c.background,
                      border: `1px solid ${isDark ? '#37275D' : rgba('#E0D5C6', 0.4)}`,
                    }}
                  >
                    <div style={{ flex: Math.round(cat.pct), borderRadius: 8, background: 'linear-gradient(to right, #8B5CF6, #F07522)' }} />
                    <div style={{ flex: 100 - Math.round(cat.pct) }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Warranties */}
        <div style={{ marginTop: 16, padding: '0 24px' }}>
          <div style={card}>
            <div className="flex items-center" style={{ gap: 6 }}>
              <ShieldCheck style={{ width: 20, height: 20, color: MC.green500 }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('analytics_warranties_status')}</span>
            </div>
            <div className="flex" style={{ marginTop: 12, gap: 8 }}>
              {[
                { count: 3, label: tr('analytics_valid'), color: MC.green500 },
                { count: 1, label: tr('analytics_expiring_soon'), color: MC.amber600 },
                { count: 0, label: tr('analytics_expired'), color: MC.red500 },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex min-w-0 flex-1 flex-col items-center"
                  style={{ padding: 12, borderRadius: 16, backgroundColor: rgba(s.color, 0.1), border: `1px solid ${rgba(s.color, 0.2)}` }}
                >
                  <span style={{ fontSize: 20, fontWeight: 900, color: isDark ? rgba(s.color, 0.9) : s.color }}>{s.count}</span>
                  <span className="text-center" style={{ marginTop: 2, fontSize: 12, fontWeight: 700, color: c.textSecondary }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Member invoices */}
        <div style={{ marginTop: 16, padding: '0 24px' }}>
          <div style={card}>
            <div className="flex items-center" style={{ gap: 6 }}>
              <FileText style={{ width: 20, height: 20, color: isDark ? MC.cyan400 : MC.cyan600, flexShrink: 0 }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>
                {trp(tr, 'analytics_invoices_of', firstName, data.invoices.length)}
              </span>
            </div>
            <div style={{ marginTop: 12 }}>
              {data.invoices.map((inv) => (
                <div
                  key={inv.store}
                  className="flex items-center"
                  style={{
                    marginBottom: 8,
                    padding: 16,
                    borderRadius: 16,
                    backgroundColor: c.background,
                    border: `1px solid ${isDark ? '#37275D' : rgba('#E0D5C6', 0.6)}`,
                  }}
                >
                  <div className="flex shrink-0 items-center justify-center" style={{ width: 36, height: 36, borderRadius: 12, border: `1px solid ${c.border}` }}>
                    <FileText style={{ width: 18, height: 18, color: MC.cyan }} />
                  </div>
                  <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
                    <p className="truncate" style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{inv.store}</p>
                    <p className="truncate" style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>
                      {`${inv.date} • ${inv.category}`}
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap" style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{`${fmt(inv.amount)} SAR`}</span>
                  <span className="shrink-0" style={{ marginInlineStart: 4, display: 'flex' }}>
                    <BackChevron size={20} color={c.textSecondary} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ height: 32 }} />
      </div>
    </PhoneScreen>
  )
}
