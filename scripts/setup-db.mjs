// Creates the tables in db/schema.sql. Safe to run more than once.
import { readFile } from "node:fs/promises";
import postgres from "postgres";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing from .env.local");
  process.exit(1);
}

const url = new URL(process.env.DATABASE_URL);
const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
url.search = "";

const sql = postgres(url.toString(), {
  ssl: isLocal ? false : { rejectUnauthorized: true },
  max: 1,
  onnotice: () => {},
});

try {
  await sql.unsafe(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
  console.log("Database is ready.");
} catch (error) {
  console.error("Could not set up the database:", error.message);
  process.exitCode = 1;
} finally {
  await sql.end();
}
