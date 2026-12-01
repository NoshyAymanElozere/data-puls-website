# Documents — الوثائق (Flutter)

| Property | Value |
|----------|-------|
| Goal | Users can upload **documents** that are not invoices: insurance policy, contract, ID, licence, certificate… |
| Fields | Title · Category (same as invoices) · Document date · End date (optional) · Short description (optional) · File |
| Endpoints | `GET /api/documents`, `GET /api/documents/filters`, `GET /api/documents/{id}`, `POST /api/documents`, `POST /api/documents/{id}` (`_method=PUT`), `DELETE /api/documents/{id}` |
| Auth | `Authorization: Bearer {token}` on every call, plus `Accept: application/json` and `Accept-Language: ar \| en` |
| Breaking change | **No.** Brand-new module; invoices are untouched |
| Postman | `postman/Herz.postman_collection.json` → **Documents (API)** |

> Documents are **not** invoices: there are no products, amounts, store, warranty or return/exchange fields, and **no subscription quota**. They live in their own list and their own screens.

---

## 1. Screens to build

| # | Screen | What it shows | API |
|---|--------|---------------|-----|
| 1 | **Documents list** (الوثائق) | Cards: file thumbnail (image) or file-type icon (PDF/Word), title, category chip, document date, end date, status chip, creator (when it is a family member's). Search box, status chips, category filter, family member filter, sort. Infinite scroll. FAB "رفع وثيقة / Upload document" | `GET /api/documents`, `GET /api/documents/filters` |
| 2 | **Add document** | Form (section 4) with file picker (camera, gallery, files) | `POST /api/documents` |
| 3 | **Document details** | Big preview (image) or file tile with open/share/download (PDF/Word), all fields, days remaining, Edit and Delete actions (only when allowed, section 6) | `GET /api/documents/{id}` |
| 4 | **Edit document** | Same form, prefilled. File is optional (keeps the old one unless a new one is picked) | `POST /api/documents/{id}` + `_method=PUT` |
| 5 | **Delete** | Confirmation dialog | `DELETE /api/documents/{id}` |

Where to put the entry point (home card, profile section or a tab) is a product decision; the API does not depend on it.

### Labels (AR / EN)

| Key | العربية | English |
|-----|---------|---------|
| documents | الوثائق | Documents |
| upload_document | رفع وثيقة | Upload document |
| title | العنوان | Title |
| category | التصنيف | Category |
| subcategory | التصنيف الفرعي | Subcategory |
| document_date | تاريخ الوثيقة | Document date |
| expiry_date | تاريخ نهاية الوثيقة | End date |
| description | وصف مختصر | Short description |
| file | المستند | File |
| no_expiry | بدون تاريخ نهاية | No end date |
| days_left | متبقي {n} يوم | {n} days left |
| expired_since | منتهية منذ {n} يوم | Expired {n} days ago |

Status labels come from the API (`status_label`) in the request language — do not hard-code them.

---

## 2. The document object

Every endpoint returns documents in this shape (list items and detail are identical).

```json
{
  "id": 12,
  "title": "وثيقة تأمين السيارة",
  "description": "تأمين شامل لسيارة العائلة",
  "document_date": "2026-01-10",
  "expiry_date": "2027-01-09",
  "days_remaining": 39,
  "status": "active",
  "status_label": "سارية",
  "category": { "id": 5, "name": "المركبات وقطع الغيار", "slug": "vehicles" },
  "subcategory": null,
  "file": {
    "url": "https://herz.example.com/storage/431/policy.pdf",
    "name": "policy.pdf",
    "mime_type": "application/pdf",
    "size": 184321,
    "is_image": false
  },
  "creator": {
    "id": 7,
    "name": "أحمد (صاحب الحساب)",
    "avatar_url": "https://herz.example.com/storage/9/avatar.png"
  },
  "is_mine": true,
  "created_at": "2026-12-01 10:15:00",
  "updated_at": "2026-12-01 10:15:00"
}
```

| Field | Type | Notes |
|-------|------|-------|
| `id` | int | |
| `title` | string | max 255 |
| `description` | string \| null | max 500 |
| `document_date` | `YYYY-MM-DD` | always present |
| `expiry_date` | `YYYY-MM-DD` \| null | null = the document never ends |
| `days_remaining` | int \| null | days from today to `expiry_date`; **negative** once expired; null when no end date |
| `status` | enum | `active` \| `expiring_soon` \| `expired` \| `none` (see section 3) |
| `status_label` | string | localized label for `status` |
| `category` | object | `{id, name, slug}` — `name` is localized |
| `subcategory` | object \| null | only for Miscellaneous Expenses (category id `1`) |
| `file` | object \| null | `is_image: true` → show `url` as an image; otherwise show a file tile and open `url` externally. `size` is in bytes. Never null for documents uploaded from the app |
| `creator` | object | who uploaded it; name includes the family relation, e.g. `"سارة (ابنة)"`. `avatar_url` is never null |
| `is_mine` | bool | `true` when the logged-in user uploaded it |

---

## 3. Status logic and colors

The backend computes the status every time; the app only displays it.

| `status` | Rule | Suggested chip |
|----------|------|----------------|
| `none` | `expiry_date` is null | grey |
| `expired` | `expiry_date` < today | red |
| `expiring_soon` | today ≤ `expiry_date` ≤ today + 30 days | orange |
| `active` | `expiry_date` > today + 30 days | green |

Use `days_remaining` for "متبقي 12 يوم" / "منتهية منذ 3 أيام" texts (`abs()` when negative).

---

## 4. Create — `POST /api/documents`

`multipart/form-data`.

| Field | Required | Rules |
|-------|----------|-------|
| `title` | yes | string, max 255 |
| `category_id` | yes | integer; a default category or one of the family's own categories — **the same picker as the invoice form** (`GET /api/user-categories`) |
| `subcategory_id` | only when `category_id = 1` | must be a subcategory of Miscellaneous Expenses (`GET /api/user-categories/subcategories`). **Do not send it for any other category** (422 `prohibited`) |
| `document_date` | yes | `YYYY-MM-DD` |
| `expiry_date` | no | `YYYY-MM-DD`, must be **on or after** `document_date`. Leave out for "no end date" |
| `description` | no | string, max 500 |
| `file` | yes | one file: `pdf`, `jpg`, `jpeg`, `png`, `webp`, `heic`, `heif`, `doc`, `docx`; max **20 MB** |

Form UX:
- Date pickers return `YYYY-MM-DD`. Offer a "بدون تاريخ نهاية / No end date" switch that hides the end date picker.
- Block an end date earlier than the document date in the picker (`firstDate: documentDate`); the backend checks it too.
- Description counter `x/500`.
- Compress big camera photos before upload; reject files over 20 MB in the app.

Success `201`:

```json
{
  "success": true,
  "message": "تم رفع الوثيقة بنجاح.",
  "data": { "...": "document object (section 2)" }
}
```

---

## 5. Edit — `POST /api/documents/{id}` with `_method=PUT`

`multipart/form-data`. Send **only what changed**; every field is optional and follows the create rules.

| What | How |
|------|-----|
| Change a field | send it |
| Keep the file | do not send `file` |
| Replace the file | send a new `file` |
| Remove the end date | send `expiry_date` with an **empty value** |
| Switch away from Miscellaneous Expenses | send the new `category_id` only; the subcategory is cleared automatically |
| Switch to Miscellaneous Expenses | send `category_id=1` **and** `subcategory_id` |

`expiry_date` is checked against the new or the stored `document_date`.

Success `200` with the updated document. `PUT` / `PATCH` with JSON also work when no file is sent.

---

## 6. Family visibility and permissions

Documents follow the **same rules as invoices**:

| Who | Sees | Can edit | Can delete |
|-----|------|----------|------------|
| Account owner | own + all family members' documents | any family document | any family document |
| Family member with `view_family_invoices` | own + family documents | **own only** | own if `delete_own_invoices`; others' if `delete_family_invoices` |
| Family member without it | own documents only | own only | own if `delete_own_invoices` |

Show Edit only when `is_mine` is true or the user is the account owner. Show Delete according to the family permissions the app already reads for invoices. The backend enforces everything (403/404).

---

## 7. List — `GET /api/documents`

| Query | Type | Values |
|-------|------|--------|
| `search` | string | matches title and description |
| `status` | enum | `all` (default) \| `active` \| `expiring_soon` \| `expired` \| `none` |
| `category_id` | int | |
| `subcategory_id` | int | |
| `family_member_id` | string | `all` (default) \| `me` \| `{user id}` |
| `sort` | enum | `newest` (default) \| `oldest` — by `document_date` |
| `page` | int | default 1 |
| `per_page` | int | 1–100, default 15 |

Empty values (`?status=&category_id=`) are ignored.

```json
{
  "success": true,
  "message": "تم جلب الوثائق بنجاح.",
  "data": [ { "...": "document object" } ],
  "meta": { "current_page": 1, "from": 1, "last_page": 3, "path": "…/api/documents", "per_page": 15, "to": 15, "total": 37 },
  "links": { "first": "…?page=1", "last": "…?page=3", "prev": null, "next": "…?page=2" }
}
```

Load the next page while `meta.current_page < meta.last_page`.

### Filters — `GET /api/documents/filters`

```json
{
  "success": true,
  "message": "تم جلب فلاتر الوثائق بنجاح.",
  "data": {
    "family_members": [
      { "id": "all", "name": "الكل", "relation": null, "is_me": false },
      { "id": "me", "name": "أحمد", "relation": null, "is_me": true },
      { "id": "15", "name": "سارة", "relation": "ابنة", "is_me": false }
    ],
    "statuses": [
      { "value": "all", "label": "كل الوثائق" },
      { "value": "active", "label": "سارية" },
      { "value": "expiring_soon", "label": "تنتهي قريباً" },
      { "value": "expired", "label": "منتهية" },
      { "value": "none", "label": "بدون تاريخ نهاية" }
    ]
  }
}
```

Categories for the filter come from the same endpoints as the invoice filter.

---

## 8. Show and delete

- `GET /api/documents/{id}` → `200` with the document. `404` when it is not visible to the user.
- `DELETE /api/documents/{id}` → `200` `{ "success": true, "message": "تم حذف الوثيقة بنجاح.", "data": null }`. The file is deleted too. Remove the card locally and refresh counts.

---

## 9. Errors

| HTTP | When | Body |
|------|------|------|
| 401 | missing / expired token | `{ "success": false, "message": "…" }` |
| 403 | member edits another member's document, or deletes without the family permission | `message` e.g. `"ليس لديك صلاحية تعديل هذه الوثيقة."` |
| 404 | document outside the user's family, or not visible | `message` |
| 422 | validation | `{ "success": false, "message": "…", "errors": { "expiry_date": ["يجب أن يكون تاريخ نهاية الوثيقة في تاريخ الوثيقة أو بعده."] } }` |

Typical 422 keys: `title`, `category_id`, `subcategory_id`, `document_date`, `expiry_date`, `description`, `file`. Show `errors[field][0]` under the matching input.

---

## 10. Dart sketch

```dart
enum DocumentStatus { active, expiringSoon, expired, none }

DocumentStatus documentStatusFrom(String v) => switch (v) {
      'active' => DocumentStatus.active,
      'expiring_soon' => DocumentStatus.expiringSoon,
      'expired' => DocumentStatus.expired,
      _ => DocumentStatus.none,
    };

class DocumentFile {
  final String url, name;
  final String? mimeType;
  final int size;
  final bool isImage;
  DocumentFile.fromJson(Map<String, dynamic> j)
      : url = j['url'],
        name = j['name'],
        mimeType = j['mime_type'],
        size = j['size'] ?? 0,
        isImage = j['is_image'] ?? false;
}

class UserDocument {
  final int id;
  final String title;
  final String? description;
  final DateTime documentDate;
  final DateTime? expiryDate;
  final int? daysRemaining;
  final DocumentStatus status;
  final String statusLabel;
  final CategoryRef category;      // reuse the invoice category model {id, name, slug}
  final CategoryRef? subcategory;
  final DocumentFile? file;
  final Creator? creator;          // reuse the invoice creator model
  final bool isMine;

  UserDocument.fromJson(Map<String, dynamic> j)
      : id = j['id'],
        title = j['title'],
        description = j['description'],
        documentDate = DateTime.parse(j['document_date']),
        expiryDate = j['expiry_date'] == null ? null : DateTime.parse(j['expiry_date']),
        daysRemaining = j['days_remaining'],
        status = documentStatusFrom(j['status']),
        statusLabel = j['status_label'],
        category = CategoryRef.fromJson(j['category']),
        subcategory = j['subcategory'] == null ? null : CategoryRef.fromJson(j['subcategory']),
        file = j['file'] == null ? null : DocumentFile.fromJson(j['file']),
        creator = j['creator'] == null ? null : Creator.fromJson(j['creator']),
        isMine = j['is_mine'] ?? false;
}

class DocumentsRepository {
  DocumentsRepository(this._dio);
  final Dio _dio;

  Future<Paginated<UserDocument>> list({
    int page = 1,
    String? search,
    String status = 'all',
    int? categoryId,
    int? subcategoryId,
    String familyMemberId = 'all',
    String sort = 'newest',
  }) async {
    final r = await _dio.get('/documents', queryParameters: {
      'page': page,
      if (search?.isNotEmpty == true) 'search': search,
      'status': status,
      if (categoryId != null) 'category_id': categoryId,
      if (subcategoryId != null) 'subcategory_id': subcategoryId,
      'family_member_id': familyMemberId,
      'sort': sort,
    });
    return Paginated.fromJson(r.data, UserDocument.fromJson);
  }

  Future<UserDocument> create({
    required String title,
    required int categoryId,
    int? subcategoryId,              // only when categoryId == 1
    required String documentDate,    // YYYY-MM-DD
    String? expiryDate,
    String? description,
    required String filePath,
  }) async {
    final form = FormData.fromMap({
      'title': title,
      'category_id': categoryId,
      if (categoryId == 1 && subcategoryId != null) 'subcategory_id': subcategoryId,
      'document_date': documentDate,
      if (expiryDate != null) 'expiry_date': expiryDate,
      if (description?.isNotEmpty == true) 'description': description,
      'file': await MultipartFile.fromFile(filePath),
    });
    final r = await _dio.post('/documents', data: form);
    return UserDocument.fromJson(r.data['data']);
  }

  /// Send only changed fields. Pass clearExpiry to remove the end date.
  Future<UserDocument> update(int id, {Map<String, dynamic> fields = const {}, bool clearExpiry = false, String? newFilePath}) async {
    final form = FormData.fromMap({
      '_method': 'PUT',
      ...fields,
      if (clearExpiry) 'expiry_date': '',
      if (newFilePath != null) 'file': await MultipartFile.fromFile(newFilePath),
    });
    final r = await _dio.post('/documents/$id', data: form);
    return UserDocument.fromJson(r.data['data']);
  }

  Future<void> delete(int id) => _dio.delete('/documents/$id');
}
```

---

## 11. Checklist

- [ ] Documents list with search, status chips (from `/documents/filters`), category filter, family member filter, sort, pagination, empty state.
- [ ] Status chip colors from section 3; texts from `status_label` and `days_remaining`.
- [ ] Add form: title, category picker reused from invoices (subcategory only for id 1), document date, optional end date with "no end date" switch, description (500), file picker (camera / gallery / files, 20 MB, allowed types).
- [ ] Details: image preview when `file.is_image`, otherwise file tile that opens `file.url`; all fields; creator for family documents.
- [ ] Edit: prefilled, partial update, optional file replace, clear end date.
- [ ] Delete with confirmation; hide Edit/Delete per section 6.
- [ ] 422 errors shown under inputs; 403/404 shown as a toast.
- [ ] Both languages and both themes.
