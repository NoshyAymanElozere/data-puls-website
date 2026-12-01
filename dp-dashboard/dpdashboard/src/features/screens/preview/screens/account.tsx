import type { ComponentType } from 'react'
import { ChangePhoneOtpPreview, ProfileEditPreview, ProfilePreview } from './account/profile'
import { AddCategoryPreview, CategoriesManagementPreview, MiscSubcategoriesPreview } from './account/categories'
import { PackagesPreview, PaymentPreview, SubscriptionPreview } from './account/subscription'
import { ContactUsPreview, PrivacyPolicyPreview, SettingsPreview, TermsConditionsPreview } from './account/misc'

/** My Account tab and the screens opened from it (`lib/views/profile`, settings, categories, subscription, …). */
export const accountPreviews: Record<string, ComponentType> = {
  profile: ProfilePreview,
  profile_edit: ProfileEditPreview,
  change_phone_otp: ChangePhoneOtpPreview,
  settings: SettingsPreview,
  categories_management: CategoriesManagementPreview,
  add_category: AddCategoryPreview,
  misc_subcategories: MiscSubcategoriesPreview,
  subscription: SubscriptionPreview,
  packages: PackagesPreview,
  payment: PaymentPreview,
  contact_us: ContactUsPreview,
  privacy_policy: PrivacyPolicyPreview,
  terms_conditions: TermsConditionsPreview,
}
