import type { ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Eye,
  EyeOff,
  FileText,
  Phone,
  ShieldAlert,
  ShieldCheck,
  User,
  UserPlus,
  type LucideIcon,
} from 'lucide-react'
import { usePreview } from '../../context'
import { MainTabScreen } from '../../mainLayout'
import { Fa, PhoneScreen } from '../../shared'
import { Divider, MC, SWATCH, rgba, trp, type Swatch } from './common'

/* ------------------------------------------------------------------ */
/* Sample data                                                         */
/* ------------------------------------------------------------------ */

interface Member {
  name: string
  phone: string
  relation: string
  isOwner: boolean
  perms: [boolean, boolean, boolean]
}

export const FAMILY = {
  ar: {
    owner: { name: 'أسامة الحربي', phone: '0532132113' },
    members: [
      { name: 'أسامة الحربي', phone: '0532132113', relation: '', isOwner: true, perms: [true, true, true] },
      { name: 'سارة الحربي', phone: '0551234567', relation: 'الزوجة', isOwner: false, perms: [true, true, false] },
      { name: 'خالد الحربي', phone: '0569876543', relation: 'الابن', isOwner: false, perms: [false, true, false] },
    ] as Member[],
    wife: 'الزوجة',
  },
  en: {
    owner: { name: 'Osama Alharbi', phone: '0532132113' },
    members: [
      { name: 'Osama Alharbi', phone: '0532132113', relation: '', isOwner: true, perms: [true, true, true] },
      { name: 'Sara Alharbi', phone: '0551234567', relation: 'Wife', isOwner: false, perms: [true, true, false] },
      { name: 'Khalid Alharbi', phone: '0569876543', relation: 'Son', isOwner: false, perms: [false, true, false] },
    ] as Member[],
    wife: 'Wife',
  },
}

const AMBER_BADGE = '#F59E0B'

