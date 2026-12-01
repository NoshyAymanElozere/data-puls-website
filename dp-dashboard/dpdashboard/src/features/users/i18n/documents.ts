import i18n from '@/shared/i18n/i18n'

/**
 * Strings for the user Documents tab. Registered on the shared i18n instance so components use `t()` as usual.
 */
const en = {
  documents: 'Documents',
  documentsCount: 'documents',
  documentTitle: 'Title',
  documentDate: 'Document date',
  documentExpiryDate: 'End date',
  documentDescription: 'Description',
  documentStatus: 'Status',
  documentFile: 'File',
  documentNoExpiry: 'No end date',
  documentDaysLeft: '{{count}} days left',
  documentExpiredDaysAgo: 'Expired {{count}} days ago',
  documentEndsToday: 'Ends today',
  documentNoFile: 'No file attached',
  documentOpenFile: 'Open / download file',
  documentUploadedBy: 'Uploaded by',
  documentCategory: 'Category',
  searchDocuments: 'Search documents...',
  noDocumentsFound: 'No documents found',
  loadingDocuments: 'Loading documents...',
  includeFamilyDocuments: 'Include family members’ documents',
  deleteDocument: 'Delete document',
  deleteDocumentConfirmation: 'Are you sure you want to delete this document and its file? This action cannot be undone.',
  documentDeleted: 'Document deleted successfully',
  documentDeleteFailed: 'Failed to delete the document',
}

const ar: typeof en = {
  documents: 'الوثائق',
  documentsCount: 'وثيقة',
  documentTitle: 'العنوان',
  documentDate: 'تاريخ الوثيقة',
  documentExpiryDate: 'تاريخ نهاية الوثيقة',
  documentDescription: 'الوصف',
  documentStatus: 'الحالة',
  documentFile: 'المستند',
  documentNoExpiry: 'بدون تاريخ نهاية',
  documentDaysLeft: 'متبقي {{count}} يوم',
  documentExpiredDaysAgo: 'منتهية منذ {{count}} يوم',
  documentEndsToday: 'تنتهي اليوم',
  documentNoFile: 'لا يوجد ملف مرفق',
  documentOpenFile: 'فتح / تحميل الملف',
  documentUploadedBy: 'رفعها',
  documentCategory: 'التصنيف',
  searchDocuments: 'ابحث في الوثائق...',
  noDocumentsFound: 'لا توجد وثائق',
  loadingDocuments: 'جاري تحميل الوثائق...',
  includeFamilyDocuments: 'تضمين وثائق أفراد العائلة',
  deleteDocument: 'حذف الوثيقة',
  deleteDocumentConfirmation: 'هل أنت متأكد من حذف هذه الوثيقة وملفها؟ لا يمكن التراجع عن هذا الإجراء.',
  documentDeleted: 'تم حذف الوثيقة بنجاح',
  documentDeleteFailed: 'تعذر حذف الوثيقة',
}

i18n.addResourceBundle('en', 'translation', en, true, false)
i18n.addResourceBundle('ar', 'translation', ar, true, false)
