# Invoices list — filter by category (Flutter)

| Property | Value |
|----------|-------|
| Goal | Add a **category filter** to the Invoices list, the same filter the Documents list has |
| Endpoint | `GET /api/invoices` (unchanged path) |
| New query params for the app | `category_id`, `subcategory_id` |
| Backend work | **None.** Both params are already live in production and covered by tests (`CategoriesTabTest`) |
| Breaking change | **No.** Leaving the params out returns every invoice, exactly as today |
| Related | Documents list: [flutter-documents.md](./flutter-documents.md) §7 uses the same two params. Categories tab: `docs/flutter-docs/2026-10-29/hirz-categories-tab.md` already opens a category's invoices with them |

---

## 1. What changes in the app

The invoices list filter sheet (where the family member and warranty status filters already are) gets a **Category / التصنيف** section:

```
Filter sheet (invoices)
 ├─ Family member      (existing)  → family_member_id
 ├─ Warranty status    (existing)  → warranty_status
 ├─ Category           (NEW)       → category_id
 │    └─ Subcategory   (NEW, only when the chosen category is Miscellaneous Expenses / النثريات) → subcategory_id
 └─ Sort               (existing)  → sort
```

- Single choice. First chip **"All / الكل"** = no category filter.
- Chosen category shows as an active filter chip above the list with an ✕ to clear it, like the other filters.
- Build it as **one shared widget** and reuse it in the Documents list filter sheet: the params, values and behavior are identical.

### Labels

| Key | العربية | English |
|-----|---------|---------|
| category | التصنيف | Category |
| subcategory | التصنيف الفرعي | Subcategory |
| all_categories | كل التصنيفات | All categories |
| all_subcategories | كل التصنيفات الفرعية | All subcategories |

---

## 2. Where the options come from

Use the same endpoints as the invoice form's category picker and the Categories tab. Nothing new.

| Need | Endpoint | Use from each item |
|------|----------|--------------------|
| Category chips | `GET /api/user-categories` → `data.categories[]` | `id`, `name` (localized), `icon_url` / `icon`, `icon_bg_color`, `allows_subcategories` |
| Subcategory chips | `GET /api/user-categories/subcategories` → `data[]` | `id`, `name`, `icon_url`, `icon_bg_color` |

- The list already contains default categories **and** the family's own custom categories, in the user's saved order.
- `allows_subcategories: true` marks Miscellaneous Expenses (id `1`). Only then show the subcategory row.
- Cache the categories for the session and refresh them when the user adds, edits or reorders a category.

---

## 3. Request

`GET /api/invoices`, Bearer token.

| Param | Type | Values | Notes |
|-------|------|--------|-------|
| `category_id` | int | category id | invoices whose main category is this one |
| `subcategory_id` | int | Miscellaneous Expenses subcategory id | invoices in that subcategory |
| `search` | string | | existing |
| `family_member_id` | string | `all` \| `me` \| `{user id}` | existing |
| `warranty_status` | enum | `all` \| `active` \| `expiring_soon` \| `expired` \| `none` | existing |
| `sort` | enum | `newest` \| `oldest` | existing |
| `page`, `per_page` | int | `per_page` 1–100 | existing |

All filters combine (AND). Empty values (`?category_id=&subcategory_id=`) are ignored.

### Mapping the chips to params

| User picks | Send |
|------------|------|
| All | neither param |
| A normal category (e.g. Electronics, id 2) | `category_id=2` |
| Miscellaneous Expenses, subcategory "All" | `category_id=1` |
| Miscellaneous Expenses → a subcategory (e.g. id 14) | `category_id=1&subcategory_id=14` |

Examples:

```http
GET /api/invoices?category_id=2
GET /api/invoices?category_id=2&warranty_status=expiring_soon&family_member_id=me&page=1
GET /api/invoices?category_id=1&subcategory_id=14&sort=oldest
```

Reset to `page=1` whenever a filter changes.

---

## 4. Response

Unchanged. The list keeps its usual envelope (`data`, `meta`, `links`), and each invoice already carries its category, so the card can show a category chip:

```json
{
  "id": 41,
  "invoice_number": "INV-2026-118",
  "store_name": "Extra",
  "purchase_date": "2026-11-20",
  "category": { "id": 2, "name": "الإلكترونيات", "slug": "electronics" },
  "subcategory": null,
  "warranty_status": "active",
  "warranty_status_label": "ضمان ساري",
  "total_amount": 3499.0
}
```

(Only the fields relevant here are shown.)

Empty result with a category selected → show the usual empty state with a "Clear filters / مسح الفلاتر" button.

---

## 5. Edge cases

| Case | What happens | What to do |
|------|--------------|------------|
| Filtered category was deleted (custom category) | `422` with `errors.category_id` (or `errors.subcategory_id`) | Clear that filter silently and reload |
| Member without "view family invoices" | Results already contain only their own invoices | Nothing |
| Category with no invoices | Empty list | Empty state |
| User switches away from Miscellaneous Expenses | | Drop `subcategory_id` |

---

## 6. Checklist

- [ ] Category section in the invoices filter sheet, fed by `GET /api/user-categories`.
- [ ] Subcategory row only when the chosen category has `allows_subcategories: true`, fed by `GET /api/user-categories/subcategories`.
- [ ] Send `category_id` / `subcategory_id` per §3; reset to page 1 on change.
- [ ] Active filter chip with clear (✕); "Clear filters" also clears category.
- [ ] Same widget reused in the Documents list filter.
- [ ] Handle `422` on a deleted category by clearing the filter.
- [ ] Arabic / English, light / dark.
