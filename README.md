# Firebase Mobile API Boilerplate

Reusable Firebase backend boilerplate for new mobile apps. It includes Firebase
Cloud Functions v2, Firestore rules, Storage rules, emulator config, and two
function implementations you can choose from:

- `functions/`: TypeScript backend
- `functions-js/`: plain JavaScript Node.js backend

Both backends use Node.js 22 and Firebase Functions v2 only.

## Which Backend Should I Use?

Use `functions-js/` if you want the simplest plain Node.js setup with no compile
step.

Use `functions/` if you want TypeScript type checking and stricter API contracts.

You can keep both while evaluating. Before production, deploy only the codebase
you plan to use.

## Project Setup

Install the Firebase CLI if needed:

```bash
npm install -g firebase-tools
```

Create a local Firebase project alias:

```bash
cp .firebaserc.example .firebaserc
```

Edit `.firebaserc` and replace the example project IDs with your Firebase
project IDs.

Login and select a project:

```bash
firebase login
firebase use development
```

## Install Dependencies

For the JavaScript backend:

```bash
cd functions-js
npm install
npm run lint
```

For the TypeScript backend:

```bash
cd functions
npm install
npm run build
npm run lint
```

Use Node.js 22 locally for the closest match to the deployed Firebase runtime.

## Run Locally

From the repository root:

```bash
firebase emulators:start
```

The emulator UI opens at:

```text
http://127.0.0.1:4000
```

HTTP function URLs use this format:

```text
http://127.0.0.1:5001/<project-id>/<region>/<function-name>
```

Example health check:

```bash
curl http://127.0.0.1:5001/<project-id>/asia-southeast1/health
```

## Included API Examples

- `health`: unauthenticated health check
- `getMyProfile`: reads the authenticated user's profile
- `updateMyProfile`: updates the authenticated user's profile
- `sendNotification`: sends an FCM notification, protected by an `admin` custom claim
- `onUserProfileWritten`: Firestore write trigger example
- `createUserPrivateMetadata`: Firestore create trigger example
- `dailyMaintenance`: scheduled task example

These are starter examples. Delete the ones your app does not need before the
first production deploy.

## Calling APIs From a Mobile App

For public endpoints such as `health`, call the HTTPS URL directly.

For protected endpoints, get the Firebase Auth ID token from the signed-in user
and send it as a bearer token:

```http
Authorization: Bearer <firebase-id-token>
```

Example request:

```http
POST /updateMyProfile
Authorization: Bearer <firebase-id-token>
Content-Type: application/json

{
  "displayName": "Jane Doe",
  "photoURL": "https://example.com/avatar.png"
}
```

Successful responses use this shape:

```json
{
  "ok": true,
  "data": {}
}
```

Error responses use this shape:

```json
{
  "ok": false,
  "error": {
    "code": "api/error-code",
    "message": "Human readable message."
  }
}
```

## Deploy

Deploy the JavaScript codebase only:

```bash
firebase deploy --only functions:nodejs
```

Deploy the TypeScript codebase only:

```bash
firebase deploy --only functions:default
```

Deploy Firestore and Storage rules:

```bash
firebase deploy --only firestore:rules,storage
```

Deploy everything configured in `firebase.json`:

```bash
firebase deploy
```

## Environment Parameters

Both backends use Firebase params:

- `FUNCTION_REGION`: default `asia-southeast1`
- `ALLOWED_ORIGINS`: comma-separated CORS origin list

For local development, copy the example env file inside the backend folder you
are using:

```bash
cp functions-js/.env.example functions-js/.env
```

or:

```bash
cp functions/.env.example functions/.env
```

For production, provide values during deploy prompts or manage them through the
Firebase CLI/Google Cloud configuration flow.

## Adding a New Endpoint

For JavaScript, create a file such as:

```text
functions-js/src/api/createPost.js
```

Use the shared HTTP wrapper:

```js
import { z } from "zod";

import { db } from "../config/firebase.js";
import { requireAuth } from "../http/auth.js";
import { httpHandler } from "../http/handler.js";

const schema = z.object({
  title: z.string().min(1),
});

export const createPostApi = httpHandler({
  methods: ["POST"],
  schema,
  handler: async ({ body, req }) => {
    const token = await requireAuth(req);
    const ref = await db.collection("posts").add({
      title: body.title,
      createdBy: token.uid,
    });

    return { id: ref.id };
  },
});
```

Export it from `functions-js/src/index.js`:

```js
import { onRequest } from "firebase-functions/v2/https";
import { createPostApi } from "./api/createPost.js";

export const createPost = onRequest(createPostApi);
```

The TypeScript backend follows the same layout under `functions/src/`.

## Security Defaults

- Firestore rules allow users to read/write only their own `/users/{userId}` profile.
- All other Firestore access is denied by default.
- Storage rules allow authenticated users to write only under their own user folder.
- Admin writes should go through Cloud Functions.
- No service-account JSON file is committed or required for deployed functions.

## Folder Docs

- [TypeScript Functions](functions/README.md)
- [JavaScript Functions](functions-js/README.md)
