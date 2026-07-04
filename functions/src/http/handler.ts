import type { Response } from "express";
import type { Request } from "firebase-functions/v2/https";
import { logger } from "firebase-functions";
import type { ZodType } from "zod";
import { ZodError } from "zod";

import { ApiError } from "./errors.js";
import { runCors } from "./cors.js";

type Method = "DELETE" | "GET" | "PATCH" | "POST" | "PUT";

type HandlerContext<TBody> = {
  body: TBody;
  req: Request;
  res: Response;
};

type HandlerResult =
  | null
  | undefined
  | boolean
  | number
  | string
  | Record<string, unknown>
  | unknown[];

type MaybePromise<T> = T | Promise<T>;

type HandlerOptions<TBody> = {
  methods?: Method[];
  schema?: ZodType<TBody>;
  handler: (context: HandlerContext<TBody>) => MaybePromise<HandlerResult>;
};

export function httpHandler<TBody = unknown>({
  methods = ["POST"],
  schema,
  handler,
}: HandlerOptions<TBody>) {
  return async (req: Request, res: Response): Promise<void> => {
    try {
      await runCors(req, res);

      if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
      }

      if (!methods.includes(req.method as Method)) {
        res.set("Allow", methods.join(", "));
        throw new ApiError(405, "Method not allowed.", "api/method-not-allowed");
      }

      const body = schema ? schema.parse(req.body) : (req.body as TBody);
      const data = await handler({ body, req, res });

      if (!res.headersSent) {
        res.status(200).json({ ok: true, data: data ?? null });
      }
    } catch (error) {
      sendError(res, error);
    }
  };
}

function sendError(res: Response, error: unknown): void {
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
