import { logger } from "firebase-functions";
import { ZodError } from "zod";

import { ApiError } from "./errors.js";
import { runCors } from "./cors.js";

export function httpHandler({
  methods = ["POST"],
  schema,
  handler,
}) {
  return async (req, res) => {
    try {
      await runCors(req, res);

      if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
      }

      if (!methods.includes(req.method)) {
        res.set("Allow", methods.join(", "));
        throw new ApiError(405, "Method not allowed.", "api/method-not-allowed");
      }

      const body = schema ? schema.parse(req.body) : req.body;
      const data = await handler({ body, req, res });

      if (!res.headersSent) {
        res.status(200).json({ ok: true, data: data ?? null });
      }
    } catch (error) {
      sendError(res, error);
    }
  };
}

function sendError(res, error) {
  if (error instanceof ZodError) {
    res.status(400).json({
      ok: false,
      error: {
        code: "api/validation-error",
        message: "Request validation failed.",
        issues: error.issues,
      },
    });
    return;
  }

  if (error instanceof ApiError) {
    res.status(error.status).json({
      ok: false,
      error: {
        code: error.code,
        message: error.message,
      },
    });
    return;
  }

  logger.error("Unhandled API error", error);
  res.status(500).json({
    ok: false,
    error: {
      code: "api/internal",
      message: "Internal server error.",
    },
  });
}
