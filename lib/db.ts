import "server-only";
import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

export function db() {
  if (client) return client;
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

  const url = new URL(process.env.DATABASE_URL);
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
  // TLS is configured below, so the options in the connection string are not needed
  url.search = "";

  client = postgres(url.toString(), {
    ssl: isLocal ? false : { rejectUnauthorized: true },
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false, // needed behind a connection pooler
  });
  return client;
}
