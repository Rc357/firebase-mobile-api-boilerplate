import { httpHandler } from "../http/handler.js";

export const healthApi = httpHandler({
  methods: ["GET"],
  handler: () => ({
    service: "firebase-mobile-api-js",
    status: "ok",
    checkedAt: new Date().toISOString(),
  }),
});
