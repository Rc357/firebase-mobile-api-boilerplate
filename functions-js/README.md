# Firebase Mobile API Functions JavaScript

Plain JavaScript boilerplate for Firebase Cloud Functions v2. It is designed for
mobile apps that use Firebase Auth, Firestore, Cloud Storage, and FCM.

## Defaults

- Cloud Functions v2 only
- Node.js 22 runtime
- ESM JavaScript
- Firebase Admin SDK initialized from runtime credentials
- Shared HTTP wrapper with CORS, validation, and consistent JSON errors
- Auth helper that verifies Firebase ID tokens from `Authorization: Bearer ...`
- Example Firestore, HTTPS, Scheduler, and FCM functions

## Setup

```bash
cd functions-js
npm install
cp .env.example .env
npm run lint
```

## Local Emulator

```bash
npm run serve
```

HTTP functions will be available at:

```text
http://127.0.0.1:5001/<project-id>/<region>/<function-name>
```

## Exported Functions

- `health`: unauthenticated health check
- `getMyProfile`: authenticated user profile read
- `updateMyProfile`: authenticated user profile update
- `sendNotification`: admin-claim protected FCM send
- `onUserProfileWritten`: Firestore write example
- `createUserPrivateMetadata`: creates private metadata when a user profile is created
- `dailyMaintenance`: scheduled task example
