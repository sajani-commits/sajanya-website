import { cookies } from "next/headers";
import { assertSameOrigin, errorResponse } from "@/lib/request";
import { SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const store = await cookies();
    store.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
