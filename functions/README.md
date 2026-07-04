# Firebase Mobile API Functions

TypeScript boilerplate for Firebase Cloud Functions v2. It is designed for mobile
apps that use Firebase Auth, Firestore, Cloud Storage, and FCM.

Firebase currently supports Node.js 20 and 22 for Cloud Functions. This
boilerplate uses Node.js 22 and keeps the Firebase SDK dependencies on `latest`
so new apps start from the current runtime and SDK surface.

## Defaults

- Cloud Functions v2 only
- Node.js 22 runtime
- ESM TypeScript output
- Firebase Admin SDK initialized from runtime credentials
- Shared HTTP wrapper with CORS, validation, and consistent JSON errors
- Auth helper that verifies Firebase ID tokens from `Authorization: Bearer ...`
- Example Firestore, HTTPS, Scheduler, and FCM functions

## Setup

```bash
cd functions
npm install
cp .env.example .env
npm run build
```

For deployment, set project-specific params:

```bash
firebase functions:config:unset unused
firebase deploy --only functions
```

When prompted for params, use values such as:

- `FUNCTION_REGION=asia-southeast1`
- `ALLOWED_ORIGINS=https://your-admin-site.example,https://your-web-app.example`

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

Keep the examples you need and delete the rest before first production deploy.