/** "Main account" crown badge (owner). */
function MainAccountBadge() {
  const { isDark, tr } = usePreview()
  const fg = isDark ? '#FBBF24' : '#D97706'
  return (
    <span
      className="inline-flex shrink-0 items-center"
      style={{
        padding: '2.5px 8px',
        gap: 4,
        borderRadius: 12,
        backgroundColor: isDark ? rgba(AMBER_BADGE, 0.18) : '#FEF3C7',
        border: `1px solid ${rgba(AMBER_BADGE, isDark ? 0.5 : 0.4)}`,
      }}
    >
      <Crown style={{ width: 11, height: 11, color: fg }} />
      <span style={{ fontSize: 9.5, fontWeight: 700, color: fg }}>{tr('family_main_account')}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Family view (MainLayout tab)                                        */
/* ------------------------------------------------------------------ */

function PermissionBadge({ icon: Icon, label, color, granted }: { icon: LucideIcon; label: string; color: Swatch; granted: boolean }) {
  const { isDark } = usePreview()
  const bg = granted ? rgba(color.s500, isDark ? 0.22 : 0.12) : rgba(color.s500, isDark ? 0.07 : 0.05)
  const border = granted ? rgba(color.s500, isDark ? 0.45 : 0.35) : rgba(color.s500, isDark ? 0.22 : 0.18)
  const activeText = isDark ? color.s300 : color.s700
  const text = granted ? activeText : rgba(activeText, 0.5)
  return (
    <span className="inline-flex items-center" style={{ padding: '3px 7px', gap: 4, borderRadius: 8, backgroundColor: bg, border: `1px solid ${border}` }}>
      <Icon style={{ width: 11, height: 11, color: text }} />
      <span style={{ fontSize: granted ? 9 : 8.5, fontWeight: 700, color: text, textDecoration: granted ? undefined : 'line-through' }}>{label}</span>
    </span>
  )
}

function MemberCard({ member }: { member: Member }) {
  const { c, isDark, lang, tr } = usePreview()
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight
  return (
    <div
      style={{
        marginBottom: 10,
        padding: 16,
        backgroundColor: c.card,
        border: member.isOwner ? `1.5px solid ${rgba(AMBER_BADGE, isDark ? 0.45 : 0.4)}` : `1px solid ${c.border}`,
        borderRadius: 24,
      }}
    >
      <div className="flex items-center">
        <div style={member.isOwner ? { borderRadius: 18, border: `2px solid ${AMBER_BADGE}` } : undefined}>
          <div className="flex items-center justify-center" style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: rgba(MC.cyan, 0.15) }}>
            <User style={{ width: 20, height: 20, color: MC.cyan }} />
          </div>
        </div>
        <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
          <div className="flex items-center" style={{ gap: 6 }}>
            <span className="min-w-0 truncate" style={{ fontSize: 14, fontWeight: 800, color: c.textPrimary }}>{member.name}</span>
            {member.isOwner && <MainAccountBadge />}
            {member.relation && (
              <span
                className="shrink-0"
                style={{
                  padding: '2px 8px',
                  borderRadius: 12,
                  backgroundColor: rgba(MC.cyan500, 0.1),
                  border: `1px solid ${rgba(MC.cyan500, 0.2)}`,
                  fontSize: 12,
                  fontWeight: 700,
                  color: isDark ? MC.cyan400 : MC.cyan600,
                }}
              >
                {member.relation}
              </span>
            )}
          </div>
          <p dir="ltr" style={{ marginTop: 2, fontSize: 12, fontWeight: 700, color: c.textSecondary, textAlign: lang === 'ar' ? 'right' : 'left' }}>
            {member.phone}
          </p>
        </div>
        <div
          className="flex shrink-0 items-center"
          style={{ padding: '6px 10px', gap: 4, borderRadius: 12, backgroundColor: rgba('#F07522', isDark ? 0.2 : 0.1) }}
        >
          <BarChart3 style={{ width: 14, height: 14, color: '#F07522' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F07522' }}>{tr('family_reports')}</span>
          <Chevron style={{ width: 12, height: 12, color: '#F07522' }} />
        </div>
      </div>
      <Divider height={1} style={{ marginTop: 12 }} color={isDark ? rgba('#37275D', 0.6) : rgba('#E0D5C6', 0.4)} />
      <div className="flex flex-wrap items-center" style={{ marginTop: 10, gap: 6 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: c.textSecondary }}>{tr('family_permissions')}:</span>
        <PermissionBadge icon={Eye} label={tr('family_perm_view_all')} color={SWATCH.teal} granted={member.perms[0]} />
        <PermissionBadge icon={FileText} label={tr('family_perm_delete_own')} color={SWATCH.blue} granted={member.perms[1]} />
        <PermissionBadge icon={ShieldAlert} label={tr('family_perm_delete_others')} color={SWATCH.purple} granted={member.perms[2]} />
      </div>
    </div>
  )
}

/** `lib/views/family/family_view.dart` (subscribed, members loaded). */
export function FamilyPreview() {
  const { c, isDark, isRtl, lang, tr } = usePreview()
  const data = FAMILY[lang]
  const Arrow = isRtl ? ArrowRight : ArrowLeft
  return (
    <MainTabScreen active="family">
      <div style={{ padding: 16 }}>
        <div className="flex items-start">
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: rgba(MC.cyan, 0.1), border: `1px solid ${rgba(MC.cyan, 0.2)}` }}
          >
            <Fa name="user-group" size={22} color={MC.cyan} />
          </div>
          <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
            <p style={{ fontSize: 24, fontWeight: 900, color: c.textPrimary }}>{tr('family_title')}</p>
            <p style={{ marginTop: 4, fontSize: 14, fontWeight: 500, color: c.textSecondary }}>{tr('family_subtitle')}</p>
          </div>
        </div>

        {/* Hero banner */}
        <div
          style={{
            marginTop: 24,
            padding: 18,
            borderRadius: 24,
            border: `1px solid ${rgba(MC.cyan500, 0.3)}`,
            background: isDark
              ? 'linear-gradient(to left, #20143A, #150D28)'
              : `linear-gradient(to left, ${rgba(MC.cyan600, 0.15)}, ${rgba(MC.blue600, 0.1)})`,
          }}
        >
          <span
            className="inline-block"
            style={{
              padding: '2px 8px',
              borderRadius: 12,
              backgroundColor: rgba(MC.cyan500, 0.1),
              border: `1px solid ${rgba(MC.cyan500, 0.2)}`,
              fontSize: 12,
              fontWeight: 700,
              color: isDark ? MC.cyan400 : MC.cyan600,
            }}
          >
            {tr('family_shared_account')}
          </span>
          <p style={{ marginTop: 8, fontSize: 16, fontWeight: 700, color: c.textPrimary }}>{tr('family_shared_docs')}</p>
          <p style={{ marginTop: 4, fontSize: 13, fontWeight: 500, color: c.textSecondary }}>{tr('family_shared_docs_desc')}</p>
        </div>

        {/* Account owner */}
        <div className="flex items-center" style={{ marginTop: 16, padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24 }}>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ width: 48, height: 48, borderRadius: 16, border: `2px solid ${rgba('#93C5FD', 0.4)}`, backgroundColor: '#DBEAFE' }}
          >
            <User style={{ width: 24, height: 24, color: '#1D4ED8' }} />
          </div>
          <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
            <div className="flex items-center" style={{ gap: 6 }}>
              <span className="min-w-0 truncate" style={{ fontSize: 14, fontWeight: 900, color: c.textPrimary }}>{data.owner.name}</span>
              <MainAccountBadge />
            </div>
            <p dir="ltr" style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: c.textSecondary, textAlign: isRtl ? 'right' : 'left' }}>
              {data.owner.phone}
            </p>
          </div>
        </div>

        {/* Members header */}
        <div className="flex items-center justify-between" style={{ marginTop: 24, gap: 6 }}>
          <span className="truncate" style={{ fontSize: 13, fontWeight: 800, color: c.textPrimary }}>
            {trp(tr, 'family_added_members', data.members.length)}
          </span>
          <span className="truncate" style={{ fontSize: 11, fontWeight: 500, color: c.textSecondary, textAlign: 'end' }}>
            {tr('family_click_analytics')}
          </span>
        </div>

        {/* Swipe hint */}
        <div
          className="flex items-center"
          style={{
            marginTop: 12,
            padding: '8px 12px',
            gap: 8,
            borderRadius: 16,
            backgroundColor: rgba(MC.amber500, 0.1),
            border: `1px solid ${rgba(MC.amber500, 0.2)}`,
          }}
        >
          <Arrow style={{ width: 14, height: 14, color: MC.amber600, flexShrink: 0 }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: MC.amber700 }}>{tr('family_swipe_delete')}</span>
        </div>

        <div style={{ marginTop: 16 }}>
          {data.members.map((m) => (
            <MemberCard key={m.name} member={m} />
          ))}
        </div>

        {/* Add member */}
        <div
          className="flex items-center justify-center"
          style={{
            marginTop: 24,
            height: 50,
            gap: 8,
            borderRadius: 16,
            backgroundColor: MC.cyan600,
            boxShadow: '0 2px 4px rgba(0,0,0,0.2), 0 4px 8px rgba(0,0,0,0.1)',
          }}
        >
          <UserPlus style={{ width: 16, height: 16, color: '#FFFFFF' }} />
          <span style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF' }}>{tr('family_add_new_member')}</span>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </MainTabScreen>
  )
}

