import Link from "next/link";
import styles from "@/app/(site)/pages.module.css";
import { site } from "@/data/site";

export function Callout() {
  return (
    <aside className={styles.callout}>
      <h2 className="display">Have a role or a project in mind?</h2>
      <p>Tell me a little about it. {site.replyPromise}</p>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/#contact">
          Let&apos;s talk
        </Link>
        <a className={styles.secondary} href={site.cv} download>
          Download CV
        </a>
      </div>
    </aside>
  );
}
