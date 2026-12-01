import type { ReactNode } from 'react'
import { alpha, usePreview, type PreviewColors } from './context'
import { Fa, HOME_INDICATOR_HEIGHT, PhoneScreen } from './shared'

/** Bottom bar height inside the SafeArea (`70.h`) plus the home indicator. */
export const BOTTOM_NAV_HEIGHT = 70 + HOME_INDICATOR_HEIGHT

export type MainTab = 'categories' | 'invoices' | 'home' | 'family' | 'account'

/** `BottomNavIcons.defaults` (Font Awesome solid). */
const NAV_ICONS: Record<MainTab, string> = {
  categories: 'table-cells-large',
  invoices: 'receipt',
  home: 'house',
  family: 'user-group',
  account: 'user',
}

const NAV_LABELS: Record<Exclude<MainTab, 'home'>, string> = {
  categories: 'nav_categories',
  invoices: 'nav_invoices',
  family: 'nav_family',
  account: 'nav_account',
}

/**
 * `MainLayout`'s bottom bar + the docked home button. Uses the `bottom_navigation` colors: the edited
 * screen's own colors when previewing that screen, else the global colors.
 */
export function BottomNav({ active }: { active: MainTab }) {
  const { c, global, nav, screenKey, tr } = usePreview()
  const colors: PreviewColors = nav ?? (screenKey === 'bottom_navigation' ? c : global)
  const background = colors.navBackground || colors.card

  // Home button gradient [start, end] (end missing → solid start). When both are left to the global
  // button / primary colors, the app keeps its purple gradient (`_homeButtonFill`).
  let start = colors.homeIconStart
  const end = colors.homeIconEnd || start
  if (start && start === global.button && (end === global.primary || end === start)) start = ''
  const fill = start
    ? `linear-gradient(135deg, ${start}, ${end})`
    : // No admin color: the home indicators card gradient (right → left).
      'linear-gradient(270deg, #291B4E, #42327F)'
  const glow = start ? end : '#42327F'

  const item = (tab: Exclude<MainTab, 'home'>) => {
    const selected = active === tab
    const color = selected ? colors.primary : colors.icon
    return (
      <div key={tab} className="flex min-w-0 flex-1 flex-col items-center justify-center">
        <Fa name={NAV_ICONS[tab]} size={22} color={color} />
        <span
          className="max-w-full truncate"
          style={{
            marginTop: 4,
            fontSize: 12,
            fontWeight: selected ? 900 : 600,
            color: selected ? colors.primary : colors.textSecondary,
          }}
        >
          {tr(NAV_LABELS[tab])}
        </span>
      </div>
    )
  }

  return (
    <div className="absolute inset-x-0 bottom-0 z-10">
      {/* docked home button */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full"
        style={{
          top: -32,
          width: 64,
          height: 64,
          background: fill,
          boxShadow: `0 4px 16px 4px ${alpha(glow, 0.4)}`,
        }}
      >
        <Fa name={NAV_ICONS.home} size={26} color={colors.buttonText} />
      </div>
      <div
        style={{
          backgroundColor: background,
          borderTop: `0.5px solid ${colors.border}`,
          boxShadow: '0 -4px 10px rgba(0,0,0,0.05)',
          paddingBottom: HOME_INDICATOR_HEIGHT,
        }}
      >
        <div className="flex items-center" style={{ height: 70 }}>
          {item('categories')}
          {item('invoices')}
          <div style={{ width: 80 }} className="shrink-0" />
          {item('family')}
          {item('account')}
        </div>
      </div>
    </div>
  )
}

/** A tab of `MainLayout`: the page on the layout background with the bottom bar fixed under it. */
export function MainTabScreen({
  active,
  background,
  children,
  overlay,
}: {
  active: MainTab
  background?: string
  children: ReactNode
  overlay?: ReactNode
}) {
  return (
    <PhoneScreen
      background={background}
      bottomInset={BOTTOM_NAV_HEIGHT + 16}
      overlay={
        <>
          <BottomNav active={active} />
          {overlay}
        </>
      }
    >
      {children}
    </PhoneScreen>
  )
}
