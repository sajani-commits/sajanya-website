import "server-only";
import type { ContactInput } from "./validation";

export const hasEmail = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL);

export async function sendNotification(input: ContactInput) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      reply_to: input.email,
      subject: `Website enquiry from ${input.name}`,
      // Plain text on purpose: nothing a visitor types can become HTML in the inbox
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Company: ${input.company || "-"}`,
        `Phone: ${input.phone || "-"}`,
        "",
        input.message,
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error(`Email service answered ${response.status}`);
}
