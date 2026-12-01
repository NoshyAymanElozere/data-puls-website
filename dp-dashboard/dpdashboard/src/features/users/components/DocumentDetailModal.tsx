import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
  Calendar,
  CalendarX2,
  Clock,
  Download,
  FileText,
  Maximize2,
  Tag,
  User as UserIcon,
  X,
} from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/components/dialog'
import { Avatar } from '@/shared/components/misc'
import { resolveMediaUrl } from '@/shared/utils/media-url'
import { useUserDocumentDetail } from '../api/useUserDocuments'
import type { UserDocument } from '../types/documents'
import { formatFileSize } from '../utils/invoiceAttachment'
import { DocumentStatusBadge, documentCategoryName, useDocumentRemainingText } from './documentStatus'

interface DocumentDetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: number | null | undefined
  documentItem: UserDocument | null
}

function InfoTile({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: React.ReactNode
  icon: typeof Calendar
}) {
  return (
    <div className="bg-muted/40 border border-border/50 rounded-2xl p-3.5 min-w-0">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-1.5">
        <Icon className="h-3 w-3" /> {label}
      </span>
      <div className="text-xs font-bold text-foreground break-words">{value}</div>
    </div>
  )
}

export function DocumentDetailModal({ open, onOpenChange, userId, documentItem }: DocumentDetailModalProps) {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const [isImageZoomed, setIsImageZoomed] = useState(false)
  const remainingText = useDocumentRemainingText()

  const { data: fullDetail } = useUserDocumentDetail(
    open ? userId : null,
    open && documentItem ? documentItem.id : null
  )

  const doc = fullDetail ?? documentItem
  if (!doc) return null

  const file = doc.file
  const imageUrl = file?.is_image ? resolveMediaUrl(file.url) : null
  const category = documentCategoryName(doc.category, isRtl)
  const subcategory = documentCategoryName(doc.subcategory, isRtl)

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent size="xl" className="max-h-[90vh] overflow-y-auto p-0">
          <div dir={isRtl ? 'rtl' : 'ltr'} className="p-6 space-y-6">
            <DialogHeader className="p-0 border-b border-border/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-main/10 text-main border border-main/20 shadow-xs shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-xl font-black text-foreground break-words">{doc.title}</DialogTitle>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <DocumentStatusBadge document={doc} />
                    <span className="text-[11px] font-semibold text-muted-foreground">{remainingText(doc)}</span>
                  </div>
                </div>
              </div>
            </DialogHeader>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* File */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t('documentFile')}</h4>
                {imageUrl ? (
                  <button
                    type="button"
                    onClick={() => setIsImageZoomed(true)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-border/60 bg-muted/20 cursor-zoom-in"
                  >
                    <img src={imageUrl} alt={doc.title} className="w-full aspect-3/4 object-cover" />
                    <span className="absolute bottom-2 end-2 inline-flex items-center justify-center h-8 w-8 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                ) : file ? (
                  <div className="rounded-2xl border border-border/60 bg-muted/20 p-4 flex flex-col items-center text-center gap-3">
                    <div className="h-14 w-14 rounded-2xl bg-main/10 text-main flex items-center justify-center">
                      <FileText className="h-7 w-7" />
                    </div>
                    <div className="min-w-0 w-full">
                      <p className="text-xs font-bold text-foreground truncate" title={file.name}>
                        {file.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-border/70 bg-muted/20 aspect-3/4 flex flex-col items-center justify-center text-center p-4 text-muted-foreground">
                    <FileText className="h-8 w-8 mb-2 opacity-40" />
                    <span className="text-xs font-semibold">{t('documentNoFile')}</span>
                  </div>
                )}
                {file && (
                  <a
                    href={resolveMediaUrl(file.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 h-10 rounded-xl bg-main text-white text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    <Download className="h-4 w-4" />
                    {t('documentOpenFile')}
                  </a>
                )}
              </div>

              {/* Details */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InfoTile icon={Calendar} label={t('documentDate')} value={doc.document_date} />
                  <InfoTile
                    icon={CalendarX2}
                    label={t('documentExpiryDate')}
                    value={doc.expiry_date ?? t('documentNoExpiry')}
                  />
                  <InfoTile
                    icon={Tag}
                    label={t('documentCategory')}
                    value={category ? (subcategory ? `${category} / ${subcategory}` : category) : '—'}
                  />
                  <InfoTile icon={Clock} label={t('documentStatus')} value={remainingText(doc)} />
                </div>

                <div className="bg-muted/40 border border-border/50 rounded-2xl p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1.5">
                    {t('documentDescription')}
                  </span>
                  <p className="text-sm text-foreground whitespace-pre-line break-words">
                    {doc.description || <span className="text-muted-foreground">—</span>}
                  </p>
                </div>

                {doc.creator && (
                  <div className="flex items-center gap-3 bg-muted/40 border border-border/50 rounded-2xl p-3.5">
                    <Avatar
                      src={resolveMediaUrl(doc.creator.avatar_url)}
                      alt={doc.creator.name}
                      className="h-10 w-10 rounded-xl"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                        <UserIcon className="h-3 w-3" /> {t('documentUploadedBy')}
                      </span>
                      <p className="text-xs font-bold text-foreground truncate">{doc.creator.name}</p>
                    </div>
                    {doc.created_at && (
                      <span className="ms-auto text-[11px] text-muted-foreground whitespace-nowrap">{doc.created_at}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Fullscreen image preview, above the detail dialog */}
      <DialogPrimitive.Root open={isImageZoomed && !!imageUrl} onOpenChange={setIsImageZoomed}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md" />
          <DialogPrimitive.Content className="fixed inset-0 z-[101] flex items-center justify-center p-4 outline-none">
            <DialogPrimitive.Title className="sr-only">{doc.title}</DialogPrimitive.Title>
            {imageUrl && (
              <img src={imageUrl} alt={doc.title} className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl" />
            )}
            <DialogPrimitive.Close className="absolute top-4 end-4 h-10 w-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer">
              <X className="h-5 w-5" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  )
}
