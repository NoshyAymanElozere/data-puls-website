import type { ComponentType, CSSProperties } from 'react'
import { Bell, ChevronDown, ChevronLeft, ChevronRight, Clock, Crown, ShieldAlert, Sparkles, Users } from 'lucide-react'
import { usePreview } from '../../context'
import { PhoneScreen } from '../../shared'
import { M, Root, rgba, T } from './common'

type Kind = 'warranty' | 'ocr' | 'family' | 'subscription' | 'system'

const CONFIG: Record<Kind, { Icon: ComponentType<{ style?: CSSProperties }>; color: string; base: string }> = {
  warranty: { Icon: ShieldAlert, color: M.red600, base: M.red },
  ocr: { Icon: Sparkles, color: M.purple600, base: M.purple },
  family: { Icon: Users, color: M.cyan600, base: M.cyan },
  subscription: { Icon: Crown, color: M.amber600, base: M.amber },
  system: { Icon: Bell, color: M.blue600, base: M.blue },
}

interface SampleNotif {
  kind: Kind
  title: string
  body: string
  time: string
  read: boolean
  /** Body longer than two lines → "show more". */
  long?: boolean
}

function sampleNotifications(ar: boolean): SampleNotif[] {
  return ar
    ? [
        {
          kind: 'warranty',
          title: 'قرب انتهاء فترة الضمان 🛡️',
          body: 'ينتهي ضمان المنتج غسالة سامسونج خلال 7 أيام بتاريخ 2026/12/08. تفقد تفاصيل الفاتورة في حال حاجتك لاستخدام الضمان قبل انتهائه.',
          time: 'منذ ساعتين',
          read: false,
          long: true,
        },
        {
          kind: 'ocr',
          title: 'اكتمل تحليل الفاتورة بنجاح ✨',
          body: 'تم استخراج بيانات الفاتورة رقم #10482 والمنتجات والضمانات تلقائياً عبر الذكاء الاصطناعي.',
          time: 'منذ يوم',
          read: false,
        },
        {
          kind: 'family',
          title: 'نشاط أفراد العائلة',
          body: 'أضافت سارة فاتورة جديدة من إكسترا بقيمة 2,150 ر.س.',
          time: 'منذ يومين',
          read: true,
        },
        {
          kind: 'subscription',
          title: 'تم تفعيل الاشتراك',
          body: 'تم تأكيد اشتراكك في الباقة العائلية المميزة. استمتع بجميع المزايا بلا حدود.',
          time: 'منذ 4 أيام',
          read: true,
        },
        {
          kind: 'system',
          title: 'مرحباً بك في تطبيق حِرز',
          body: 'احفظ جميع ضماناتك وفواتيرك ومصروفات عائلتك منظمة في مكان واحد، وسنذكرك قبل انتهاء أي ضمان أو مهلة استرجاع.',
          time: 'منذ أسبوع',
          read: true,
          long: true,
        },
      ]
    : [
        {
          kind: 'warranty',
          title: 'Warranty ending soon 🛡️',
          body: 'The warranty of Samsung Washer ends in 7 days on 2026/12/08. Check the invoice details if you need to use the warranty before it ends.',
          time: '2 hours ago',
          read: false,
          long: true,
        },
        {
          kind: 'ocr',
          title: 'Invoice analyzed successfully ✨',
          body: 'Invoice #10482, its products and warranties were extracted automatically by AI.',
          time: 'A day ago',
          read: false,
        },
        {
          kind: 'family',
          title: 'Family Member Activity',
          body: 'Sara added a new invoice from eXtra worth 2,150 SAR.',
          time: 'Two days ago',
          read: true,
        },
        {
          kind: 'subscription',
          title: 'Subscription Activated',
          body: 'Your premium family plan has been confirmed. Enjoy unlimited features.',
          time: '4 days ago',
          read: true,
        },
        {
          kind: 'system',
          title: 'Welcome to Hirz',
          body: 'Keep all your warranties, receipts, and family expenses neatly organized in one place, and we will remind you before any warranty or return period ends.',
          time: 'A week ago',
          read: true,
          long: true,
        },
      ]
}

