import "server-only";
import { timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { verifyPassword } from "./password";
import { RequestError } from "./request";
import { SESSION_COOKIE, isValidSession } from "./session";

export const isAdminConfigured = () =>
  Boolean(
    process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && (process.env.SESSION_SECRET?.length ?? 0) >= 32,
  );

const digest = (value: string) => createHash("sha256").update(value.trim().toLowerCase()).digest();

export async function checkCredentials(email: string, password: string) {
  // Always check both, so the response time does not reveal which one was wrong
  const emailMatches = timingSafeEqual(digest(email), digest(process.env.ADMIN_EMAIL ?? ""));
  const passwordMatches = await verifyPassword(password, process.env.ADMIN_PASSWORD_HASH ?? "");
  return emailMatches && passwordMatches;
}

export async function isAdmin() {
  const store = await cookies();
  return isValidSession(store.get(SESSION_COOKIE)?.value);
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new RequestError(401, "Please sign in.");
}
