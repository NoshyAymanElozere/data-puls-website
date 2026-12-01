import type { ReactNode } from 'react'
import {
  Baby,
  BellRing,
  Calendar,
  CalendarDays,
  Camera,
  Car,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Edit2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  Image,
  Plane,
  Plug,
  Plus,
  RefreshCw,
  ScanLine,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sofa,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Tv,
  Wrench,
  X,
  CreditCard,
  type LucideIcon,
} from 'lucide-react'
import { usePreview } from '../../context'
import { MainTabScreen, type MainTab } from '../../mainLayout'
import { Fa, SheetOverlay } from '../../shared'
import { Divider, FieldBox, HC, MC, Scoped, fmt, rgba, trp } from './common'

/* ------------------------------------------------------------------ */
/* Sample data                                                         */
/* ------------------------------------------------------------------ */

const SCANNER_CONFIG = {
  ar: {
    badge: 'الذكاء الاصطناعي',
    description: 'مسح واستخراج بيانات الفواتير',
    cardTitle: 'التقاط صورة الفاتورة أو رفع أي ملف (صورة / PDF / مستند)',
    cardDescription:
      'يدعم رفع الصور بجميع أنواعها، ملفات PDF، والمستندات، ليقوم محرك الذكاء الاصطناعي باستخراج المتجر، الأصناف، المبلغ، وتاريخ الضمان تلقائياً.',
    buttonText: 'بدء المسح الضوئي',
    instructionsTitle: 'تعليمات الحصول على أعلى دقة OCR:',
    instructions: ['تأكد من إضاءة الفاتورة ووضوح اسم المتجر والمبلغ الإجمالي.'],
  },
  en: {
    badge: 'AI',
    description: 'Scan and extract invoice data',
    cardTitle: 'Capture invoice photo or upload any file (image / PDF / document)',
    cardDescription:
      'Supports uploading all types of images, PDF files, and documents, allowing the AI engine to automatically extract store name, items, amount, and warranty date.',
    buttonText: 'Start Scanning',
    instructionsTitle: 'Tips for highest OCR accuracy:',
    instructions: ['Ensure good lighting on the invoice and clarity of store name and total amount.'],
  },
}

const REVIEW = {
  ar: {
    store: 'إكسترا',
    products: [
      { name: 'سماعة Sony WH-1000XM5', price: 1299, warrantyMonths: 12, warrantyEnd: '2027/11/24' },
      { name: 'شاحن Anker 65W', price: 199, warrantyMonths: 0, warrantyEnd: '' },
    ],
    categories: ['إلكترونيات', 'أجهزة منزلية', 'أثاث ومستلزمات', 'المنزل', 'السيارة', 'النثريات'],
    subcategories: ['مطاعم وأغذية', 'بقالة', 'مواصلات ووقود', 'خدمات مرافق', 'صحة وعلاج', 'عناية شخصية', 'مستلزمات منزلية', 'ملابس', 'ترفيه', 'تعليم', 'خدمات مهنية', 'أخرى'],
  },
  en: {
    store: 'eXtra',
    products: [
      { name: 'Sony WH-1000XM5 Headphones', price: 1299, warrantyMonths: 12, warrantyEnd: '2027/11/24' },
      { name: 'Anker 65W Charger', price: 199, warrantyMonths: 0, warrantyEnd: '' },
    ],
    categories: ['Electronics', 'Home Appliances', 'Furniture & Supplies', 'Home', 'Car', 'Miscellaneous'],
    subcategories: ['Restaurants & Food', 'Groceries', 'Transport & Fuel', 'Utilities', 'Health & Care', 'Personal Care', 'Household Supplies', 'Clothing', 'Entertainment', 'Education', 'Professional Services', 'Other'],
  },
}
const INVOICE_NO = 'INV-20481'
const INVOICE_DATE = '2026/11/24'

/** `_getIconData`: matched on the (Arabic) category name, anything else is a tag. */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'النثريات': ShoppingBag,
  'المنزل': Home,
  'السيارة': Car,
  'أقساط': CreditCard,
  'إلكترونيات': Tv,
  'أجهزة منزلية': Plug,
  'أثاث ومستلزمات': Sofa,
  'صيانة ورعاية': Wrench,
  'المدارس والتعليم': GraduationCap,
  'أطفال وعائلة': Baby,
  'صحة وتجميل': HeartPulse,
  'سفر وسياحة': Plane,
}

/* ------------------------------------------------------------------ */
/* Scanner shell (ScannerView inside MainLayout)                       */
/* ------------------------------------------------------------------ */

type Step = 'upload' | 'processing' | 'review'

