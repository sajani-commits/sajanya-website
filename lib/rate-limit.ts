import "server-only";
import { db, hasDatabase } from "./db";

type Limit = { name: string; max: number; minutes: number };

export const limits = {
  contact: { name: "contact", max: 5, minutes: 30 },
  login: { name: "login", max: 5, minutes: 15 },
} satisfies Record<string, Limit>;

const memory = new Map<string, { hits: number; resetsAt: number }>();

/** Counts this attempt and says whether it is still within the limit. */
export async function withinLimit(limit: Limit, client: string) {
  const key = `${limit.name}:${client}`;
  const hits = await countAttempt(key, limit.minutes);
  return hits <= limit.max;
}

async function countAttempt(key: string, minutes: number) {
  if (!hasDatabase()) return countInMemory(key, minutes);
  try {
    return await countInDatabase(key, minutes);
  } catch (error) {
    // A database problem should not switch the limit off
    console.error("Rate limit is using memory:", error);
    return countInMemory(key, minutes);
  }
}

// Shared by every server instance
async function countInDatabase(key: string, minutes: number) {
  const sql = db();
  const [row] = await sql<{ hits: number }[]>`
    insert into rate_limits (key, hits, resets_at)
    values (${key}, 1, now() + make_interval(mins => ${minutes}))
    on conflict (key) do update set
      hits = case when rate_limits.resets_at < now() then 1 else rate_limits.hits + 1 end,
      resets_at = case when rate_limits.resets_at < now() then excluded.resets_at else rate_limits.resets_at end
    returning hits
  `;
  if (row?.hits === 1) await sql`delete from rate_limits where resets_at < now()`;
  return row?.hits ?? 1;
}

// Per instance, for when there is no database
function countInMemory(key: string, minutes: number) {
  const now = Date.now();
  for (const [name, entry] of memory) if (entry.resetsAt < now) memory.delete(name);

  const entry = memory.get(key) ?? { hits: 0, resetsAt: now + minutes * 60_000 };
  entry.hits += 1;
  memory.set(key, entry);
  return entry.hits;
}
