import { SignJWT, jwtVerify } from "jose";

const HOURS = 8;
const isProduction = process.env.NODE_ENV === "production";

// The __Host- prefix makes the browser refuse the cookie unless it is secure and tied to this exact host
export const SESSION_COOKIE = isProduction ? "__Host-session" : "session";

export const sessionCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "strict",
  path: "/",
  maxAge: HOURS * 60 * 60,
} as const;

// The password hash is part of the key, so changing the password signs everyone out
function signingKey() {
  const secret = process.env.SESSION_SECRET ?? "";
  if (secret.length < 32 || !process.env.ADMIN_PASSWORD_HASH) return null;
  return new TextEncoder().encode(secret + process.env.ADMIN_PASSWORD_HASH);
}

export async function createSession() {
  const key = signingKey();
  if (!key) throw new Error("Admin access is not configured");
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${HOURS}h`)
    .sign(key);
}

export async function isValidSession(token: string | undefined) {
  const key = signingKey();
  if (!token || !key) return false;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return payload.role === "admin";
  } catch {
    return false;
  }
}