/** `_buildHeader` of scanner_view.dart (opened from the layout, so the back button shows). */
function ScannerHeader({ step }: { step: Step }) {
  const { c, lang, tr } = usePreview()
  const config = SCANNER_CONFIG[lang]
  return (
    <div className="flex items-center" style={{ padding: '12px 16px' }}>
      <div
        className="flex shrink-0 items-center justify-center rounded-full"
        style={{ padding: 8, backgroundColor: c.card, border: `1px solid ${c.border}` }}
      >
        <BackIcon color={c.textPrimary} />
      </div>
      <div style={{ width: 12 }} />
      <div
        className="flex shrink-0 items-center justify-center rounded-full"
        style={{ width: 48, height: 48, backgroundColor: rgba(MC.purple, 0.1) }}
      >
        <ScanLine style={{ width: 24, height: 24, color: MC.purple }} />
      </div>
      <div style={{ width: 12 }} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center" style={{ columnGap: 8, rowGap: 4 }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: c.textPrimary }}>{tr('scan_title')}</span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 12,
              backgroundColor: rgba(MC.purple, 0.1),
              border: `1px solid ${rgba(MC.purple, 0.2)}`,
              fontSize: 11,
              fontWeight: 700,
              color: MC.purple400,
            }}
          >
            {config.badge}
          </span>
        </div>
        <p style={{ marginTop: 4, fontSize: 14, fontWeight: 500, color: c.textSecondary }}>
          {step === 'review' ? tr('scan_subtitle_review') : config.description}
        </p>
      </div>
    </div>
  )
}

/** Lucide chevronRight in RTL / chevronLeft in LTR. */
function BackIcon({ color }: { color: string }) {
  const { isRtl } = usePreview()
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
      <path d={isRtl ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6'} />
    </svg>
  )
}

/** Scaffold (scanner_upload colors) + header + scrolling step, as a MainLayout tab with the bar. */
function ScannerShell({ step, children }: { step: Step; children: ReactNode }) {
  return (
    // Index 2 has no bar item, so nothing is highlighted.
    <MainTabScreen active={'scanner' as MainTab}>
      <ScannerHeader step={step} />
      <div style={{ padding: 16 }}>{children}</div>
    </MainTabScreen>
  )
}

/* ------------------------------------------------------------------ */
/* Upload step                                                         */
/* ------------------------------------------------------------------ */

