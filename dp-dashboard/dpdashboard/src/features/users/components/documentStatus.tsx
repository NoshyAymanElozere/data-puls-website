import { useTranslation } from 'react-i18next'
import { AlertTriangle, CheckCircle2, Infinity as InfinityIcon, XCircle } from 'lucide-react'
import { cn } from '@/shared/utils/utils'
import type { DocumentCategory, UserDocument } from '../types/documents'
import '../i18n/documents'

const STATUS_STYLES: Record<UserDocument['status'], { className: string; Icon: typeof CheckCircle2 }> = {
  active: {
    className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    Icon: CheckCircle2,
  },
  expiring_soon: {
    className: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    Icon: AlertTriangle,
  },
  expired: {
    className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    Icon: XCircle,
  },
  none: {
    className: 'bg-muted text-muted-foreground border-border/60',
    Icon: InfinityIcon,
  },
}

export function DocumentStatusBadge({
  document,
  className,
}: {
  document: Pick<UserDocument, 'status' | 'status_label'>
  className?: string
}) {
  const { className: tone, Icon } = STATUS_STYLES[document.status] ?? STATUS_STYLES.none
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-bold whitespace-nowrap',
        tone,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {document.status_label}
    </span>
  )
}

/** "12 days left" / "Expired 3 days ago" / "No end date". */
export function useDocumentRemainingText() {
  const { t } = useTranslation()
  return (document: Pick<UserDocument, 'days_remaining' | 'expiry_date'>) => {
    if (document.expiry_date == null || document.days_remaining == null) return t('documentNoExpiry')
    if (document.days_remaining === 0) return t('documentEndsToday')
    return document.days_remaining > 0
      ? t('documentDaysLeft', { count: document.days_remaining })
      : t('documentExpiredDaysAgo', { count: Math.abs(document.days_remaining) })
  }
}

export function documentCategoryName(cat: DocumentCategory | null | undefined, isRtl: boolean) {
  if (!cat) return null
  if (typeof cat.name === 'string') return cat.name
  return isRtl ? cat.name.ar || cat.name.en : cat.name.en || cat.name.ar
}