/* ------------------------------------------------------------------ */
/* Add family member                                                   */
/* ------------------------------------------------------------------ */

function FormLabel({ text, required = true }: { text: string; required?: boolean }) {
  const { c } = usePreview()
  return (
    <p style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary, marginBottom: 6 }}>
      {text}
      {required && <span style={{ color: MC.red500 }}> *</span>}
    </p>
  )
}

function FormField({ hint, icon, ltrHint }: { hint: string; icon: ReactNode; ltrHint?: boolean }) {
  const { c, isDark } = usePreview()
  return (
    <div
      className="flex items-center"
      style={{ height: 48, paddingInlineStart: 14, backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: 16 }}
    >
      <span className="min-w-0 flex-1 truncate" style={{ fontSize: 12, fontWeight: 500, color: isDark ? '#736A86' : '#D2D2D3' }}>
        {ltrHint ? <bdi dir="ltr">{hint}</bdi> : hint}
      </span>
      <span className="flex shrink-0 items-center justify-center" style={{ width: 48, height: 48 }}>
        {icon}
      </span>
    </div>
  )
}

function PermissionToggle({
  title,
  desc,
  icon: Icon,
  color,
  value,
  activeLabel,
}: {
  title: string
  desc: string
  icon: LucideIcon
  color: Swatch
  value: boolean
  activeLabel: string
}) {
  const { c, isDark } = usePreview()
  return (
    <div
      className="flex items-center"
      style={{
        padding: 12,
        borderRadius: 16,
        backgroundColor: value ? rgba(color.s500, isDark ? 0.15 : 0.1) : c.background,
        border: `1px solid ${value ? rgba(color.s500, 0.4) : c.border}`,
      }}
    >
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ width: 32, height: 32, borderRadius: 12, backgroundColor: value ? color.s500 : isDark ? '#20143A' : MC.grey200 }}
      >
        <Icon style={{ width: 16, height: 16, color: value ? '#FFFFFF' : isDark ? MC.grey400 : MC.grey500 }} />
      </div>
      <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
        <div className="flex items-center" style={{ gap: 6 }}>
          <span className="min-w-0" style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{title}</span>
          {value && (
            <span className="shrink-0" style={{ padding: '2px 6px', borderRadius: 6, backgroundColor: rgba(color.s500, 0.2), fontSize: 8, fontWeight: 700, color: isDark ? color.s300 : color.s700 }}>
              {activeLabel}
            </span>
          )}
        </div>
        <p className="truncate" style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{desc}</p>
      </div>
      {/* custom switch: knob on the physical left when on */}
      <div
        className="flex shrink-0 items-center"
        dir="ltr"
        style={{
          marginInlineStart: 8,
          width: 40,
          height: 22,
          padding: 2,
          borderRadius: 20,
          backgroundColor: value ? color.s500 : isDark ? MC.grey700 : MC.grey300,
          justifyContent: value ? 'flex-start' : 'flex-end',
        }}
      >
        <div className="rounded-full" style={{ width: 18, height: 18, backgroundColor: '#FFFFFF' }} />
      </div>
    </div>
  )
}

