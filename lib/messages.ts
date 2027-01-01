import "server-only";
import { db } from "./db";
import type { ContactInput } from "./validation";

export type Message = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  message: string;
  read_at: Date | null;
  created_at: Date;
};

export async function saveMessage(input: ContactInput) {
  const sql = db();
  await sql`
    insert into contact_messages (name, email, company, phone, message)
    values (${input.name}, ${input.email}, ${input.company || null}, ${input.phone || null}, ${input.message})
  `;
  // The privacy policy promises that messages are not kept for more than 12 months
  await sql`delete from contact_messages where created_at < now() - interval '12 months'`;
}

export async function listMessages() {
  return db()<Message[]>`
    select id, name, email, company, phone, message, read_at, created_at
    from contact_messages
    order by created_at desc
    limit 200
  `;
}

export async function setMessageRead(id: string, read: boolean) {
  const rows = await db()`
    update contact_messages set read_at = ${read ? new Date() : null} where id = ${id} returning id
  `;
  return rows.length > 0;
}

export async function deleteMessage(id: string) {
  const rows = await db()`delete from contact_messages where id = ${id} returning id`;
  return rows.length > 0;
}
