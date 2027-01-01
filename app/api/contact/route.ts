import { hasDatabase } from "@/lib/db";
import { hasEmail, sendNotification } from "@/lib/email";
import { saveMessage } from "@/lib/messages";
import { limits, withinLimit } from "@/lib/rate-limit";
import { assertSameOrigin, clientKey, errorResponse, readJson, RequestError } from "@/lib/request";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!(await withinLimit(limits.contact, clientKey(request)))) {
      throw new RequestError(429, "Too many messages. Please try again later.");
    }

    const body = await readJson(request);

    // Hidden field that people never see. Bots fill it in, so act normal and drop the message.
    if (body && typeof body === "object" && "website" in body && body.website) {
      return Response.json({ ok: true });
    }

    const result = contactSchema.safeParse(body);
    if (!result.success) {
      const issue = result.error.issues[0];
      return Response.json(
        { error: issue?.message ?? "Please check the form.", field: issue?.path[0] ?? null },
        { status: 400 },
      );
    }

    const deliveries = [
      ...(hasDatabase() ? [saveMessage(result.data)] : []),
      ...(hasEmail() ? [sendNotification(result.data)] : []),
    ];
    const outcomes = await Promise.allSettled(deliveries);
    for (const outcome of outcomes) {
      if (outcome.status === "rejected") console.error("Contact message delivery failed:", outcome.reason);
    }

    // Only say thank you when the message really arrived somewhere
    if (!outcomes.some((outcome) => outcome.status === "fulfilled")) {
      throw new RequestError(503, "Your message could not be sent right now. Please email me instead.");
    }
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
