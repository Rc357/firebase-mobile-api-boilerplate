import cors from "cors";
import type { Response } from "express";
import type { Request } from "firebase-functions/v2/https";

import { allowedOrigins } from "../config/options.js";

const corsMiddleware = cors({
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    callback(null, getAllowedOrigins().includes(origin));
  },
});

export function runCors(req: Request, res: Response): Promise<void> {
  return new Promise((resolve, reject) => {
    corsMiddleware(req, res, (result) => {
      if (result instanceof Error) {
        reject(result);
        return;
      }

      resolve();
    });
  });
}

function getAllowedOrigins(): string[] {
  return allowedOrigins
    .value()
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}
