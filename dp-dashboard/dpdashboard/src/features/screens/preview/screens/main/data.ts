import type { AppLang } from '../../context'

/** Sample API data shown in the previews (what the app would get from the server). */

export interface SampleInvoice {
  number: string
  store: string
  /** `formatDisplayDate` → yyyy/MM/dd */
  date: string
  category: string
  amount: string
  warranty: 'active' | 'expiring_soon' | 'expired' | null
  creator: string
}

export function sampleUser(lang: AppLang) {
  return { name: lang === 'ar' ? 'أسامة الحربي' : 'Osama Alharbi', invoicesCount: 12, invoicesSum: '18,640' }
}

export function sampleInvoices(lang: AppLang): SampleInvoice[] {
  const ar = lang === 'ar'
  return [
    {
      number: '10482',
      store: ar ? 'مكتبة جرير' : 'Jarir Bookstore',
      date: '2026/11/24',
      category: ar ? 'إلكترونيات' : 'Electronics',
      amount: '4,299',
      warranty: 'active',
      creator: ar ? 'أسامة (صاحب الحساب)' : 'Osama (Owner)',
    },
    {
      number: '7731',
      store: ar ? 'إكسترا' : 'eXtra',
      date: '2026/11/12',
      category: ar ? 'أجهزة منزلية' : 'Home Appliances',
      amount: '2,150',
      warranty: 'expiring_soon',
      creator: ar ? 'سارة (الزوجة)' : 'Sara (Wife)',
    },
    {
      number: '3390',
      store: ar ? 'ايكيا' : 'IKEA',
      date: '2026/10/30',
      category: ar ? 'أثاث' : 'Furniture',
      amount: '1,870',
      warranty: 'active',
      creator: ar ? 'أسامة (صاحب الحساب)' : 'Osama (Owner)',
    },
    {
      number: '5524',
      store: ar ? 'هايبر بنده' : 'Hyper Panda',
      date: '2026/10/18',
      category: ar ? 'نثريات' : 'Miscellaneous',
      amount: '386',
      warranty: null,
      creator: ar ? 'خالد (الابن)' : 'Khalid (Son)',
    },
    {
      number: '9012',
      store: ar ? 'الدكان' : 'Aldukan',
      date: '2026/09/05',
      category: ar ? 'إلكترونيات' : 'Electronics',
      amount: '915',
      warranty: 'expired',
      creator: ar ? 'أسامة (صاحب الحساب)' : 'Osama (Owner)',
    },
  ]
}