function UploadStep() {
  const { c, isDark, lang } = usePreview()
  const config = SCANNER_CONFIG[lang]
  return (
    <div>
      <div
        className="flex flex-col items-center"
        style={{
          padding: 20,
          borderRadius: 24,
          border: `1px solid ${rgba(MC.blue, 0.2)}`,
          background: `linear-gradient(to bottom left, ${rgba(MC.blue, 0.1)}, ${rgba(MC.indigo, 0.1)}, ${rgba(MC.purple, 0.1)})`,
        }}
      >
        <div
          className="flex items-center justify-center"
          style={{
            width: 64,
            height: 64,
            borderRadius: 24,
            backgroundColor: MC.blue600,
            boxShadow: `0 10px 20px ${rgba(MC.blue, 0.3)}`,
          }}
        >
          <Fa name="camera" size={32} color="#FFFFFF" />
        </div>
        <p className="text-center" style={{ marginTop: 16, fontSize: 14, fontWeight: 700, color: c.textPrimary }}>
          {config.cardTitle}
        </p>
        <p className="text-center" style={{ marginTop: 8, fontSize: 13, fontWeight: 500, color: c.textSecondary }}>
          {config.cardDescription}
        </p>
        <div
          className="flex w-full items-center justify-center"
          style={{
            marginTop: 24,
            padding: '14px 0',
            borderRadius: 16,
            background: `linear-gradient(to left, ${MC.blue600}, ${MC.indigo600})`,
            boxShadow: `0 4px 10px ${rgba(MC.blue, 0.2)}`,
            gap: 8,
          }}
        >
          <ScanLine style={{ width: 16, height: 16, color: '#FFFFFF' }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{config.buttonText}</span>
        </div>
      </div>
      <div style={{ height: 16 }} />
      <div
        style={{
          padding: 16,
          backgroundColor: isDark ? '#20143A' : '#FCF8ED',
          border: `1px solid ${c.border}`,
          borderRadius: 16,
        }}
      >
        <div className="flex items-center" style={{ gap: 8 }}>
          <Sparkles style={{ width: 16, height: 16, color: MC.amber500 }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{config.instructionsTitle}</span>
        </div>
        <div style={{ height: 8 }} />
        {config.instructions.map((line) => (
          <div key={line} className="flex items-start" style={{ paddingBottom: 8 }}>
            {/* EdgeInsets.only(top: 6, left: 8): physical left in both directions */}
            <div style={{ paddingTop: 6, paddingLeft: 8, flexShrink: 0 }}>
              <div className="rounded-full" style={{ width: 4, height: 4, backgroundColor: c.textSecondary }} />
            </div>
            <span className="flex-1" style={{ fontSize: 11, fontWeight: 500, color: c.textSecondary }}>
              {line}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ScannerUploadPreview() {
  return (
    <ScannerShell step="upload">
      <UploadStep />
    </ScannerShell>
  )
}

/* ------------------------------------------------------------------ */
/* Invoice source picker (bottom sheet over the upload step)           */
/* ------------------------------------------------------------------ */

function SourceTile({ icon: Icon, color, title, subtitle }: { icon: LucideIcon; color: string; title: string; subtitle: string }) {
  const { c } = usePreview()
  return (
    <div className="flex items-center" style={{ padding: '8px 8px', minHeight: 72, gap: 16 }}>
      <div className="flex shrink-0 items-center justify-center rounded-full" style={{ padding: 10, backgroundColor: rgba(color, 0.15) }}>
        <Icon style={{ width: 22, height: 22, color }} />
      </div>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{title}</p>
        <p style={{ fontSize: 12, fontWeight: 500, color: c.textSecondary }}>{subtitle}</p>
      </div>
    </div>
  )
}

export function InvoiceSourcePickerPreview() {
  const { c, global, tr } = usePreview()
  const divider = <Divider color={c.border} />
  return (
    <SheetOverlay
      handle={false}
      background={c.card}
      behind={
        <div className="absolute inset-0 isolate">
          <Scoped colors={global}>
            <ScannerUploadPreview />
          </Scoped>
        </div>
      }
    >
      <div className="flex flex-col items-center" style={{ padding: '16px 20px' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: c.border }} />
        <p style={{ marginTop: 16, fontSize: 16, fontWeight: 700, color: c.textPrimary }}>{tr('scan_source_title')}</p>
        <div className="w-full" style={{ marginTop: 16 }}>
          <SourceTile icon={Camera} color={MC.blue600} title={tr('scan_source_camera')} subtitle={tr('scan_source_camera_desc')} />
          {divider}
          <SourceTile icon={Image} color={MC.purple400} title={tr('scan_source_gallery')} subtitle={tr('scan_source_gallery_desc')} />
          {divider}
          <SourceTile icon={FileText} color={HC.orange} title={tr('scan_source_file')} subtitle={tr('scan_source_file_desc')} />
        </div>
        <div style={{ height: 12 }} />
      </div>
    </SheetOverlay>
  )
}

/* ------------------------------------------------------------------ */
/* Processing step                                                     */
/* ------------------------------------------------------------------ */

export function ScannerProcessingPreview() {
  const { c, global, tr } = usePreview()
  const progress = 50
  return (
    <Scoped colors={global}>
      <ScannerShell step="processing">
        <Scoped colors={c}>
          <div className="flex flex-col items-center" style={{ padding: '48px 0' }}>
            <div className="relative" style={{ width: 96, height: 96 }}>
              {/* rotating ring: faint 4px border + a quarter arc (static frame) */}
              <svg viewBox="0 0 96 96" className="absolute inset-0" style={{ width: 96, height: 96, transform: 'rotate(35deg)' }}>
                <circle cx="48" cy="48" r="46" fill="none" stroke={rgba(MC.blue, 0.2)} strokeWidth={4} />
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke={MC.blue}
                  strokeWidth={4}
                  strokeDasharray={`${2 * Math.PI * 42 * 0.25} ${2 * Math.PI * 42}`}
                  transform="rotate(-90 48 48)"
                />
              </svg>
              <div
                className="absolute flex items-center justify-center rounded-full"
                style={{
                  left: 12,
                  top: 12,
                  width: 72,
                  height: 72,
                  background: `linear-gradient(to bottom left, ${MC.blue600}, ${MC.indigo600})`,
                  boxShadow: `0 4px 16px ${rgba(MC.blue, 0.3)}`,
                }}
              >
                <Sparkles style={{ width: 32, height: 32, color: '#FFFFFF' }} />
              </div>
            </div>
            <p className="text-center" style={{ marginTop: 24, fontSize: 14, fontWeight: 700, color: c.textPrimary }}>
              {tr('scan_processing_title')}
            </p>
            <p className="text-center" style={{ marginTop: 8, height: 36, fontSize: 13, fontWeight: 500, color: MC.blue600 }}>
              {tr('scan_processing_step2')}
            </p>
            <div
              className="overflow-hidden"
              style={{ marginTop: 24, width: 200, height: 12, backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: 12 }}
            >
              <div style={{ width: `${progress}%`, height: '100%', backgroundColor: MC.blue500 }} />
            </div>
            <p style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: c.textSecondary }}>{progress}%</p>
          </div>
        </Scoped>
      </ScannerShell>
    </Scoped>
  )
}

/* ------------------------------------------------------------------ */
/* Review step                                                         */
/* ------------------------------------------------------------------ */

function Label({ text }: { text: string }) {
  const { c } = usePreview()
  return <p style={{ fontSize: 11, fontWeight: 700, color: c.textSecondary, marginBottom: 4 }}>{text}</p>
}

/** `_inputDecoration`: dense outlined field on the screen background. */
function ReviewField({
  value,
  icon: Icon,
  fontSize = 13,
  fill,
  ltr,
}: {
  value: string
  icon?: LucideIcon
  fontSize?: number
  fill?: string
  ltr?: boolean
}) {
  const { c } = usePreview()
  return (
    <FieldBox background={fill ?? c.background} border={c.border} height={44}>
      <span className="min-w-0 flex-1 truncate" dir={ltr ? 'ltr' : undefined} style={{ fontSize, fontWeight: 700, color: c.textPrimary, textAlign: 'start' }}>
        {value}
      </span>
      {Icon && <Icon style={{ width: 16, height: 16, color: HC.muted, flexShrink: 0 }} />}
    </FieldBox>
  )
}

function Card({ children, radius = 24 }: { children: ReactNode; radius?: number }) {
  const { c } = usePreview()
  return (
    <div
      style={{
        padding: 16,
        backgroundColor: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: radius,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      }}
    >
      {children}
    </div>
  )
}

function ProductRow({ index, name, price, warrantyMonths, warrantyEnd, showDelete }: {
  index: number
  name: string
  price: number
  warrantyMonths: number
  warrantyEnd: string
  showDelete: boolean
}) {
  const { c, isDark, tr } = usePreview()
  const inner = (content: ReactNode, width?: number, mono?: boolean) => (
    <div
      className="flex items-center"
      style={{
        width,
        flex: width ? undefined : 1,
        minWidth: 0,
        height: 32,
        padding: '0 8px',
        backgroundColor: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 8,
        fontSize: 11,
        fontWeight: 700,
        color: c.textPrimary,
        fontVariantNumeric: mono ? 'tabular-nums' : undefined,
      }}
    >
      <span className="truncate">{content}</span>
    </div>
  )
  const months = warrantyMonths >= 12
    ? `${Math.floor(warrantyMonths / 12)} ${warrantyMonths === 12 ? 'سنة' : warrantyMonths === 24 ? 'سنتين' : 'سنوات'}`
    : `${warrantyMonths} أشهر`
  return (
    <div
      style={{
        marginBottom: 8,
        padding: 12,
        backgroundColor: c.background,
        border: `1px solid ${c.border}`,
        borderRadius: 16,
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
      }}
    >
      <div className="flex items-center" style={{ gap: 8 }}>
        <div
          className="flex shrink-0 items-center justify-center rounded-full"
          style={{ width: 20, height: 20, backgroundColor: rgba(MC.blue, 0.1), fontSize: 11, fontWeight: 700, color: MC.blue700 }}
        >
          {index + 1}
        </div>
        {inner(name)}
        {inner(String(price), 90, true)}
        {showDelete && <Trash2 style={{ width: 16, height: 16, color: HC.muted, flexShrink: 0 }} />}
      </div>
      <Divider
        height={17}
        style={{ marginTop: 0 }}
        color={isDark ? rgba('#37275D', 0.6) : rgba('#E0D5C6', 0.4)}
      />
      <div className="flex items-center justify-between">
        {warrantyMonths > 0 ? (
          <>
            <div
              className="flex items-center"
              style={{
                padding: '4px 8px',
                gap: 4,
                backgroundColor: rgba(MC.green, 0.1),
                border: `1px solid ${rgba(MC.green, 0.3)}`,
                borderRadius: 12,
                boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
              }}
            >
              <ShieldCheck style={{ width: 14, height: 14, color: MC.green600 }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: MC.green700 }}>{trp(tr, 'scan_warranty_months', months)}</span>
              <span style={{ fontSize: 9, fontWeight: 600, color: MC.green700 }}>{trp(tr, 'scan_warranty_until', warrantyEnd)}</span>
            </div>
            <div className="flex items-center" style={{ gap: 4 }}>
              <Edit2 style={{ width: 12, height: 12, color: HC.orange }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: HC.orange }}>{tr('scan_warranty_edit')}</span>
            </div>
          </>
        ) : (
          <div
            className="flex items-center"
            style={{
              padding: '6px 10px',
              backgroundColor: rgba(MC.amber, 0.1),
              border: `1px solid ${rgba(MC.amber, 0.4)}`,
              borderRadius: 12,
            }}
          >
            <ShieldAlert style={{ width: 14, height: 14, color: MC.amber700 }} />
            <span style={{ marginInlineStart: 6, fontSize: 11, fontWeight: 700, color: MC.amber700 }}>{tr('scan_warranty_missing')}</span>
            <span style={{ marginInlineStart: 4, fontSize: 11, fontWeight: 700, color: HC.orange, textDecoration: 'underline' }}>
              {tr('scan_warranty_set')}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function CategoryTile({ name, selected, isMisc, subcategory }: { name: string; selected: boolean; isMisc: boolean; subcategory?: string }) {
  const { c, isDark } = usePreview()
  const Icon = CATEGORY_ICONS[name] ?? Tag
  const catColor = '#8B5CF6'
  return (
    <div
      className="relative flex flex-col items-center justify-center"
      style={{
        aspectRatio: '1.1',
        padding: 8,
        backgroundColor: selected ? rgba(MC.purple, 0.1) : c.background,
        border: `1px solid ${selected ? MC.purple : c.border}`,
        borderRadius: 16,
      }}
    >
      {selected && (
        <div
          className="absolute flex items-center justify-center rounded-full"
          style={{ top: 8, left: 8, width: 16, height: 16, backgroundColor: MC.purple }}
        >
          <Check style={{ width: 10, height: 10, color: '#FFFFFF', strokeWidth: 3 }} />
        </div>
      )}
      <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 12, backgroundColor: rgba(catColor, 0.1) }}>
        <Icon style={{ width: 16, height: 16, color: catColor }} />
      </div>
      <p
        className="line-clamp-2 text-center"
        style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: selected ? MC.purple : isDark ? '#D2D2D3' : '#291B4E' }}
      >
        {name}
      </p>
      {isMisc && selected && subcategory && (
        <span
          className="max-w-full truncate"
          style={{ marginTop: 4, padding: '2px 4px', borderRadius: 6, backgroundColor: rgba(MC.purple, 0.15), fontSize: 8, fontWeight: 700, color: MC.purple }}
        >
          {subcategory}
        </span>
      )}
    </div>
  )
}

/** `ScannerReviewStep` filled after a scan. [misc] = the misc category is the selected one. */
function ReviewStep({ misc = false }: { misc?: boolean }) {
  const { c, isDark, lang, tr } = usePreview()
  const data = REVIEW[lang]
  const total = data.products.reduce((s, p) => s + p.price, 0)
  const sectionDivider = isDark ? '#37275D' : rgba('#E0D5C6', 0.6)
  const selectedIndex = misc ? data.categories.length - 1 : 0
  const subcategory = data.subcategories[0]
  return (
    <div>
      {/* Accuracy badge */}
      <div
        className="flex items-center justify-between"
        style={{ padding: 12, backgroundColor: rgba(MC.green, 0.1), border: `1px solid ${rgba(MC.green, 0.3)}`, borderRadius: 16 }}
      >
        <div className="flex items-center" style={{ gap: 8 }}>
          <CheckCircle2 style={{ width: 20, height: 20, color: MC.green }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: MC.green700 }}>{tr('scan_review_accuracy')}</span>
        </div>
        <div className="flex items-center" style={{ gap: 4 }}>
          <RefreshCw style={{ width: 14, height: 14, color: MC.blue }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: MC.blue }}>{tr('scan_review_rescan')}</span>
        </div>
      </div>
      <div style={{ height: 16 }} />

      {/* Form */}
      <Card radius={16}>
        <div className="flex items-center" style={{ gap: 8 }}>
          <FileText style={{ width: 16, height: 16, color: MC.blue }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{tr('scan_review_edit_title')}</span>
        </div>
        <Divider height={25} color={sectionDivider} />
        <Label text={tr('scan_field_store')} />
        <ReviewField value={data.store} icon={Store} />
        <div className="flex" style={{ marginTop: 12, gap: 8 }}>
          <div className="min-w-0 flex-1">
            <Label text={tr('scan_field_invoice_no')} />
            <ReviewField value={INVOICE_NO} />
          </div>
          <div className="min-w-0 flex-1">
            <Label text={tr('scan_field_date')} />
            <FieldBox background={c.background} border={c.border} height={44} padding="0 10px">
              <span className="flex-1 truncate" dir="ltr" style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary, textAlign: 'start' }}>
                {INVOICE_DATE}
              </span>
              <Calendar style={{ width: 16, height: 16, color: HC.orange, flexShrink: 0 }} />
            </FieldBox>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <Label text={tr('scan_field_total')} />
          <ReviewField value={fmt(total).replace(',', '')} fontSize={14} fill={isDark ? '#150D28' : '#F3F4F6'} />
        </div>
        <Divider height={17} style={{ marginTop: 8 }} color={sectionDivider} />
        <div className="flex items-center justify-between" style={{ marginTop: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{trp(tr, 'scan_products_title', data.products.length)}</span>
          <div className="flex items-center" style={{ gap: 4 }}>
            <Plus style={{ width: 14, height: 14, color: MC.blue }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: MC.blue }}>{tr('scan_add_product')}</span>
          </div>
        </div>
        <div style={{ height: 12 }} />
        {data.products.map((p, i) => (
          <ProductRow key={p.name} index={i} {...p} showDelete={data.products.length > 1} />
        ))}
      </Card>
      <div style={{ height: 16 }} />

      {/* Category */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Tag style={{ width: 16, height: 16, color: MC.purple }} />
            <span style={{ marginInlineStart: 6, fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{tr('scan_category_title')}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: MC.red }}>&nbsp;*</span>
          </div>
          <span style={{ padding: '2px 8px', borderRadius: 6, backgroundColor: rgba(MC.purple, 0.1), fontSize: 11, fontWeight: 700, color: MC.purple }}>
            {tr('scan_category_required')}
          </span>
        </div>
        <div className="grid grid-cols-3" style={{ marginTop: 12, gap: 8 }}>
          {data.categories.map((name, i) => (
            <CategoryTile
              key={name}
              name={name}
              selected={i === selectedIndex}
              isMisc={i === data.categories.length - 1}
              subcategory={misc ? subcategory : undefined}
            />
          ))}
        </div>
        {misc && (
          <div
            className="flex items-center justify-between"
            style={{ marginTop: 12, padding: 10, backgroundColor: rgba(MC.purple, 0.05), border: `1px solid ${rgba(MC.purple, 0.2)}`, borderRadius: 16 }}
          >
            <div className="flex items-center" style={{ gap: 8 }}>
              <div style={{ padding: 6, borderRadius: 12, backgroundColor: rgba(MC.purple, 0.15) }}>
                <ShoppingBag style={{ width: 16, height: 16, color: MC.purple }} />
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 500, color: HC.muted }}>{tr('scan_misc_selected')}</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: MC.purple }}>{subcategory}</p>
              </div>
            </div>
            <span style={{ padding: '6px 12px', borderRadius: 12, backgroundColor: MC.purple, fontSize: 11, fontWeight: 700, color: '#FFFFFF' }}>
              {tr('scan_misc_change')}
            </span>
          </div>
        )}
      </Card>
      <div style={{ height: 16 }} />

      {/* Return & exchange periods (hardcoded Arabic in the app) */}
      <Card>
        <div className="flex items-center" style={{ gap: 8 }}>
          <CalendarDays style={{ width: 16, height: 16, color: MC.blue }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>سياسة الاسترجاع والاستبدال</span>
        </div>
        <div className="flex" style={{ marginTop: 12, gap: 8 }}>
          <div className="min-w-0 flex-1">
            <Label text="مهلة الاسترجاع (أيام)" />
            <ReviewField value="14" icon={CalendarDays} />
          </div>
          <div className="min-w-0 flex-1">
            <Label text="مهلة الاستبدال (أيام)" />
            <ReviewField value="30" icon={CalendarDays} />
          </div>
        </div>
      </Card>
      <div style={{ height: 16 }} />

      {/* Notes */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center" style={{ gap: 6 }}>
            <FileText style={{ width: 14, height: 14, color: HC.orange }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{tr('scan_notes_title')}</span>
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color: HC.muted }}>{tr('scan_notes_optional')}</span>
        </div>
        <div
          style={{
            marginTop: 8,
            height: 84,
            padding: '14px 12px',
            backgroundColor: c.background,
            border: `1px solid ${c.border}`,
            borderRadius: 16,
            fontSize: 11,
            fontWeight: 500,
            color: HC.muted,
            lineHeight: 1.5,
          }}
        >
          {tr('scan_notes_hint')}
        </div>
      </Card>
      <div style={{ height: 16 }} />

      {/* Attachment (scanned PDF) */}
      <div className="relative overflow-hidden" style={{ height: 150, border: `1px solid ${c.border}`, borderRadius: 16 }}>
        <div className="flex h-full flex-col items-center justify-center" style={{ backgroundColor: c.background, padding: '0 16px' }}>
          <FileText style={{ width: 40, height: 40, color: HC.orange }} />
          <p style={{ marginTop: 8, fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('attachment_pdf_file')}</p>
          <p className="max-w-full truncate" dir="ltr" style={{ marginTop: 4, fontSize: 12, fontWeight: 500, color: c.textSecondary }}>
            invoice_20481.pdf
          </p>
        </div>
        <div className="absolute flex items-center justify-center rounded-full" style={{ top: 8, right: 8, padding: 4, backgroundColor: 'rgba(0,0,0,0.54)' }}>
          <X style={{ width: 16, height: 16, color: '#FFFFFF' }} />
        </div>
      </div>
      <div style={{ height: 24 }} />

      {/* Confirm & save */}
      <div
        className="flex items-center justify-center"
        style={{
          padding: '14px 0',
          gap: 8,
          borderRadius: 16,
          background: `linear-gradient(to right, ${MC.green600}, ${MC.teal600})`,
          boxShadow: `0 4px 10px ${rgba(MC.green, 0.2)}`,
        }}
      >
        <CheckCircle2 style={{ width: 16, height: 16, color: '#FFFFFF' }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{tr('scan_btn_confirm')}</span>
      </div>
      <div style={{ height: 32 }} />
    </div>
  )
}

/** The review step inside the scanner (header/scaffold in scanner_upload colors, step in [stepColors]). */
function ReviewScreen({ misc }: { misc?: boolean }) {
  const { c, global } = usePreview()
  return (
    <Scoped colors={global}>
      <ScannerShell step="review">
        <Scoped colors={c}>
          <ReviewStep misc={misc} />
        </Scoped>
      </ScannerShell>
    </Scoped>
  )
}

export function ScannerReviewPreview() {
  return <ReviewScreen />
}

/* ------------------------------------------------------------------ */
/* Warranty editor (dialog over the review step)                       */
/* ------------------------------------------------------------------ */

const PRESETS = [
  { months: 1, label: 'شهر' },
  { months: 3, label: '٣ شهور' },
  { months: 6, label: '٦ شهور' },
  { months: 12, label: 'سنة' },
  { months: 24, label: 'سنتين' },
  { months: 36, label: '٣ سنين' },
  { months: 48, label: '٤ سنين' },
  { months: 60, label: '٥ سنين' },
]

export function WarrantyEditorPreview() {
  const { c, global, isDark, lang, tr } = usePreview()
  const product = REVIEW[lang].products[0]
  const months = 12
  const panel = isDark ? '#231644' : '#FFFFFF'
  const line = isDark ? '#3D2C68' : '#E0D5C6'
  const softLine = isDark ? '#3D2C68' : rgba('#E0D5C6', 0.7)
  const divider = isDark ? '#3D2C68' : rgba('#E0D5C6', 0.6)
  const reminders = [
    { days: 7, label: tr('warranty_reminder_week') },
    { days: 30, label: tr('warranty_reminder_month') },
    { days: 60, label: tr('warranty_reminder_two_months') },
  ]
  const sectionTitle = (Icon: LucideIcon, text: string, color = HC.orange) => (
    <div className="flex items-center" style={{ gap: 6 }}>
      <Icon style={{ width: 14, height: 14, color }} />
      <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{text}</span>
    </div>
  )
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 isolate">
        <Scoped colors={global}>
          <ReviewScreen />
        </Scoped>
      </div>
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.54)' }} />
      {/* Dialog: insetPadding 16/24, maxHeight 90% of the screen */}
      <div
        className="absolute flex flex-col overflow-hidden"
        style={{
          left: 16,
          right: 16,
          top: (844 - 760) / 2,
          height: 760,
          backgroundColor: isDark ? '#1A1033' : '#FCF8ED',
          border: `1px solid ${line}`,
          borderRadius: 24,
          boxShadow: '0 12px 24px rgba(0,0,0,0.2)',
        }}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center" style={{ padding: 16, backgroundColor: panel, borderBottom: `1px solid ${softLine}` }}>
          <div
            className="flex shrink-0 items-center justify-center"
            style={{ width: 36, height: 36, borderRadius: 16, background: `linear-gradient(to right, ${HC.orange}, ${MC.amber})`, boxShadow: `0 2px 4px ${rgba(HC.orange, 0.2)}` }}
          >
            <ShieldCheck style={{ width: 20, height: 20, color: '#FFFFFF' }} />
          </div>
          <div className="min-w-0 flex-1" style={{ marginInlineStart: 10 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{tr('scan_modal_warranty_title')}</p>
            <p style={{ fontSize: 11, fontWeight: 500, color: c.textSecondary }}>{tr('scan_modal_warranty_desc')}</p>
          </div>
          <div
            className="flex shrink-0 items-center justify-center rounded-full"
            style={{ width: 32, height: 32, backgroundColor: c.background, border: `1px solid ${c.border}` }}
          >
            <X style={{ width: 16, height: 16, color: c.textSecondary }} />
          </div>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-hidden" style={{ padding: 16 }}>
          <div
            className="flex items-center justify-between"
            style={{ padding: 12, backgroundColor: panel, border: `1px solid ${softLine}`, borderRadius: 16, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
          >
            <div className="min-w-0 flex-1">
              <p style={{ fontSize: 11, fontWeight: 700, color: c.textSecondary }}>{tr('scan_modal_product')}</p>
              <p className="truncate" style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{product.name}</p>
            </div>
            <span dir="ltr" style={{ padding: '4px 8px', borderRadius: 12, backgroundColor: rgba(HC.orange, 0.1), fontSize: 11, fontWeight: 900, color: HC.orange }}>
              {product.price} SAR
            </span>
          </div>

          <div className="flex items-center justify-between" style={{ marginTop: 16 }}>
            {sectionTitle(Clock, tr('scan_modal_choose_duration'))}
            <span
              style={{ padding: '2px 10px', borderRadius: 16, backgroundColor: rgba(HC.orange, 0.1), border: `1px solid ${rgba(HC.orange, 0.2)}`, fontSize: 13, fontWeight: 900, color: HC.orange }}
            >
              {`1 سنة (${months} شهر)`}
            </span>
          </div>
          <div className="grid grid-cols-3" style={{ marginTop: 8, gap: 8 }}>
            {PRESETS.map((opt) => {
              const selected = opt.months === months
              return (
                <div
                  key={opt.months}
                  className="flex items-center justify-between"
                  style={{
                    aspectRatio: '2.5',
                    padding: '0 12px',
                    borderRadius: 16,
                    backgroundColor: selected ? HC.orange : panel,
                    border: `1px solid ${selected ? HC.orange : line}`,
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, color: selected ? '#FFFFFF' : c.textPrimary }}>{opt.label}</span>
                  {selected ? (
                    <span className="flex items-center justify-center rounded-full" style={{ width: 16, height: 16, backgroundColor: 'rgba(255,255,255,0.2)' }}>
                      <Check style={{ width: 10, height: 10, color: '#FFFFFF' }} />
                    </span>
                  ) : (
                    <span style={{ fontSize: 11, fontWeight: 600, color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>{opt.months}M</span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex items-center" style={{ marginTop: 12, gap: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: c.textSecondary }}>{tr('scan_modal_custom_duration')}</span>
            <div
              className="relative flex items-center justify-center"
              style={{ width: 100, height: 36, backgroundColor: panel, border: `1px solid ${line}`, borderRadius: 12 }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: c.textPrimary }}>{months}</span>
              <span className="absolute" style={{ left: 8, fontSize: 11, fontWeight: 700, color: HC.muted }}>{tr('scan_modal_month')}</span>
            </div>
          </div>

          <Divider height={33} color={divider} />
          {sectionTitle(Calendar, tr('scan_modal_start_date'))}
          <div style={{ marginTop: 8, padding: '10px 14px', backgroundColor: panel, border: `1px solid ${line}`, borderRadius: 16 }}>
            <span dir="ltr" style={{ display: 'block', textAlign: 'start', fontSize: 13, fontWeight: 700, color: c.textPrimary }}>
              {INVOICE_DATE}
            </span>
          </div>
          <div
            className="flex items-center justify-between"
            style={{ marginTop: 12, padding: 10, backgroundColor: rgba(MC.green, 0.1), border: `1px solid ${rgba(MC.green, 0.3)}`, borderRadius: 16 }}
          >
            <div className="flex items-center" style={{ gap: 8 }}>
              <ShieldCheck style={{ width: 16, height: 16, color: MC.green600 }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: MC.green800 }}>{tr('scan_modal_end_date')}</span>
            </div>
            <span dir="ltr" style={{ fontSize: 13, fontWeight: 900, color: MC.green700 }}>{product.warrantyEnd}</span>
          </div>

          <div style={{ marginTop: 16 }}>{sectionTitle(BellRing, tr('warranty_reminder_title'))}</div>
          <div className="flex flex-wrap" style={{ marginTop: 8, gap: 8 }}>
            {reminders.map((r) => {
              const selected = r.days === 30
              return (
                <span
                  key={r.days}
                  className="flex items-center"
                  style={{
                    height: 32,
                    padding: '0 12px',
                    borderRadius: 12,
                    backgroundColor: selected ? HC.orange : c.card,
                    border: `1px solid ${selected ? HC.orange : c.border}`,
                    fontSize: 12,
                    fontWeight: 700,
                    color: selected ? '#FFFFFF' : c.textPrimary,
                  }}
                >
                  {r.label}
                </span>
              )
            })}
          </div>

          <Divider height={33} color={divider} />
          {sectionTitle(FileText, tr('scan_modal_notes'), HC.muted)}
          <div
            style={{
              marginTop: 8,
              minHeight: 72,
              padding: '14px 12px',
              backgroundColor: panel,
              border: `1px solid ${line}`,
              borderRadius: 16,
              fontSize: 11,
              fontWeight: 500,
              color: HC.muted,
              lineHeight: 1.6,
            }}
          >
            {tr('scan_modal_notes_hint')}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center" style={{ padding: 16, backgroundColor: panel, borderTop: `1px solid ${softLine}` }}>
          <div className="flex items-center" style={{ padding: '10px 12px', gap: 4, borderRadius: 16, backgroundColor: rgba(MC.red, 0.1) }}>
            <Trash2 style={{ width: 14, height: 14, color: MC.red }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: MC.red }}>{tr('scan_modal_btn_remove')}</span>
          </div>
          <div
            className="flex flex-1 items-center justify-center"
            style={{
              marginInlineStart: 10,
              padding: '10px 0',
              gap: 6,
              borderRadius: 16,
              background: `linear-gradient(to right, ${HC.orange}, ${MC.amber})`,
              boxShadow: `0 4px 10px ${rgba(HC.orange, 0.2)}`,
            }}
          >
            <Check style={{ width: 16, height: 16, color: '#FFFFFF' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{tr('scan_modal_btn_save')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Misc subcategory picker (bottom sheet over the review step)         */
/* ------------------------------------------------------------------ */

export function MiscCategoryPickerPreview() {
  const { c, global, isDark, lang, tr } = usePreview()
  const subs = REVIEW[lang].subcategories
  const selected = 0
  return (
    <SheetOverlay
      handle={false}
      background={isDark ? '#1C1929' : '#FFFFFF'}
      style={{ paddingBottom: 0 }}
      behind={
        <div className="absolute inset-0 isolate">
          <Scoped colors={global}>
            <ReviewScreen misc />
          </Scoped>
        </div>
      }
    >
      <div className="flex flex-col" style={{ padding: '12px 20px 24px' }}>
        <div className="self-center" style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: isDark ? 'rgba(255,255,255,0.24)' : MC.grey300 }} />
        <div className="flex items-center justify-between" style={{ marginTop: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: isDark ? '#FFFFFF' : '#1C1929' }}>اختر التصنيف الفرعي</span>
          <div className="flex items-center justify-center" style={{ width: 48, height: 48 }}>
            <X style={{ width: 20, height: 20, color: isDark ? '#CAC4D0' : '#49454F' }} />
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <FieldBox background={c.card} border={c.border} radius={14} height={44}>
            <Search style={{ width: 18, height: 18, color: c.textSecondary, flexShrink: 0 }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: c.textSecondary }}>{tr('common_search_hint')}</span>
          </FieldBox>
        </div>
        <div className="grid grid-cols-2" style={{ marginTop: 12, gap: 10 }}>
          {subs.map((name, i) => {
            const isSelected = i === selected
            return (
              <div
                key={name}
                className="flex items-center"
                style={{
                  aspectRatio: '2.8',
                  padding: '0 12px',
                  gap: 8,
                  borderRadius: 12,
                  backgroundColor: isSelected ? rgba('#A855F7', 0.15) : c.card,
                  border: isSelected ? '1.5px solid #A855F7' : `1px solid ${c.border}`,
                }}
              >
                {isSelected ? (
                  <CheckCircle2 style={{ width: 18, height: 18, color: '#8B5CF6', flexShrink: 0 }} />
                ) : (
                  <Circle style={{ width: 18, height: 18, color: isDark ? 'rgba(255,255,255,0.38)' : MC.grey, flexShrink: 0 }} />
                )}
                <span className="truncate" style={{ fontSize: 12, fontWeight: 500, color: isSelected ? '#8B5CF6' : isDark ? '#FFFFFF' : '#1C1929' }}>
                  {name}
                </span>
              </div>
            )
          })}
        </div>
        <div
          className="flex items-center justify-center"
          style={{ marginTop: 24, padding: '14px 0', borderRadius: 12, backgroundColor: '#8B5CF6', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
        >
          <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>تأكيد الاختيار</span>
        </div>
      </div>
    </SheetOverlay>
  )
}
