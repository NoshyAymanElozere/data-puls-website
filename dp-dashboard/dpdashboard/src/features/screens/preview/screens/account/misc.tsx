import type { ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  FileText,
  Globe,
  Headphones,
  Mail,
  MessageSquare,
  Moon,
  Phone,
  Send,
  Settings,
  Sun,
  X,
  type LucideIcon,
} from 'lucide-react'
import { alpha, usePreview } from '../../context'
import { Fa, HirzLogo, PageHeader, PhoneScreen, STATUS_BAR_HEIGHT } from '../../shared'
import { AppCheckbox } from '../../auth'
import { Divider, ForwardChevron, Ic, Ltr, M, ORANGE, softDivider, useL } from './common'

/* ───────────────────────── settings ───────────────────────── */

function SettingsCard({ icon, iconColor, title, children }: { icon: LucideIcon; iconColor: string; title: string; children: ReactNode }) {
  const { c, isDark } = usePreview()
  return (
    <div style={{ padding: 16, backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 20 }}>
      <div className="flex items-center" style={{ gap: 8 }}>
        <Ic icon={icon} size={16} color={iconColor} />
        <span style={{ fontSize: 13, fontWeight: 900, color: c.textPrimary }}>{title}</span>
      </div>
      <div style={{ height: 8 }} />
      <Divider color={softDivider(isDark)} />
      <div style={{ height: 10 }} />
      {children}
    </div>
  )
}

/** Inner tile border of the settings cards (`#37275D` / `#E0D5C6 @ 0.8`). */
function tileBorder(isDark: boolean) {
  return isDark ? '#37275D' : alpha('#E0D5C6', 0.8)
}

/** `lib/views/settings/settings_view.dart`. */
export function SettingsPreview() {
  const { c, isDark, lang, tr } = usePreview()
  const langButton = (label: string, selected: boolean) => (
    <div
      className="flex min-w-0 flex-1 items-center justify-between"
      style={{
        padding: 12,
        borderRadius: 14,
        backgroundColor: selected ? alpha(ORANGE, 0.1) : c.background,
        border: `${selected ? 1.5 : 1}px solid ${selected ? ORANGE : tileBorder(isDark)}`,
      }}
    >
      <span style={{ fontSize: 12, fontWeight: selected ? 900 : 700, color: selected ? ORANGE : c.textPrimary }}>{label}</span>
      {selected && <Ic icon={Check} size={16} color={ORANGE} />}
    </div>
  )
  const notif = (title: string, desc: string) => (
    <div
      className="flex items-center justify-between"
      style={{ padding: 12, gap: 10, borderRadius: 14, backgroundColor: c.background, border: `1px solid ${tileBorder(isDark)}` }}
    >
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{title}</p>
        <p style={{ marginTop: 2, fontSize: 11, fontWeight: 500, color: c.textSecondary }}>{desc}</p>
      </div>
      <span style={{ padding: 12 }}>
        <AppCheckbox checked activeColor={ORANGE} borderColor={c.textSecondary} />
      </span>
    </div>
  )
  return (
    <PhoneScreen>
      <div style={{ padding: '12px 16px' }}>
        <PageHeader
          title={tr('settings_title')}
          subtitle={tr('settings_subtitle')}
          icon={<Ic icon={Settings} size={24} color={M.amber} />}
          iconColor={M.amber}
        />
      </div>
      <div style={{ padding: '8px 16px 24px' }}>
        {/* app logo & name */}
        <div
          className="flex flex-col items-center"
          style={{ marginBottom: 16, padding: '20px 16px', backgroundColor: c.card, borderRadius: 24, border: `1px solid ${c.border}` }}
        >
          <HirzLogo height={80} />
          <p style={{ marginTop: 10, fontSize: 18, fontWeight: 900, color: c.textPrimary }}>{tr('settings_app_name_fallback')}</p>
        </div>

        <SettingsCard icon={Sun} iconColor={ORANGE} title={tr('settings_theme_section')}>
          <div
            className="flex items-center justify-between"
            style={{ padding: 12, borderRadius: 16, backgroundColor: c.background, border: `1px solid ${tileBorder(isDark)}` }}
          >
            <div className="flex items-center" style={{ gap: 10 }}>
              <Ic icon={isDark ? Moon : Sun} size={20} color={isDark ? M.purple300 : M.amber600} />
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{tr('settings_screen_mode')}</p>
                <p style={{ marginTop: 2, fontSize: 11, fontWeight: 500, color: c.textSecondary }}>
                  {tr(isDark ? 'settings_dark_mode' : 'settings_light_mode')}
                </p>
              </div>
            </div>
            <div style={{ padding: '8px 14px', borderRadius: 12, backgroundColor: ORANGE }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: '#FFFFFF' }}>
                {tr(isDark ? 'settings_enable_light' : 'settings_enable_dark')}
              </span>
            </div>
          </div>
        </SettingsCard>
        <div style={{ height: 14 }} />

        <SettingsCard icon={Globe} iconColor={M.blue} title={tr('settings_language_section')}>
          <div className="flex" style={{ gap: 10 }}>
            {langButton(tr('settings_lang_ar'), lang === 'ar')}
            {langButton(tr('settings_lang_en'), lang === 'en')}
          </div>
        </SettingsCard>
        <div style={{ height: 14 }} />

        <SettingsCard icon={Bell} iconColor={M.green} title={tr('settings_notifications_section')}>
          <div className="flex flex-col" style={{ gap: 8 }}>
            {notif(tr('settings_notif_warranty_title'), tr('settings_notif_warranty_desc'))}
            {notif(tr('settings_notif_return_title'), tr('settings_notif_return_desc'))}
            {notif(tr('settings_notif_family_title'), tr('settings_notif_family_desc'))}
          </div>
        </SettingsCard>
      </div>
    </PhoneScreen>
  )
}

