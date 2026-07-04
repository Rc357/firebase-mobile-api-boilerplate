import { FieldValue } from "firebase-admin/firestore";
import type { Timestamp } from "firebase-admin/firestore";
import { z } from "zod";

import { db } from "../config/firebase.js";
import { requireAuth } from "../http/auth.js";
import { httpHandler } from "../http/handler.js";

const updateProfileSchema = z.object({
  displayName: z.string().trim().min(1).max(80).optional(),
  photoURL: z.string().url().optional(),
});

export const getMyProfileApi = httpHandler({
  methods: ["GET"],
  handler: async ({ req }) => {
    const token = await requireAuth(req);
    const snapshot = await db.collection("users").doc(token.uid).get();

    return {
      uid: token.uid,
      email: token.email ?? null,
      profile: snapshot.exists ? snapshot.data() : null,
    };
  },
});

export const updateMyProfileApi = httpHandler({
  methods: ["PATCH", "POST"],
  schema: updateProfileSchema,
  handler: async ({ body, req }) => {
    const token = await requireAuth(req);
    const ref = db.collection("users").doc(token.uid);
    const snapshot = await ref.get();
    const profile = snapshot.data() as { createdAt?: Timestamp } | undefined;
    const createdAt =
      profile?.createdAt ?? FieldValue.serverTimestamp();

    await ref.set(
      {
        ...body,
        email: token.email ?? null,
        createdAt,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    return { uid: token.uid };
  },
});
