import cors from "cors";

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

export function runCors(req, res) {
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

function getAllowedOrigins() {
  return allowedOrigins
    .value()
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}
