import { auth } from "../config/firebase.js";
import { unauthorized } from "./errors.js";

export async function requireAuth(req) {
  const authorization = req.header("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw unauthorized();
  }

  const idToken = authorization.slice("Bearer ".length).trim();

  if (!idToken) {
    throw unauthorized();
  }

  return auth.verifyIdToken(idToken, true);
}
