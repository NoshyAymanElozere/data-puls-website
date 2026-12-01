import {
  Baby,
  Briefcase,
  Car,
  Check,
  Coffee,
  CreditCard,
  FileText,
  FolderPlus,
  Gift,
  GraduationCap,
  HeartPulse,
  House,
  Layers,
  PenLine,
  Pencil,
  Plane,
  Plug,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sofa,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Tv,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { alpha, usePreview } from '../../context'
import { Fa, PhoneScreen } from '../../shared'
import { CategoriesHeader, ForwardChevron, Ic, M, fill, useL } from './common'

const FLAME = '#F96D11'

interface SampleCategory {
  name: string
  description: string
  /** FA name (`fa-solid fa-x`) or a lucide icon. */
  fa?: string
  lucide?: LucideIcon
  color: string
  invoices: number
  isDefault: boolean
  isMisc?: boolean
  subcategories?: number
}

function useSampleCategories(): SampleCategory[] {
  const l = useL()
  return [
    {
      name: l('النثريات', 'Miscellaneous'),
      description: l('المصروفات اليومية المتنوعة، المطاعم، البقالة والمواصلات', 'Daily expenses: restaurants, groceries and transport'),
      fa: 'receipt',
      color: '#6366F1',
      invoices: 0,
      isDefault: true,
      isMisc: true,
      subcategories: 14,
    },
    {
      name: l('إلكترونيات', 'Electronics'),
      description: l('الهواتف، الحواسيب، الأجهزة الصوتية، الكاميرات', 'Phones, computers, audio devices, cameras'),
      fa: 'laptop',
      color: '#3B82F6',
      invoices: 3,
      isDefault: true,
    },
    {
      name: l('أجهزة منزلية', 'Home Appliances'),
      description: l('أجهزة المطبخ، الثلاجات، الغسالات، أجهزة التكييف', 'Kitchen appliances, fridges, washers, air conditioners'),
      fa: 'tag',
      color: '#EC4899',
      invoices: 5,
      isDefault: true,
    },
    {
      name: l('أثاث', 'Furniture'),
      description: l('الأثاث المنزلي والمكتبي، الإضاءة، الديكور', 'Home and office furniture, lighting, decor'),
      fa: 'couch',
      color: '#8B5CF6',
      invoices: 2,
      isDefault: true,
    },
    {
      name: l('مركبات وقطع غيار', 'Vehicles & Parts'),
      description: l('شراء السيارات، قطع الغيار، الإطارات، البطاريات', 'Cars, spare parts, tyres, batteries'),
      fa: 'car',
      color: '#F59E0B',
      invoices: 1,
      isDefault: true,
    },
    {
      name: l('أقساط المنزل', 'Home Installments'),
      description: l('أقساط التمويل العقاري والصيانة الدورية', 'Mortgage installments and routine maintenance'),
      lucide: House,
      color: '#10B981',
      invoices: 4,
      isDefault: false,
    },
  ]
}

/** Small rounded chip ("Default" / "Custom"). */
function Chip({ text, color, bg, border }: { text: string; color: string; bg: string; border?: string }) {
  return (
    <span
      className="shrink-0"
      style={{
        padding: '2px 8px',
        borderRadius: 12,
        backgroundColor: bg,
        border: border ? `1px solid ${border}` : undefined,
        fontSize: 10,
        fontWeight: 700,
        color,
        lineHeight: 1.4,
      }}
    >
      {text}
    </span>
  )
}

/** `CategoryCardItem`. */
function CategoryCardItem({ cat }: { cat: SampleCategory }) {
  const { c, isDark, tr } = usePreview()
  const defaultChip = (
    <Chip
      text={tr('categories_card_default')}
      color={c.textSecondary}
      bg={isDark ? 'rgba(255,255,255,0.08)' : M.grey100}
      border={isDark ? 'rgba(255,255,255,0.1)' : M.grey300}
    />
  )
  return (
    <div
      className="flex items-center"
      style={{
        padding: 14,
        backgroundColor: c.card,
        borderRadius: 20,
        border: `1px solid ${c.border}`,
        boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
      }}
    >
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: alpha(cat.color, 0.15) }}
      >
        {cat.fa ? <Fa name={cat.fa} size={22} color={cat.color} /> : cat.lucide && <Ic icon={cat.lucide} size={22} color={cat.color} />}
      </div>
      <div className="min-w-0 flex-1" style={{ marginInlineStart: 12 }}>
        <div className="flex flex-wrap items-center" style={{ columnGap: 8, rowGap: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{cat.name}</span>
          {cat.isMisc && !!cat.subcategories && (
            <Chip
              text={fill(tr('categories_card_subcategories'), cat.subcategories)}
              color={M.purple}
              bg={alpha(M.purple, 0.1)}
              border={alpha(M.purple, 0.2)}
            />
          )}
        </div>
        <p className="truncate" style={{ marginTop: 4, fontSize: 11, fontWeight: 400, color: c.textSecondary }}>
          {cat.description}
        </p>
        <div className="flex items-center" style={{ marginTop: 4, gap: 4 }}>
          <Ic icon={FileText} size={12} color={M.amber700} />
          <span style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>
            {fill(tr('categories_card_registered_invoices'), cat.invoices)}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end" style={{ marginInlineStart: 8 }}>
        {cat.isMisc ? (
          <>
            {defaultChip}
            <div
              className="flex items-center"
              style={{
                marginTop: 6,
                padding: '5px 10px',
                gap: 4,
                borderRadius: 12,
                backgroundColor: alpha(M.purple, 0.1),
                border: `1px solid ${alpha(M.purple, 0.2)}`,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: M.purple }}>{tr('categories_card_view_subcategories')}</span>
              <ForwardChevron size={14} color={M.purple} />
            </div>
          </>
        ) : cat.isDefault ? (
          defaultChip
        ) : (
          <div className="flex items-center" style={{ gap: 4 }}>
            <Chip text={tr('categories_card_custom')} color={M.purple} bg={alpha(M.purple, 0.1)} />
            <span style={{ padding: 4 }}>
              <Ic icon={PenLine} size={16} color={M.purple} />
            </span>
            <span style={{ padding: 4 }}>
              <Ic icon={Trash2} size={16} color={M.red400} />
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/** `lib/views/categories_management/categories_management_view.dart`. */
export function CategoriesManagementPreview() {
  const { c } = usePreview()
  const categories = useSampleCategories()
  const misc = categories.find((cat) => cat.isMisc)
  return (
    <PhoneScreen>
      <CategoriesHeader icon={Layers} title="إدارة التصنيفات" subtitle="عرض وتخصيص أقسام الفواتير وفروعها" />
      <div style={{ padding: '12px 16px 24px' }}>
        {/* CategoriesHeaderBanner */}
        <div
          style={{
            padding: 16,
            borderRadius: 24,
            background: 'linear-gradient(to right, #291B4E, #20143A, #1A1230)',
            border: `1px solid ${alpha(M.purple, 0.3)}`,
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          }}
        >
          <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>هيكلية التصنيفات</p>
          <p style={{ marginTop: 6, fontSize: 11, fontWeight: 400, color: alpha(M.purple100, 0.8), lineHeight: 1.5 }}>
            قسم "النثريات" هو القسم الوحيد المخصص لاحتواء تصنيفات فرعية لتنظيم المصروفات والاستهلاكات اليومية.
          </p>
          <div className="flex flex-wrap" style={{ marginTop: 12, gap: 8 }}>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: 20,
                backgroundColor: alpha(M.purple, 0.3),
                border: `1px solid ${alpha(M.purple300, 0.3)}`,
                fontSize: 10,
                fontWeight: 700,
                color: M.purple100,
              }}
            >
              {categories.length} قسم أساسي
            </span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: 20,
                backgroundColor: alpha(M.indigo, 0.3),
                border: `1px solid ${alpha(M.indigo300, 0.3)}`,
                fontSize: 10,
                fontWeight: 700,
                color: M.indigo100,
              }}
            >
              {misc?.subcategories ?? 0} تصنيف فرعي للنثريات
            </span>
          </div>
        </div>
        <div style={{ height: 16 }} />

        {/* search */}
        <div
          className="flex items-center"
          style={{ padding: '0 12px', gap: 8, backgroundColor: c.card, borderRadius: 16, border: `1px solid ${c.border}` }}
        >
          <Ic icon={Search} size={18} color={c.textSecondary} />
          <span className="min-w-0 flex-1 truncate" style={{ padding: '14px 0', fontSize: 11, fontWeight: 400, color: c.textSecondary }}>
            البحث في الأقسام والتصنيفات الفرعية (مثال: النثريات، بقالة، سيارة...)
          </span>
        </div>
        <div style={{ height: 16 }} />

        <div className="flex items-center justify-between">
          <div className="flex items-center" style={{ gap: 6 }}>
            <Ic icon={Layers} size={16} color={M.purple} />
            <span style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>قائمة الأقسام الرئيسية والأقسام الفرعية</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: c.textSecondary }}>{categories.length} قسم</span>
        </div>
        <div style={{ height: 12 }} />

        <div className="flex flex-col" style={{ gap: 10 }}>
          {categories.map((cat) => (
            <CategoryCardItem key={cat.name} cat={cat} />
          ))}
        </div>
        <div style={{ height: 20 }} />

        <div
          className="flex items-center justify-center"
          style={{ padding: '14px 0', gap: 8, borderRadius: 16, backgroundColor: FLAME, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
        >
          <Ic icon={Plus} size={18} color="#FFFFFF" />
          <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>إضافة تصنيف رئيسي جديد</span>
        </div>
      </div>
    </PhoneScreen>
  )
}

/** `CategoryIconHelper.iconMap` in order. */
const ICON_GRID: LucideIcon[] = [
  House,
  Car,
  CreditCard,
  Tv,
  Plug,
  Sofa,
  Wrench,
  GraduationCap,
  Baby,
  HeartPulse,
  Plane,
  ShoppingBag,
  Utensils,
  Gift,
  ShieldCheck,
  Smartphone,
  Briefcase,
  Zap,
  Tag,
  Layers,
  Sparkles,
  Coffee,
  Pencil,
  Store,
]
const SELECTED_ICON = Tag

const COLOR_PRESETS = [
  '#8B5CF6',
  '#F59E0B',
  '#3B82F6',
  '#EF4444',
  '#10B981',
  '#EC4899',
  '#6366F1',
  '#06B6D4',
  '#F43F5E',
  '#14B8A6',
  '#F97316',
  '#64748B',
]
const SELECTED_COLOR = '#8B5CF6'

/** Filled form field of the add category form (hint only). */
function FormField({ hint }: { hint: string }) {
  const { c } = usePreview()
  return (
    <div
      className="truncate"
      style={{
        padding: 12,
        minHeight: 48,
        backgroundColor: c.background,
        border: `1px solid ${c.border}`,
        borderRadius: 14,
        fontSize: 12,
        fontWeight: 400,
        color: c.textSecondary,
        lineHeight: '22px',
      }}
    >
      {hint}
    </div>
  )
}

/** `lib/views/categories_management/add_category_form_view.dart` (new main category). */
export function AddCategoryPreview() {
  const { c } = usePreview()
  const label = { fontSize: 13, fontWeight: 700, color: c.textPrimary } as const
  return (
    <PhoneScreen>
      <CategoriesHeader icon={FolderPlus} title="إضافة تصنيف جديد" subtitle="إدخال وتخصيص بيانات القسم" />
      <div style={{ padding: '12px 16px' }}>
        <div style={{ padding: 16, backgroundColor: c.card, borderRadius: 24, border: `1px solid ${c.border}` }}>
          <p style={label}>اسم التصنيف الأساسي *</p>
          <div style={{ height: 6 }} />
          <FormField hint="مثال: النثريات، المنزل، السيارة، أقساط..." />
          <div style={{ height: 16 }} />

          <p style={label}>الوصف أو الملاحظات (اختياري)</p>
          <div style={{ height: 6 }} />
          <FormField hint="توضيح نوعية المصروفات والمشتريات التابعة لهذا القسم" />
          <div style={{ height: 30 }} />

          <p style={label}>اختر أيقونة التصنيف:</p>
          <div style={{ height: 8 }} />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {ICON_GRID.map((Icon, i) => {
              const selected = Icon === SELECTED_ICON
              return (
                <div
                  key={i}
                  className="flex items-center justify-center"
                  style={{
                    aspectRatio: '1',
                    borderRadius: 12,
                    backgroundColor: selected ? M.purple : c.background,
                    border: `1px solid ${selected ? M.purple : c.border}`,
                  }}
                >
                  <Ic icon={Icon} size={20} color={selected ? '#FFFFFF' : c.textPrimary} />
                </div>
              )
            })}
          </div>
          <div style={{ height: 20 }} />

          <p style={label}>اختر لون التصنيف المميز:</p>
          <div style={{ height: 8 }} />
          <div className="flex flex-wrap" style={{ gap: 10 }}>
            {COLOR_PRESETS.map((hex) => {
              const selected = hex === SELECTED_COLOR
              return (
                <div
                  key={hex}
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 34,
                    height: 34,
                    backgroundColor: hex,
                    border: `2px solid ${selected ? '#FFFFFF' : 'transparent'}`,
                    boxShadow: selected ? `0 0 8px 2px ${alpha(hex, 0.5)}` : undefined,
                  }}
                >
                  {selected && <Ic icon={Check} size={18} color="#FFFFFF" />}
                </div>
              )
            })}
          </div>
          <div style={{ height: 28 }} />

          <div
            className="flex items-center justify-center"
            style={{ padding: '14px 0', borderRadius: 16, backgroundColor: FLAME, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>حفظ التصنيف الجديد</span>
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}

/** `lib/views/misc_subcategories/misc_subcategories_view.dart`. */
export function MiscSubcategoriesPreview() {
  const { c } = usePreview()
  const l = useL()
  const subs = l(
    ['مطاعم وأغذية', 'بقالة', 'مواصلات ووقود', 'خدمات مرافق', 'صحة وعلاج', 'عناية شخصية', 'مستلزمات منزلية', 'ملابس', 'ترفيه'],
    ['Restaurants & Food', 'Groceries', 'Transport & Fuel', 'Utilities', 'Health & Medical', 'Personal Care', 'Household Supplies', 'Clothing', 'Entertainment'],
  )
  return (
    <PhoneScreen>
      <CategoriesHeader icon={ShoppingBag} title="أقسام النثريات" subtitle="إدارة وتخصيص الفروع التابعة لقسم النثريات" />
      <div style={{ padding: '12px 16px 24px' }}>
        <div
          className="flex items-center"
          style={{ padding: '0 12px', backgroundColor: c.card, borderRadius: 14, border: `1px solid ${c.border}` }}
        >
          <div className="flex shrink-0 justify-center" style={{ width: 48 }}>
            <Ic icon={Search} size={16} color="#736A86" />
          </div>
          <span style={{ padding: '14px 0', fontSize: 11, fontWeight: 400, color: c.textSecondary }}>بحث في الأقسام الفرعية...</span>
        </div>
        <div style={{ height: 12 }} />

        <div className="overflow-hidden" style={{ backgroundColor: c.card, borderRadius: 20, border: `1px solid ${c.border}` }}>
          {subs.map((sub, i) => (
            <div key={sub} style={{ borderTop: i > 0 ? `1px solid ${c.border}` : undefined }}>
              <div className="flex items-center justify-between" style={{ padding: '12px 14px' }}>
                <div className="flex items-center" style={{ gap: 12 }}>
                  <div
                    className="flex shrink-0 items-center justify-center"
                    style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: alpha(M.purple, 0.1) }}
                  >
                    <Ic icon={Tag} size={18} color={M.purple} />
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{sub}</p>
                    <div className="flex items-center" style={{ marginTop: 2, gap: 4 }}>
                      <Ic icon={FileText} size={11} color={M.amber700} />
                      <span style={{ fontSize: 10, fontWeight: 700, color: c.textSecondary }}>لا توجد فواتير</span>
                    </div>
                  </div>
                </div>
                <span style={{ padding: 4 }}>
                  <Ic icon={Trash2} size={18} color={M.grey400} />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />

        <div
          className="flex items-center justify-center"
          style={{ padding: '14px 0', gap: 8, borderRadius: 16, backgroundColor: M.purple, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
        >
          <Ic icon={Plus} size={18} color="#FFFFFF" />
          <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>إضافة قسم فرعي جديد</span>
        </div>
      </div>
    </PhoneScreen>
  )
}
