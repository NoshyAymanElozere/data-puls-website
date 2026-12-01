export type DocumentStatus = 'active' | 'expiring_soon' | 'expired' | 'none'

export interface DocumentCategory {
  id: number
  name: { en: string; ar: string } | string
}

export interface DocumentFile {
  url: string
  name: string
  mime_type: string | null
  size: number
  is_image: boolean
}

export interface DocumentCreator {
  id: number
  name: string
  avatar_url?: string | null
}

export interface UserDocument {
  id: number
  title: string
  description: string | null
  document_date: string
  expiry_date: string | null
  /** Days until the end date; negative once expired, null when there is no end date. */
  days_remaining: number | null
  status: DocumentStatus
  status_label: string
  category_id: number | null
  subcategory_id: number | null
  category?: DocumentCategory | null
  subcategory?: DocumentCategory | null
  file: DocumentFile | null
  creator?: DocumentCreator | null
  created_at?: string
  updated_at?: string
}
