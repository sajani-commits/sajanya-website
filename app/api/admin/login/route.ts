import { cookies } from "next/headers";
import { checkCredentials, isAdminConfigured } from "@/lib/auth";
import { limits, withinLimit } from "@/lib/rate-limit";
import { assertSameOrigin, clientKey, errorResponse, readJson, RequestError } from "@/lib/request";
import { SESSION_COOKIE, createSession, sessionCookieOptions } from "@/lib/session";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!isAdminConfigured()) throw new RequestError(503, "Admin access is not set up yet.");
    if (!(await withinLimit(limits.login, clientKey(request)))) {
      throw new RequestError(429, "Too many attempts. Please try again in 15 minutes.");
    }

    const input = loginSchema.safeParse(await readJson(request));
    if (!input.success || !(await checkCredentials(input.data.email, input.data.password))) {
      throw new RequestError(401, "Wrong email or password.");
    }

    const store = await cookies();
    store.set(SESSION_COOKIE, await createSession(), sessionCookieOptions);
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
