import { FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import {
  onDocumentCreated,
  onDocumentWritten,
} from "firebase-functions/v2/firestore";

import { db } from "../config/firebase.js";

export const onUserProfileWritten = onDocumentWritten(
  "users/{userId}",
  (event) => {
    logger.info("User profile changed", {
      userId: event.params.userId,
      beforeExists: event.data?.before.exists ?? false,
      afterExists: event.data?.after.exists ?? false,
    });
  },
);

export const createUserPrivateMetadata = onDocumentCreated(
  "users/{userId}",
  async (event) => {
    const userId = event.params.userId;

    await db.collection("userPrivateMetadata").doc(userId).set(
      {
        createdAt: FieldValue.serverTimestamp(),
        lastProfileSyncAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
  },
);