/* ───────────────────────── contact_us ───────────────────────── */

function ContactInfoCard({ icon, iconColor, title, detail }: { icon: LucideIcon; iconColor: string; title: string; detail: string }) {
  const { c } = usePreview()
  return (
    <div
      className="flex items-center"
      style={{
        padding: 14,
        gap: 14,
        backgroundColor: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 16,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      }}
    >
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: alpha(iconColor, 0.1) }}
      >
        <Ic icon={icon} size={20} color={iconColor} />
      </div>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>{title}</p>
        <p style={{ marginTop: 2, fontSize: 12, fontWeight: 900, color: c.textPrimary }}>
          <Ltr>{detail}</Ltr>
        </p>
      </div>
    </div>
  )
}

/** `lib/views/contact_us/contact_us_view.dart` (+ info cards, form, social section). */
export function ContactUsPreview() {
  const { c, isDark, tr } = usePreview()
  // The screen and the form fields use a hardcoded background, not the dashboard color.
  const bg = isDark ? '#150D28' : '#F5E8DA'
  const card = {
    padding: 20,
    backgroundColor: c.card,
    border: `1px solid ${c.border}`,
    borderRadius: 24,
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  } as const
  const social: { color: string; icon: ReactNode }[] = [
    { color: M.lightBlue, icon: <i className="fa-brands fa-telegram" style={{ fontSize: 22, color: M.lightBlue }} /> },
    { color: M.indigo, icon: <i className="fa-brands fa-facebook" style={{ fontSize: 22, color: M.indigo }} /> },
    { color: M.red, icon: <Fa name="circle-play" size={22} color={M.red} /> },
    { color: M.green, icon: <Fa name="message" size={20} color={M.green} /> },
    { color: M.pink, icon: <Fa name="camera" size={20} color={M.pink} /> },
    { color: isDark ? '#FFFFFF' : '#000000', icon: <Ic icon={X} size={24} color={isDark ? '#FFFFFF' : '#000000'} /> },
  ]
  return (
    <PhoneScreen background={bg}>
      <div style={{ padding: '16px 20px' }}>
        <PageHeader
          title={tr('contact_title')}
          subtitle={tr('contact_subtitle')}
          icon={<Ic icon={Headphones} size={24} color={M.cyan500} />}
          iconColor={M.cyan500}
        />
      </div>
      <div style={{ padding: '8px 20px 32px' }}>
        <ContactInfoCard icon={Mail} iconColor={M.cyan600} title={tr('contact_email_title')} detail="support@herz.sa" />
        <div style={{ height: 12 }} />
        <ContactInfoCard icon={Phone} iconColor={M.green600} title={tr('contact_phone_title')} detail="+966 9200 8899" />
        <div style={{ height: 16 }} />

        {/* ContactForm */}
        <div style={card}>
          <div className="flex items-center" style={{ paddingBottom: 12, gap: 8, borderBottom: `1px solid ${alpha(c.border, 0.6)}` }}>
            <div
              className="flex shrink-0 items-center justify-center"
              style={{ width: 32, height: 32, borderRadius: 12, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : alpha('#291B4E', 0.1) }}
            >
              <Ic icon={MessageSquare} size={16} color={c.textPrimary} />
            </div>
            <div className="min-w-0 flex-1">
              <p style={{ fontSize: 12, fontWeight: 900, color: c.textPrimary }}>{tr('contact_form_title')}</p>
              <p style={{ fontSize: 10, fontWeight: 500, color: c.textSecondary }}>{tr('contact_form_subtitle')}</p>
            </div>
          </div>
          <div style={{ height: 16 }} />
          <div className="flex items-center" style={{ gap: 6 }}>
            <Ic icon={FileText} size={14} color={M.cyan600} />
            <span style={{ fontSize: 11, fontWeight: 700, color: c.textPrimary }}>{tr('contact_subject')}</span>
          </div>
          <div
            className="flex items-center justify-between"
            style={{ marginTop: 4, height: 48, padding: '0 12px', backgroundColor: bg, border: `1px solid ${c.border}`, borderRadius: 16 }}
          >
            <span style={{ fontSize: 12, fontWeight: 500, color: c.textPrimary }}>{tr('contact_subject_general')}</span>
            <Ic icon={ChevronDown} size={16} color={c.textPrimary} />
          </div>
          <div style={{ height: 14 }} />
          <div className="flex items-center" style={{ gap: 6 }}>
            <Ic icon={MessageSquare} size={14} color={M.cyan600} />
            <span style={{ fontSize: 11, fontWeight: 700, color: c.textPrimary }}>{tr('contact_message')}</span>
          </div>
          <div
            style={{
              marginTop: 4,
              height: 104,
              padding: 12,
              backgroundColor: bg,
              border: `1px solid ${c.border}`,
              borderRadius: 16,
              fontSize: 12,
              fontWeight: 500,
              color: isDark ? alpha('#D2D2D3', 0.5) : alpha('#736A86', 0.5),
            }}
          >
            {tr('contact_message_hint')}
          </div>
          <div style={{ height: 16 }} />
          <div
            className="flex items-center justify-center"
            style={{
              padding: '14px 0',
              gap: 8,
              borderRadius: 16,
              backgroundColor: isDark ? M.cyan600 : '#291B4E',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}
          >
            <Ic icon={Send} size={16} color="#FFFFFF" />
            <span style={{ fontSize: 12, fontWeight: 900, color: '#FFFFFF' }}>{tr('contact_send_button')}</span>
          </div>
        </div>
        <div style={{ height: 16 }} />

        {/* SocialMediaSection */}
        <div className="flex flex-col items-center" style={card}>
          <p style={{ fontSize: 12, fontWeight: 900, color: c.textPrimary }}>{tr('contact_social_title')}</p>
          <p className="text-center" style={{ marginTop: 4, fontSize: 10, fontWeight: 500, color: c.textSecondary }}>
            {tr('contact_social_subtitle')}
          </p>
          <div className="flex flex-wrap justify-center" style={{ marginTop: 16, gap: 12 }}>
            {social.map((s, i) => (
              <div
                key={i}
                className="flex items-center justify-center"
                style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: alpha(s.color, 0.1) }}
              >
                {s.icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

/* ───────────────────────── terms_conditions / privacy_policy ───────────────────────── */

interface PageSection {
  title: string
  description: string
}

/** `lib/views/terms_conditions/terms_conditions_view.dart` with the CMS page loaded. */
function TermsConditionsView({ isPrivacyPolicy }: { isPrivacyPolicy: boolean }) {
  const { c, isDark, isRtl, lang } = usePreview()
  const l = useL()
  const title = isPrivacyPolicy ? l('سياسة الخصوصية', 'Privacy Policy') : l('الشروط والأحكام', 'Terms and Conditions')
  const description = isPrivacyPolicy
    ? l('نلتزم بحماية بياناتك وفواتيرك ومستنداتك داخل تطبيق حِرز.', 'We are committed to protecting your data, invoices and documents in Hirz.')
    : l('تحكم هذه الشروط والأحكام استخدامك لتطبيقنا وخدماتنا.', 'These terms and conditions govern your use of our app and services.')
  const sections: PageSection[] = isPrivacyPolicy
    ? l(
        [
          { title: 'البيانات التي نجمعها', description: 'نجمع بيانات الحساب الأساسية وصور الفواتير التي ترفعها لتقديم الخدمة فقط.' },
          { title: 'تشفير المستندات', description: 'تُخزَّن فواتيرك ومستنداتك مشفّرة على خوادم آمنة ولا يطّلع عليها أي طرف ثالث.' },
          { title: 'مشاركة البيانات', description: 'لا نبيع بياناتك ولا نشاركها إلا مع أفراد العائلة الذين تضيفهم بنفسك.' },
          { title: 'حقوقك', description: 'يمكنك طلب تصدير بياناتك أو حذف حسابك نهائياً في أي وقت من الإعدادات.' },
        ],
        [
          { title: 'Data We Collect', description: 'We collect basic account data and the invoice images you upload, only to provide the service.' },
          { title: 'Document Encryption', description: 'Your invoices and documents are stored encrypted on secure servers and never shared with third parties.' },
          { title: 'Data Sharing', description: 'We never sell your data and only share it with family members you add yourself.' },
          { title: 'Your Rights', description: 'You can export your data or permanently delete your account at any time from settings.' },
        ],
      )
    : l(
        [
          { title: 'قبول الشروط', description: 'باستخدامك لهذا التطبيق، فإنك توافق على هذه الشروط والأحكام.' },
          { title: 'مسؤوليات المستخدم', description: 'أنت مسؤول عن الحفاظ على سرية حسابك وصحة المستندات التي ترفعها.' },
          { title: 'حدود المسؤولية', description: 'لسنا مسؤولين عن أي أضرار غير مباشرة ناتجة عن استخدام الخدمة.' },
          { title: 'الاشتراكات والدفع', description: 'تتجدد الاشتراكات تلقائياً حسب الباقة المختارة ويمكن إلغاؤها قبل موعد التجديد.' },
        ],
        [
          { title: 'Acceptance of Terms', description: 'By using this app, you agree to these terms and conditions.' },
          { title: 'User Responsibilities', description: 'You are responsible for keeping your account secure and the documents you upload accurate.' },
          { title: 'Limitation of Liability', description: 'We are not liable for any indirect damages arising from the use of the service.' },
          { title: 'Subscriptions & Payment', description: 'Subscriptions renew automatically per the chosen plan and can be cancelled before renewal.' },
        ],
      )
  const slogan = { fontSize: 9, fontWeight: 700, color: isDark ? '#D2D2D3' : '#64748B' } as const
  const dot = <span style={{ ...slogan, color: ORANGE, padding: '0 4px' }}>•</span>
  return (
    <PhoneScreen safeTop={false}>
      <div style={{ paddingTop: STATUS_BAR_HEIGHT }}>
        <div className="flex items-center justify-between" style={{ padding: '8px 20px 16px' }}>
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 36,
              height: 36,
              backgroundColor: c.card,
              border: `1px solid ${c.border}`,
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            }}
          >
            <Ic icon={isRtl ? ArrowRight : ArrowLeft} size={20} color={c.textPrimary} />
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>إصدار 2.4.0</span>
        </div>
        <div style={{ padding: '8px 20px 32px' }}>
          {/* HirzLogo(sm, vertical, text + slogan) */}
          <div className="flex flex-col items-center">
            <HirzLogo height={32} />
            <div className="flex items-center" style={{ marginTop: 12, gap: 4 }}>
              <span style={{ fontSize: 14, fontWeight: 900, color: c.textPrimary }}>
                ح<span style={{ color: ORANGE }}>{'ِ'}</span>رز
              </span>
              <span style={{ width: 12, height: 2, borderRadius: 2, backgroundColor: ORANGE }} />
              <span style={{ fontSize: 14, fontWeight: 900, color: isDark ? ORANGE : c.textPrimary }}>Hirz</span>
            </div>
            <div className="flex items-center" style={{ marginTop: 2 }}>
              <span style={slogan}>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
              {dot}
              <span style={slogan}>{lang === 'ar' ? 'تنظيم' : 'Organize'}</span>
              {dot}
              <span style={slogan}>{lang === 'ar' ? 'تذكير' : 'Remind'}</span>
            </div>
            <p style={{ marginTop: 12, fontSize: 20, fontWeight: 900, color: c.textPrimary }}>{title}</p>
            <p className="text-center" style={{ marginTop: 8, padding: '0 20px', fontSize: 13, fontWeight: 600, color: c.textSecondary }}>
              {description}
            </p>
          </div>
          <div style={{ height: 24 }} />
          <div
            style={{
              padding: 20,
              backgroundColor: c.card,
              border: `1px solid ${c.border}`,
              borderRadius: 24,
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            }}
          >
            {sections.map((sec, i) => (
              <div key={sec.title}>
                {i > 0 && (
                  <div style={{ padding: '16px 0' }}>
                    <div style={{ height: 1, backgroundColor: isDark ? alpha('#37275D', 0.6) : alpha('#E0D5C6', 0.6) }} />
                  </div>
                )}
                <div className="flex items-center" style={{ gap: 8 }}>
                  <Ic icon={FileText} size={16} color={ORANGE} />
                  <span className="min-w-0 flex-1" style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>
                    {sec.title}
                  </span>
                  <ForwardChevron size={18} color={c.textSecondary} />
                </div>
                {/* EdgeInsets.only(right: 24): physical right */}
                <p style={{ marginTop: 6, paddingRight: 24, fontSize: 13, fontWeight: 500, lineHeight: 1.6, color: c.textSecondary }}>
                  {sec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

export function TermsConditionsPreview() {
  return <TermsConditionsView isPrivacyPolicy={false} />
}

export function PrivacyPolicyPreview() {
  return <TermsConditionsView isPrivacyPolicy />
}
