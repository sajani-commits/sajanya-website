// Asks for an email and password and prints the lines to paste into .env.local.
// The password itself is never saved.
import { randomBytes, scryptSync } from "node:crypto";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) stdout.write(chunk);
    done();
  },
});
const rl = createInterface({ input: stdin, output, terminal: stdin.isTTY });
const lines = rl[Symbol.asyncIterator]();

async function ask(question, { secret = false } = {}) {
  stdout.write(question);
  hidden = secret;
  const { value = "" } = await lines.next();
  hidden = false;
  if (secret) stdout.write("\n");
  return value;
}

const email = (await ask("Admin email: ")).trim();
const password = await ask("Password (12 characters or more, not shown): ", { secret: true });
const repeated = await ask("Repeat the password: ", { secret: true });
rl.close();

if (!/^\S+@\S+\.\S+$/.test(email)) fail("That email does not look right.");
if (password.length < 12) fail("Use at least 12 characters.");
if (password !== repeated) fail("The passwords do not match.");

const salt = randomBytes(16);
const hash = scryptSync(password.normalize("NFKC"), salt, 64, {
  N: 2 ** 17,
  r: 8,
  p: 1,
  maxmem: 256 * 1024 * 1024,
});

console.log("\nAdd these three lines to .env.local and to your hosting settings:\n");
console.log(`ADMIN_EMAIL=${email}`);
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt.toString("base64url")}:${hash.toString("base64url")}`);
console.log(`SESSION_SECRET=${randomBytes(48).toString("base64url")}`);

function fail(reason) {
  console.error(reason);
  process.exit(1);
}
