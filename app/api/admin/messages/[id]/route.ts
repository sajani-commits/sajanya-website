import { requireAdmin } from "@/lib/auth";
import { deleteMessage, setMessageRead } from "@/lib/messages";
import { assertSameOrigin, errorResponse, readJson, RequestError } from "@/lib/request";
import { messageIdSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

async function authorise(request: Request, { params }: Context) {
  assertSameOrigin(request);
  await requireAdmin();
  const id = messageIdSchema.safeParse((await params).id);
  if (!id.success) throw new RequestError(404, "Message not found.");
  return id.data;
}

export async function PATCH(request: Request, context: Context) {
  try {
    const id = await authorise(request, context);
    const body = await readJson(request);
    const read = Boolean(body && typeof body === "object" && "read" in body && body.read === true);
    if (!(await setMessageRead(id, read))) throw new RequestError(404, "Message not found.");
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, context: Context) {
  try {
    const id = await authorise(request, context);
    if (!(await deleteMessage(id))) throw new RequestError(404, "Message not found.");
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