/** `lib/views/family/add_family_member_view.dart` (add mode). */
export function AddFamilyMemberPreview() {
  const { c, isDark, isRtl, lang, tr } = usePreview()
  const BackArrow = isRtl ? ArrowRight : ArrowLeft
  const divider = isDark ? '#37275D' : rgba('#E0D5C6', 0.6)
  const muted = c.textSecondary
  return (
    <PhoneScreen>
      {/* AppBar */}
      <div className="flex items-center" style={{ height: 70 }}>
        <div className="flex shrink-0 items-center justify-center" style={{ width: 40 }}>
          <BackArrow style={{ width: 24, height: 24, color: c.textPrimary }} />
        </div>
        <div className="flex shrink-0 items-center justify-center rounded-full" style={{ width: 40, height: 40, backgroundColor: rgba(MC.cyan, 0.1) }}>
          <UserPlus style={{ width: 20, height: 20, color: MC.cyan }} />
        </div>
        <div className="min-w-0 flex-1" style={{ marginInlineStart: 10, paddingInlineEnd: 16 }}>
          <p style={{ fontSize: 16, fontWeight: 700, color: c.textPrimary }}>{tr('family_add_screen_title')}</p>
          <p style={{ marginTop: 2, fontSize: 11, fontWeight: 500, color: c.textSecondary }}>{tr('family_add_screen_subtitle')}</p>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        <div style={{ height: 8 }} />
        <div style={{ padding: 20, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 24 }}>
          <div className="flex items-center">
            <div className="flex shrink-0 items-center justify-center" style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: rgba(MC.cyan500, 0.1) }}>
              <UserPlus style={{ width: 20, height: 20, color: isDark ? MC.cyan400 : MC.cyan600 }} />
            </div>
            <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('family_add_member_data')}</p>
              <p style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{tr('family_add_member_data_desc')}</p>
            </div>
          </div>
          <Divider height={48} color={divider} />

          {/* Avatar picker */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="flex items-center justify-center rounded-full" style={{ width: 80, height: 80, backgroundColor: rgba(MC.cyan, 0.12) }}>
                <User style={{ width: 32, height: 32, color: MC.cyan600 }} />
              </div>
              <div
                className="absolute flex items-center justify-center rounded-full"
                style={{ bottom: -2, insetInlineEnd: -2, padding: 6, backgroundColor: '#F07522' }}
              >
                <Camera style={{ width: 14, height: 14, color: '#FFFFFF' }} />
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <FormLabel text={tr('family_full_name')} />
            <FormField hint={tr('family_full_name_hint')} icon={<User style={{ width: 18, height: 18, color: muted }} />} />
          </div>
          <div style={{ marginTop: 16 }}>
            <FormLabel text={tr('family_phone')} />
            <FormField hint={tr('family_phone_hint')} ltrHint icon={<Phone style={{ width: 18, height: 18, color: muted }} />} />
          </div>
          <div style={{ marginTop: 16 }}>
            <FormLabel text={tr('auth_password')} />
            <FormField hint={tr('auth_password_hint')} icon={<EyeOff style={{ width: 20, height: 20, color: muted }} />} />
          </div>
          <div style={{ marginTop: 16 }}>
            <FormLabel text={tr('family_relation')} />
            <div
              className="flex items-center"
              style={{ height: 48, padding: '0 12px', backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: 16 }}
            >
              <span className="flex-1" style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{FAMILY[lang].wife}</span>
              <ChevronDown style={{ width: 20, height: 20, color: c.textSecondary }} />
            </div>
          </div>

          <Divider height={16} style={{ marginTop: 16 }} color={divider} />
          <div className="flex items-center" style={{ marginTop: 16 }}>
            <div className="flex shrink-0 items-center justify-center" style={{ width: 28, height: 28, borderRadius: 12, backgroundColor: rgba(MC.purple500, 0.1) }}>
              <ShieldCheck style={{ width: 16, height: 16, color: isDark ? MC.purple400 : MC.purple600 }} />
            </div>
            <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('family_permissions')}</p>
              <p style={{ marginTop: 2, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{tr('family_permissions_desc')}</p>
            </div>
          </div>
          <div className="flex flex-col" style={{ marginTop: 16, gap: 10 }}>
            <PermissionToggle title={tr('family_perm_view_all')} desc={tr('family_perm_view_all_desc')} icon={Eye} color={SWATCH.teal} value activeLabel={tr('family_perm_active')} />
            <PermissionToggle title={tr('family_perm_delete_own')} desc={tr('family_perm_delete_own_desc')} icon={FileText} color={SWATCH.blue} value activeLabel={tr('family_perm_active')} />
            <PermissionToggle
              title={tr('family_perm_delete_others')}
              desc={tr('family_perm_delete_others_desc')}
              icon={ShieldAlert}
              color={SWATCH.purple}
              value={false}
              activeLabel={tr('family_perm_super')}
            />
          </div>

          <div className="flex" style={{ marginTop: 24, gap: 8 }}>
            <div
              className="flex min-w-0 items-center justify-center"
              style={{ flex: 2, padding: '14px 0', gap: 6, borderRadius: 16, backgroundColor: MC.cyan600, boxShadow: '0 2px 4px rgba(0,0,0,0.2), 0 4px 8px rgba(0,0,0,0.1)' }}
            >
              <UserPlus style={{ width: 16, height: 16, color: '#FFFFFF', flexShrink: 0 }} />
              <span className="truncate" style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{tr('family_add_confirm')}</span>
            </div>
            <div
              className="flex min-w-0 items-center justify-center"
              style={{ flex: 1, padding: '14px 0', borderRadius: 16, backgroundColor: c.background, border: `1px solid ${c.border}` }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('family_cancel_btn')}</span>
            </div>
          </div>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </PhoneScreen>
  )
}
