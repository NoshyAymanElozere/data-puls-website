import type { ComponentType } from 'react'
import {
  InvoiceSourcePickerPreview,
  MiscCategoryPickerPreview,
  ScannerProcessingPreview,
  ScannerReviewPreview,
  ScannerUploadPreview,
  WarrantyEditorPreview,
} from './scanner/scannerScreens'
import { AddFamilyMemberPreview, FamilyPreview } from './scanner/familyScreens'
import { FamilyReportsPreview } from './scanner/reportsScreen'

export const scannerPreviews: Record<string, ComponentType> = {
  scanner_upload: ScannerUploadPreview,
  invoice_source_picker: InvoiceSourcePickerPreview,
  scanner_processing: ScannerProcessingPreview,
  scanner_review: ScannerReviewPreview,
  warranty_editor: WarrantyEditorPreview,
  misc_category_picker: MiscCategoryPickerPreview,
  family: FamilyPreview,
  add_family_member: AddFamilyMemberPreview,
  family_reports: FamilyReportsPreview,
}
