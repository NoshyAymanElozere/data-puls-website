import { colorFieldsFor, type ThemeColorField, type ThemeMode } from './constants'

/**
 * The colors each app screen really reads (`context.screenColors.*` inside its `ScreenThemeScope`),
 * so the editor only offers fields that change something. Every other color is hardcoded in the app
 * for that screen. Measured by rendering each live preview (a copy of the Flutter screen) and checked
 * against the Flutter code; `profile` and `profile_edit` also read the primary color in states the
 * preview doesn't show (the partners pages and the city picker's focused search field).
 * The global theme row shows every field. A screen missing here shows every field too.
 * Measured again visually per mode (each color set to magenta, rendered preview compared pixel by pixel).
 */
export const SCREEN_USED_COLOR_FIELDS: Record<string, readonly ThemeColorField[]> = {
  splash: ['background_color', 'text_primary_color'],
  onboarding: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  login: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  register: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  otp_verification: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  forgot_password: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  bottom_navigation: ['home_icon_background_color', 'home_icon_background_end_color', 'nav_background_color', 'primary_color', 'border_color', 'text_secondary_color', 'icon_color', 'button_text_color'],
  home: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  indicators: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  notifications: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  invoices: ['primary_color', 'background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  invoices_filter: ['card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  date_range_picker: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  invoice_details: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  scanner_upload: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  invoice_source_picker: ['card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  scanner_processing: ['background_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  scanner_review: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  warranty_editor: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  misc_category_picker: ['card_color', 'border_color', 'text_secondary_color'],
  family: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  add_family_member: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  family_reports: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  profile: ['primary_color', 'background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  profile_edit: ['primary_color', 'background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  change_phone_otp: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  settings: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  categories_management: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  add_category: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  misc_subcategories: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  subscription: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  packages: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  payment: [],
  contact_us: ['card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  privacy_policy: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
  terms_conditions: ['background_color', 'card_color', 'border_color', 'text_primary_color', 'text_secondary_color'],
}


/**
 * Colors a screen uses in dark mode only. In light mode the app draws its own fixed design there
 * (the auth artwork covers the background; some subtitles use a fixed light-mode color), so the
 * editor shows these fields disabled in light mode with a friendly note.
 */
export const SCREEN_DARK_ONLY_COLOR_FIELDS: Record<string, readonly ThemeColorField[]> = {
  splash: ['background_color'],
  onboarding: ['background_color'],
  login: ['background_color', 'text_secondary_color'],
  register: ['background_color'],
  otp_verification: ['background_color'],
  forgot_password: ['background_color', 'text_secondary_color'],
}

/** The color fields the editor shows for [screenKey] (used in at least one mode), in the usual field order. */
export function editableColorFieldsFor(screenKey: string | undefined, isGlobal: boolean): readonly ThemeColorField[] {
  const all = colorFieldsFor(screenKey)
  const used = screenKey && !isGlobal ? SCREEN_USED_COLOR_FIELDS[screenKey] : undefined
  return used ? all.filter((field) => used.includes(field)) : all
}

/** Whether [field] shows in the app for [screenKey] in [mode]; false = a fixed design there. */
export function colorAppliesIn(screenKey: string | undefined, field: ThemeColorField, mode: ThemeMode, isGlobal: boolean): boolean {
  if (isGlobal || !screenKey || mode === 'dark') return true
  return !SCREEN_DARK_ONLY_COLOR_FIELDS[screenKey]?.includes(field)
}