/** `notifications_header.dart`. */
function NotificationsHeader() {
  const { c, isDark, isRtl, tr } = usePreview()
  const Chevron = isRtl ? ChevronRight : ChevronLeft
  return (
    <div style={{ padding: '24px 16px 16px' }}>
      <div className="flex items-start">
        <div
          className="shrink-0"
          style={{ padding: 12, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 16 }}
        >
          <Chevron style={{ width: 20, height: 20, color: c.textPrimary, display: 'block' }} />
        </div>
        <div style={{ width: 12 }} />
        <div
          className="flex shrink-0 items-center justify-center"
          style={{
            width: 48,
            height: 48,
            backgroundColor: rgba(M.red, 0.1),
            borderRadius: 16,
            border: `1px solid ${rgba(M.red, 0.2)}`,
          }}
        >
          <Bell style={{ width: 24, height: 24, color: M.red500 }} />
        </div>
        <div style={{ width: 12 }} />
        <div className="flex min-w-0 flex-1 flex-col">
          <T s={18} w={900} c={c.textPrimary}>
            {tr('notifications_title')}
          </T>
          <T s={13} w={500} c={c.textSecondary} style={{ marginTop: 4 }}>
            {tr('notifications_subtitle')}
          </T>
        </div>
        <div className="shrink-0" style={{ padding: '10px 12px' }}>
          <T s={13} w={500} c={M.purple400}>
            {tr('notifications_read_all')}
          </T>
        </div>
      </div>
      <div style={{ height: 16 }} />
      <div style={{ height: 1, backgroundColor: isDark ? '#37275D' : rgba('#E0D5C6', 0.5) }} />
    </div>
  )
}

/** `notification_list_item.dart`. */
function NotificationItem({ n }: { n: SampleNotif }) {
  const { c, tr } = usePreview()
  const cfg = CONFIG[n.kind]
  return (
    <div
      className="flex items-start"
      style={{
        padding: 16,
        backgroundColor: c.card,
        border: `1px solid ${n.read ? c.border : rgba('#F07522', 0.5)}`,
        borderRadius: 20,
        boxShadow: n.read ? undefined : `0 0 10px 1px ${rgba('#F07522', 0.05)}`,
      }}
    >
      <div
        className="flex shrink-0 items-center justify-center"
        style={{
          width: 44,
          height: 44,
          backgroundColor: rgba(cfg.base, 0.1),
          borderRadius: 14,
          border: `1px solid ${rgba(cfg.base, 0.2)}`,
        }}
      >
        <cfg.Icon style={{ width: 20, height: 20, color: cfg.color }} />
      </div>
      <div style={{ width: 12 }} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between">
          <T s={14} w={700} c={c.textPrimary} className="min-w-0 flex-1" style={{ lineHeight: 1.3 }}>
            {n.title}
          </T>
          <div style={{ width: 8 }} />
          <div className="flex shrink-0 items-center">
            <Clock style={{ width: 12, height: 12, color: '#736A86' }} />
            <div style={{ width: 4 }} />
            <T s={12} w={500} c="#736A86">
              {n.time}
            </T>
          </div>
        </div>
        <div style={{ height: 6 }} />
        <T s={13} w={500} c={c.textSecondary} className="line-clamp-2" style={{ lineHeight: 1.5 }}>
          {n.body}
        </T>
        {n.long && (
          <div className="flex items-center" style={{ marginTop: 6, padding: '2px 0' }}>
            <T s={12} w={700} c="#F07522">
              {tr('show_more')}
            </T>
            <div style={{ width: 4 }} />
            <ChevronDown style={{ width: 14, height: 14, color: '#F07522' }} />
          </div>
        )}
      </div>
    </div>
  )
}

/** `lib/views/notifications/notifications_view.dart`. */
export function NotificationsPreview() {
  const { c, lang } = usePreview()
  return (
    <PhoneScreen background={c.background}>
      <Root>
        <NotificationsHeader />
        <div className="flex flex-col" style={{ padding: 16, gap: 12 }}>
          {sampleNotifications(lang === 'ar').map((n) => (
            <NotificationItem key={n.title} n={n} />
          ))}
        </div>
      </Root>
    </PhoneScreen>
  )
}
