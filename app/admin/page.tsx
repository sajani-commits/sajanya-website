import { redirect } from "next/navigation";
import { LogoutButton, MessageActions } from "@/components/AdminActions";
import { isAdmin } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";
import { listMessages } from "@/lib/messages";
import styles from "./admin.module.css";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Colombo",
});

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const messages = hasDatabase() ? await listMessages() : [];
  const unread = messages.filter((message) => !message.read_at).length;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className="display">Messages</h1>
          <p>
            {messages.length} in total, {unread} unread
          </p>
        </div>
        <LogoutButton />
      </header>

      {!hasDatabase() && <p>Add DATABASE_URL to store messages here.</p>}
      {hasDatabase() && messages.length === 0 && <p>No messages yet.</p>}

      <ul className={styles.list}>
        {messages.map((message) => (
          <li key={message.id} className={message.read_at ? undefined : styles.unread}>
            <div className={styles.sender}>
              <strong>{message.name}</strong>
              <time dateTime={message.created_at.toISOString()}>{dateFormat.format(message.created_at)}</time>
            </div>
            <p className={styles.contact}>
              <a href={`mailto:${encodeURIComponent(message.email)}`}>{message.email}</a>
              {message.phone && <span>{message.phone}</span>}
              {message.company && <span>{message.company}</span>}
            </p>
            <p className={styles.text}>{message.message}</p>
            <MessageActions id={message.id} isRead={Boolean(message.read_at)} />
          </li>
        ))}
      </ul>
    </main>
  );
}
