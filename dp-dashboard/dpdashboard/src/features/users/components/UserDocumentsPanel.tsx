import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar, CalendarX2, Eye, FileText, Search, Tag, Trash2, Users2, X } from 'lucide-react'
import { Button } from '@/shared/components/button'
import ModalStatus from '@/shared/components/modal-status'
import { cn } from '@/shared/utils/utils'
import { resolveMediaUrl } from '@/shared/utils/media-url'
import { useDeleteUserDocument, useUserDocuments } from '../api/useUserDocuments'
import type { UserDocument } from '../types/documents'
import { DocumentDetailModal } from './DocumentDetailModal'
import { DocumentStatusBadge, documentCategoryName, useDocumentRemainingText } from './documentStatus'

interface UserDocumentsPanelProps {
  userId: number | null | undefined
  showFamilyFilter?: boolean
}

export function UserDocumentsPanel({ userId, showFamilyFilter = true }: UserDocumentsPanelProps) {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const remainingText = useDocumentRemainingText()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [includeFamily, setIncludeFamily] = useState(false)
  const [selected, setSelected] = useState<UserDocument | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [deleting, setDeleting] = useState<UserDocument | null>(null)

  const { data: paginated, isLoading } = useUserDocuments(userId, page, search, 10, includeFamily)
  const deleteMutation = useDeleteUserDocument(userId)

  const documents = paginated?.data ?? []
  const meta = paginated?.meta
  const totalCount = meta?.total ?? documents.length

  const openDetail = (doc: UserDocument) => {
    setSelected(doc)
    setIsDetailOpen(true)
  }

  const handleDelete = () => {
    if (!deleting) return
    deleteMutation.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
  }

  return (
    <div className="space-y-4 min-w-0" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Search & filter header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-muted/20 p-2.5 rounded-2xl border border-border/50">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder={t('searchDocuments')}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="w-full h-10 pl-9 pr-9 rounded-xl border border-border/60 bg-card text-xs font-semibold placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-main/20 focus:border-main transition-all shadow-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setPage(1)
                }}
                className="absolute right-2.5 rtl:right-auto rtl:left-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {showFamilyFilter && (
            <label
              className={cn(
                'flex items-center gap-2 h-10 px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-all select-none shadow-xs',
                includeFamily
                  ? 'bg-main/10 border-main/40 text-main font-black'
                  : 'bg-card border-border/60 text-muted-foreground hover:bg-muted/40 hover:text-foreground'
              )}
            >
              <input
                type="checkbox"
                checked={includeFamily}
                onChange={(e) => {
                  setIncludeFamily(e.target.checked)
                  setPage(1)
                }}
                className="h-4 w-4 rounded border-border text-main focus:ring-main"
              />
              <Users2 className="h-3.5 w-3.5" />
              <span>{t('includeFamilyDocuments')}</span>
            </label>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-border/60 bg-card text-xs font-bold text-muted-foreground shadow-xs self-end sm:self-center">
          <FileText className="h-3.5 w-3.5 text-main" />
          <span>
            {totalCount} {t('documentsCount')}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border/60 overflow-hidden bg-card shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start border-collapse">
            <thead className="bg-muted/50 border-b border-border/60 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3.5 text-start whitespace-nowrap min-w-[200px]">{t('documentTitle')}</th>
                <th className="px-3.5 py-3.5 text-start whitespace-nowrap min-w-[130px]">{t('documentCategory')}</th>
                <th className="px-3.5 py-3.5 text-start whitespace-nowrap min-w-[110px]">{t('documentDate')}</th>
                <th className="px-3.5 py-3.5 text-start whitespace-nowrap min-w-[130px]">{t('documentExpiryDate')}</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap min-w-[110px]">{t('documentStatus')}</th>
                <th className="px-3.5 py-3.5 text-start whitespace-nowrap min-w-[180px]">{t('documentDescription')}</th>
                <th className="px-4 py-3.5 text-center whitespace-nowrap min-w-[100px]">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-main border-t-transparent" />
                      <span className="text-xs font-semibold text-muted-foreground">{t('loadingDocuments')}</span>
                    </div>
                  </td>
                </tr>
              ) : documents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <FileText className="h-8 w-8 opacity-30" />
                      <span className="text-sm font-semibold">{t('noDocumentsFound')}</span>
                    </div>
                  </td>
                </tr>
              ) : (
                documents.map((doc) => {
                  const category = documentCategoryName(doc.category, isRtl)
                  const subcategory = documentCategoryName(doc.subcategory, isRtl)
                  return (
                    <tr
                      key={doc.id}
                      className="hover:bg-muted/30 transition-colors group cursor-pointer"
                      onClick={() => openDetail(doc)}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {doc.file?.is_image ? (
                            <img
                              src={resolveMediaUrl(doc.file.url)}
                              alt={doc.title}
                              className="h-10 w-10 rounded-xl object-cover border border-border/60 shadow-xs shrink-0"
                            />
                          ) : (
                            <div
                              className="h-10 w-10 rounded-xl bg-main/10 text-main border border-main/20 flex items-center justify-center shrink-0 shadow-xs"
                              title={doc.file?.name}
                            >
                              <FileText className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <span className="font-black text-foreground text-xs block truncate max-w-[220px] group-hover:text-main transition-colors">
                              {doc.title}
                            </span>
                            {doc.creator?.name && (
                              <span className="block text-[10px] text-muted-foreground font-normal truncate max-w-[200px]">
                                {doc.creator.name}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-3.5 py-3.5 whitespace-nowrap">
                        {category ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                            <Tag className="h-3 w-3 opacity-70" />
                            <span>{subcategory ? `${category} / ${subcategory}` : category}</span>
                          </span>
                        ) : (
                          <span className="text-muted-foreground/40 font-medium">—</span>
                        )}
                      </td>

                      <td className="px-3.5 py-3.5 text-muted-foreground whitespace-nowrap font-medium">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Calendar className="h-3.5 w-3.5 opacity-60 shrink-0" />
                          <span>{doc.document_date}</span>
                        </div>
                      </td>

                      <td className="px-3.5 py-3.5 whitespace-nowrap">
                        {doc.expiry_date ? (
                          <div className="text-xs">
                            <div className="flex items-center gap-1.5 font-medium text-muted-foreground">
                              <CalendarX2 className="h-3.5 w-3.5 opacity-60 shrink-0" />
                              <span>{doc.expiry_date}</span>
                            </div>
                            <span className="block text-[10px] text-muted-foreground/80 mt-0.5">{remainingText(doc)}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground/60 text-xs font-medium">{t('documentNoExpiry')}</span>
                        )}
                      </td>

                      <td className="px-3 py-3.5 text-center whitespace-nowrap">
                        <DocumentStatusBadge document={doc} />
                      </td>

                      <td className="px-3.5 py-3.5 text-muted-foreground">
                        <span className="block truncate max-w-[240px]" title={doc.description ?? undefined}>
                          {doc.description || '—'}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(doc)}
                            className="h-8 px-2.5 rounded-lg text-xs font-bold text-main hover:bg-main/10 gap-1 cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{t('view')}</span>
                          </Button>
                          <button
                            type="button"
                            onClick={() => setDeleting(doc)}
                            title={t('deleteDocument')}
                            className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {meta && meta.last_page > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border/50 bg-muted/20">
            <span className="text-xs text-muted-foreground font-semibold">
              {isRtl
                ? `الصفحة ${meta.current_page} من ${meta.last_page}`
                : `Page ${meta.current_page} of ${meta.last_page}`}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-8 px-3 rounded-lg text-xs font-bold"
              >
                {isRtl ? 'السابق' : 'Previous'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= meta.last_page}
                onClick={() => setPage((p) => p + 1)}
                className="h-8 px-3 rounded-lg text-xs font-bold"
              >
                {isRtl ? 'التالي' : 'Next'}
              </Button>
            </div>
          </div>
        )}
      </div>

      <DocumentDetailModal
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        userId={userId}
        documentItem={selected}
      />

      <ModalStatus
        open={!!deleting}
        onOpenChange={(v) => !v && setDeleting(null)}
        title={t('deleteDocument')}
        description={t('deleteDocumentConfirmation')}
        agreeLabel={t('delete')}
        cancelLabel={t('cancel')}
        onAgreeButtonClick={handleDelete}
        onCancelButtonClick={() => setDeleting(null)}
        loading={deleteMutation.isPending}
        type="delete"
      />
    </div>
  )
}
