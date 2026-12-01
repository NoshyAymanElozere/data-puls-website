import { CalendarRange, Check, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { usePreview } from '../../context'
import { APP, M, Root, rgba, T, useTr1 } from './common'
import { IndicatorsScreen } from './indicators'

/** Sample state: range 01/11/2026 → 22/11/2026, picking the start date, November 2026 on screen. */
const YEAR = 2026
const MONTH = 10 // November (0-based)
const START = 1
const END = 22
const DAYS_IN_MONTH = 30

const AR_DAYS = ['سبت', 'أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع']
const EN_DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']

/** Week starts on Saturday, like `firstDayIndex`. */
function firstDayIndex() {
  const wd = new Date(YEAR, MONTH, 1).getDay() // 0 = Sunday
  return (wd + 1) % 7
}

/** `custom_date_range_picker_modal.dart`, shown with `showDialog` over the indicators screen. */
export function DateRangePickerPreview() {
  const { c, isDark, lang, tr } = usePreview()
  const tr1 = useTr1()
  const days = END - START + 1
  const monthName = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { month: 'long' }).format(new Date(YEAR, MONTH, 1))
  const offset = firstDayIndex()

  const dateCard = (title: string, date: string, active: boolean, dot: string) => (
    <div
      className="flex flex-1 flex-col"
      style={{
        padding: 12,
        borderRadius: 16,
        backgroundColor: active ? (isDark ? '#251845' : '#FFFFFF') : isDark ? APP.cardDark : 'rgba(255,255,255,0.7)',
        border: active ? '2px solid #F07522' : `1px solid ${c.border}`,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className="rounded-full" style={{ width: 6, height: 6, backgroundColor: dot }} />
          <div style={{ width: 6 }} />
          <T s={10} w={700} c={c.textSecondary}>
            {title}
          </T>
        </div>
        {active && (
          <span style={{ padding: '2px 6px', backgroundColor: '#F07522', borderRadius: 6 }}>
            <T s={9} w={700} c="#FFFFFF">
              {tr('date_picker_select')}
            </T>
          </span>
        )}
      </div>
      <div style={{ height: 8 }} />
      <T s={12} w={700} c={c.textPrimary} ltr style={{ textAlign: 'start' }}>
        {date}
      </T>
    </div>
  )

  const chip = (label: string) => (
    <div key={label} style={{ paddingLeft: 8 }}>
      <div style={{ padding: '6px 12px', backgroundColor: c.card, borderRadius: 12, border: `1px solid ${c.border}` }}>
        <T s={11} w={700} c={c.textPrimary} className="whitespace-nowrap">
          {label}
        </T>
      </div>
    </div>
  )

  const navButton = (right: boolean) => {
    const Icon = right ? ChevronRight : ChevronLeft
    return (
      <div className="flex items-center justify-center" style={{ width: 40, height: 40, backgroundColor: c.background, borderRadius: 12 }}>
        <Icon style={{ width: 20, height: 20, color: c.textPrimary }} />
      </div>
    )
  }

  const cells = []
  for (let i = 0; i < offset; i++) cells.push(<div key={`e${i}`} />)
  for (let d = 1; d <= DAYS_IN_MONTH; d++) {
    const edge = d === START || d === END
    const inRange = d > START && d < END
    const bg = edge ? '#F07522' : inRange ? rgba(APP.primary, 0.2) : 'transparent'
    const color = edge ? '#FFFFFF' : inRange ? (isDark ? M.amber300 : '#F07522') : c.textPrimary
    cells.push(
      <div key={d} className="flex items-center justify-center" style={{ aspectRatio: '1', backgroundColor: bg, borderRadius: 8 }}>
        <T s={12} w={700} c={color}>
          {d}
        </T>
      </div>,
    )
  }

  return (
    <div className="absolute inset-0">
      <IndicatorsScreen />
      <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.54)', padding: '24px 16px' }}>
        <Root
          style={{
            width: '100%',
            maxHeight: 844 * 0.85,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: c.background,
            borderRadius: 32,
            border: `2px solid ${c.border}`,
            overflow: 'hidden',
            boxShadow: '0 11px 15px rgba(0,0,0,0.2)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between" style={{ padding: '20px 20px 12px' }}>
            <div className="flex items-center">
              <div
                className="flex shrink-0 items-center justify-center"
                style={{ width: 36, height: 36, borderRadius: 12, background: `linear-gradient(to bottom left, ${APP.primary}, ${M.orangeAccent})` }}
              >
                <CalendarRange style={{ width: 20, height: 20, color: '#FFFFFF' }} />
              </div>
              <div style={{ width: 12 }} />
              <div className="flex flex-col">
                <div className="flex items-center">
                  <T s={14} w={700} c={c.textPrimary}>
                    {tr('date_picker_title')}
                  </T>
                  <div style={{ width: 8 }} />
                  <span style={{ padding: '2px 8px', backgroundColor: rgba(APP.primary, 0.1), borderRadius: 12 }}>
                    <T s={10} w={700} c={APP.primary}>
                      {tr1('date_picker_days', days)}
                    </T>
                  </span>
                </div>
                <T s={11} w={500} c={c.textSecondary}>
                  {tr('date_picker_subtitle')}
                </T>
              </div>
            </div>
            <div
              className="flex shrink-0 items-center justify-center rounded-full"
              style={{ width: 32, height: 32, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}
            >
              <X style={{ width: 16, height: 16, color: isDark ? '#FFFFFF' : APP.textLight }} />
            </div>
          </div>
          <div style={{ height: 1, backgroundColor: rgba(c.border, 0.7) }} />

          {/* Body */}
          <div className="min-h-0 flex-1 overflow-hidden" style={{ padding: '12px 20px' }}>
            <div className="flex" style={{ gap: 12 }}>
              {dateCard(tr('date_picker_from'), `0${START}/11/${YEAR}`, true, M.green)}
              {dateCard(tr('date_picker_to'), `${END}/11/${YEAR}`, false, '#F07522')}
            </div>
            <div style={{ height: 16 }} />
            <div className="flex items-center">
              <Sparkles style={{ width: 14, height: 14, color: '#F07522' }} />
              <div style={{ width: 4 }} />
              <T s={11} w={700} c={c.textSecondary}>
                {tr('date_picker_quick')}
              </T>
            </div>
            <div style={{ height: 8 }} />
            <div className="flex overflow-hidden">
              {chip(tr('date_picker_this_month'))}
              {chip(tr('date_picker_last_30'))}
              {chip(tr('date_picker_last_3_months'))}
            </div>
            <div style={{ height: 16 }} />
            <div style={{ padding: 16, backgroundColor: c.card, borderRadius: 24, border: `1px solid ${c.border}` }}>
              <div className="flex items-center justify-between">
                {navButton(true)}
                <T s={14} w={700} c={c.textPrimary}>
                  {`${monthName} ${YEAR}`}
                </T>
                {navButton(false)}
              </div>
              <div style={{ height: 16 }} />
              <div className="flex justify-between">
                {(lang === 'ar' ? AR_DAYS : EN_DAYS).map((d) => (
                  <div key={d} className="flex justify-center" style={{ width: 32 }}>
                    <T s={11} w={700} c={c.textSecondary}>
                      {d}
                    </T>
                  </div>
                ))}
              </div>
              <div style={{ height: 8 }} />
              <div className="grid grid-cols-7" style={{ gap: 8 }}>
                {cells}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center" style={{ padding: 16, backgroundColor: c.card, borderTop: `1px solid ${c.border}` }}>
            <div style={{ padding: '12px 20px', border: `1px solid ${c.border}`, borderRadius: 16 }}>
              <T s={12} w={700} c={c.textSecondary}>
                {tr('date_picker_cancel')}
              </T>
            </div>
            <div style={{ width: 12 }} />
            <div
              className="flex flex-1 items-center justify-center"
              style={{
                padding: '12px 0',
                borderRadius: 16,
                background: `linear-gradient(to right, #F07522, ${M.amber})`,
                boxShadow: `0 4px 8px ${rgba(M.orange, 0.3)}`,
              }}
            >
              <Check style={{ width: 16, height: 16, color: '#FFFFFF' }} />
              <div style={{ width: 8 }} />
              <T s={12} w={700} c="#FFFFFF">
                {tr1('date_picker_apply', days)}
              </T>
            </div>
          </div>
        </Root>
      </div>
    </div>
  )
}
