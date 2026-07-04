import { setGlobalOptions } from "firebase-functions/v2";
import { defineString } from "firebase-functions/params";

export const functionRegion = defineString("FUNCTION_REGION", {
  default: "asia-southeast1",
  description: "Default region for deployed Cloud Functions.",
});

export const allowedOrigins = defineString("ALLOWED_ORIGINS", {
  default: "http://localhost:3000,http://localhost:5173",
  description: "Comma-separated origins allowed to call HTTP endpoints.",
});

setGlobalOptions({
  region: functionRegion,
  timeoutSeconds: 60,
  memory: "256MiB",
  maxInstances: 20,
});
