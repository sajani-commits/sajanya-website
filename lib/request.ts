import "server-only";
import { createHash } from "node:crypto";

const MAX_BODY = 20_000;

export class RequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Browsers always send Origin on these requests, so anything else is not our own page. */
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    // malformed header, rejected below
  }
  if (!originHost || originHost !== host) throw new RequestError(403, "Request not allowed.");
}

export async function readJson(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    throw new RequestError(415, "Send JSON.");
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) {
    throw new RequestError(413, "Message is too long.");
  }
  const body = await request.text();
  if (body.length > MAX_BODY) throw new RequestError(413, "Message is too long.");
  try {
    return JSON.parse(body);
  } catch {
    throw new RequestError(400, "Invalid request.");
  }
}

/** A hash of the visitor's address, so the address itself is never stored. */
export function clientKey(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return createHash("sha256")
    .update(`${process.env.SESSION_SECRET ?? ""}:${ip ?? "unknown"}`)
    .digest("hex")
    .slice(0, 32);
}

export function errorResponse(error: unknown) {
  if (error instanceof RequestError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error(error);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
