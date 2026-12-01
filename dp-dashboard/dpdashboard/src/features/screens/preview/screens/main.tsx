import type { ComponentType } from 'react'
import { DateRangePickerPreview } from './main/dateRange'
import { HomePreview } from './main/home'
import { IndicatorsPreview } from './main/indicators'
import { InvoiceDetailsPreview } from './main/invoiceDetails'
import { InvoicesFilterPreview, InvoicesPreview } from './main/invoices'
import { NotificationsPreview } from './main/notifications'

/** Main area screens: home tab (+ bottom bar), indicators, notifications, invoices and their sheets. */
export const mainPreviews: Record<string, ComponentType> = {
  // The bar is what's edited; show it under the home tab.
  bottom_navigation: HomePreview,
  home: HomePreview,
  indicators: IndicatorsPreview,
  notifications: NotificationsPreview,
  invoices: InvoicesPreview,
  invoices_filter: InvoicesFilterPreview,
  date_range_picker: DateRangePickerPreview,
  invoice_details: InvoiceDetailsPreview,
}
