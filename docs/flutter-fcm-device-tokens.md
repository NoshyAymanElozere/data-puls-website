# Sending the FCM token to the Hirz backend

The server sends Firebase push notifications only to phones that registered their **FCM token**. Without this,
no push reaches the phone: notifications only appear in the in-app list.

**Base URL:** `https://herz-dashboard.am.prompita.com/api`
**Headers on every call:** `Authorization: Bearer <user token>`, `Accept: application/json`, `Accept-Language: ar|en`

Both endpoints need a logged-in user. Guests (no Bearer token) don't register: skip the call.

---

## 1. Register the token

`POST /me/device-tokens`

| Field | Type | Rule | Notes |
|-------|------|------|-------|
| `token` | string | required, max 512 | `await FirebaseMessaging.instance.getToken()` |
| `platform` | string | required, `android` \| `ios` | `Platform.isIOS ? 'ios' : 'android'` |
| `device_id` | string | optional, max 255 | Recommended. A stable id for this install (generate a UUID once, keep it in secure storage). |

Request:

```json
{
  "token": "fMEP0vJqS0yX...:APA91bH...",
  "platform": "ios",
  "device_id": "c1b9a0e4-6f1d-4a57-9d1c-2f7f0b8a91e3"
}
```

Response `200`:

```json
{
  "success": true,
  "message": "Device registered for push notifications.",
  "data": { "id": 5, "platform": "ios", "device_id": "c1b9a0e4-6f1d-4a57-9d1c-2f7f0b8a91e3" }
}
```

It is safe to call as often as you like: the same token is updated, never duplicated.

- Same `device_id` with a new token: the old token is replaced.
- Another account signs in on the same phone: the token moves to that account, so the previous account stops
  getting pushes on this phone.

### When to call it

Call it every time one of these happens:

| Moment | Why |
|--------|-----|
| After a successful **login** (`POST /auth/login`) | The phone now belongs to this user |
| After **register / OTP verify** returns the user token (`POST /auth/otp/verify`) | Same |
| After **Face ID / fingerprint login** (`POST /auth/biometric/login`) | Same |
| On **app start** when a user is already logged in | The token may have changed while the app was closed |
| In `FirebaseMessaging.instance.onTokenRefresh` | Firebase rotated the token; the old one stops working |

On iOS, ask for notification permission **before** reading the token, and wait for the APNs token. Otherwise
`getToken()` can return `null` or a token that never receives pushes.

---

## 2. Remove the token on logout

`DELETE /me/device-tokens`

| Field | Type | Rule |
|-------|------|------|
| `token` | string | required, max 512 |

```json
{ "token": "fMEP0vJqS0yX...:APA91bH..." }
```

Response `200`:

```json
{ "success": true, "message": "Device removed from push notifications.", "data": null }
```

Call it **before** `POST /auth/logout`, while the Bearer token is still valid. If you call it after logout it fails
with `401`, and the phone keeps getting the old account's notifications.

Deleting the account removes all its tokens on the server; nothing to call.

---

## 3. Errors

| Status | When |
|--------|------|
| `401` | Missing or expired Bearer token |
| `422` | Validation failed, e.g. missing `token` or `platform` not `android`/`ios` |

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": { "platform": ["The selected platform is invalid."] }
}
```

A failed registration must never block login: log it and retry on the next app start.

---

## 4. Dart example

```dart
import 'dart:io';
import 'package:firebase_messaging/firebase_messaging.dart';

class PushTokenService {
  PushTokenService(this.api, this.secureStorage);

  final ApiClient api; // your Dio/http wrapper that adds the Bearer token
  final SecureStorage secureStorage;
  final _messaging = FirebaseMessaging.instance;

  /// Call after login / OTP verify / biometric login, and on app start when logged in.
  Future<void> register() async {
    try {
      final settings = await _messaging.requestPermission(alert: true, badge: true, sound: true);
      if (settings.authorizationStatus == AuthorizationStatus.denied) return;

      if (Platform.isIOS) {
        // Wait until APNs gives iOS its token, otherwise getToken() may return null.
        String? apns = await _messaging.getAPNSToken();
        for (var i = 0; apns == null && i < 5; i++) {
          await Future.delayed(const Duration(seconds: 1));
          apns = await _messaging.getAPNSToken();
        }
      }

      final token = await _messaging.getToken();
      if (token == null) return;

      await _send(token);
    } catch (e) {
      // Never block login because of push registration; it is retried on next app start.
    }
  }

  /// Call once at startup (after Firebase.initializeApp).
  void listenForRefresh() {
    _messaging.onTokenRefresh.listen((token) async {
      if (await api.isLoggedIn()) await _send(token);
    });
  }

  /// Call BEFORE POST /auth/logout.
  Future<void> unregister() async {
    try {
      final token = await _messaging.getToken();
      if (token != null) {
        await api.delete('/me/device-tokens', data: {'token': token});
      }
    } catch (_) {}
  }

  Future<void> _send(String token) async {
    await api.post('/me/device-tokens', data: {
      'token': token,
      'platform': Platform.isIOS ? 'ios' : 'android',
      'device_id': await _installId(),
    });
  }

  Future<String> _installId() async {
    var id = await secureStorage.read('install_id');
    if (id == null) {
      id = const Uuid().v4();
      await secureStorage.write('install_id', id);
    }
    return id;
  }
}
```

Logout order:

```dart
await pushTokenService.unregister();   // 1. while the Bearer token still works
await api.post('/auth/logout');        // 2.
await authStorage.clear();             // 3.
```

---

## 5. Checklist before testing

- Android: `google-services.json` added. iOS: `GoogleService-Info.plist` added.
- iOS (Xcode): **Push Notifications** capability, and **Background Modes → Remote notifications**.
- iOS: the **APNs Auth Key (.p8)** is uploaded in Firebase → Project settings → Cloud Messaging (project
  `hirz-d6448`). Without it iPhones get nothing.
- Android: notification channel `herz_notifications` created with high importance.
- Android 13+: `POST_NOTIFICATIONS` permission requested.

**Test:** log in on a phone, close the app, then send a notification to that user from the dashboard
(Notifications → Send). The phone should show it within a few seconds.
