import type { ComponentType } from 'react'
import { PreviewProvider, usePreview } from '../context'
import { DateRangePickerPreview } from './main/dateRange'
import { HomePreview } from './main/home'
import { IndicatorsPreview } from './main/indicators'
import { InvoiceDetailsPreview } from './main/invoiceDetails'
import { InvoicesFilterPreview, InvoicesPreview, InvoicesScreen } from './main/invoices'
import { NotificationsPreview } from './main/notifications'

/**
 * The bar is what's edited: show it under the invoices tab so the selected item (primary color) and the
 * other items (icon color) both show. The page itself keeps the global colors, as in the app.
 */
function BottomNavigationPreview() {
  const preview = usePreview()
  return (
    <PreviewProvider value={{ ...preview, c: preview.global, nav: preview.c, screenKey: 'invoices' }}>
      <InvoicesScreen />
    </PreviewProvider>
  )
}

/** Main area screens: home tab (+ bottom bar), indicators, notifications, invoices and their sheets. */
export const mainPreviews: Record<string, ComponentType> = {
  bottom_navigation: BottomNavigationPreview,
  home: HomePreview,
  indicators: IndicatorsPreview,
  notifications: NotificationsPreview,
  invoices: InvoicesPreview,
  invoices_filter: InvoicesFilterPreview,
  date_range_picker: DateRangePickerPreview,
  invoice_details: InvoiceDetailsPreview,
}
