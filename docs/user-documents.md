# Dashboard — User Documents tab

API: [`docs/api/user-documents.md`](../../herz-backend/Backend/docs/api/user-documents.md)

## Where

Users page → open a user (view) → **Documents / الوثائق** tab, next to Invoices. The tab badge uses `documents_count` from `GET /admin/users/{id}`.

## Permissions

| UI | Permission |
|----|------------|
| Tab, list, detail | `users.view` |
| Delete button | `users.delete` |

## Behavior

- **List:** `GET /admin/users/{id}/documents?search=&include_family=&page=&per_page=10`. Columns: file (image thumbnail or file icon) + title + creator, category (+ subcategory), document date, end date, status badge, description (truncated), actions (view, delete).
- **Include family toggle:** sends `include_family=true`; only meaningful for account owners.
- **Status badge colors:** `active` green, `expiring_soon` amber, `expired` red, `none` grey; text from `status_label`.
- **Detail modal:** all fields, days remaining, image preview for images, file tile with open/download for PDF/Word.
- **Delete:** confirmation dialog → `DELETE /admin/users/{id}/documents/{documentId}`; refreshes the list and the user (count badge).
- Admins do not create or edit documents; users do that from the app.

## Edge cases

- `file` can be null for seeded demo data: show the placeholder icon.
- `expiry_date` null → "No end date" and status `none`.
- Category and subcategory names are `{ en, ar }`; pick by the dashboard language.
