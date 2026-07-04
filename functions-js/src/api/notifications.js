import { z } from "zod";

import { messaging } from "../config/firebase.js";
import { forbidden } from "../http/errors.js";
import { requireAuth } from "../http/auth.js";
import { httpHandler } from "../http/handler.js";

const sendNotificationSchema = z.object({
  token: z.string().min(1),
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(500),
  data: z.record(z.string(), z.string()).optional(),
});

export const sendNotificationApi = httpHandler({
  methods: ["POST"],
  schema: sendNotificationSchema,
  handler: async ({ body, req }) => {
    const token = await requireAuth(req);

    if (token.admin !== true) {
      throw forbidden("Admin claim is required.");
    }

    const messageId = await messaging.send({
      token: body.token,
      notification: {
        title: body.title,
        body: body.body,
      },
      data: body.data,
    });

    return { messageId };
  },
});
