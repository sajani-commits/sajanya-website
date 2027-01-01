import "server-only";
import { scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// Same settings as scripts/create-admin.mjs
const OPTIONS: ScryptOptions = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

function derive(password: string, salt: Buffer, length: number) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, length, OPTIONS, (error, key) => (error ? reject(error) : resolve(key)));
  });
}

/** Checks a password against a stored "scrypt:salt:hash" value. */
export async function verifyPassword(password: string, stored: string) {
  const [scheme, salt, hash] = stored.split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;

  const expected = Buffer.from(hash, "base64url");
  const actual = await derive(password, Buffer.from(salt, "base64url"), expected.length);
  return timingSafeEqual(actual, expected);
}
