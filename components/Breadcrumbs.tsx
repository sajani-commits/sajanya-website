import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import styles from "./Breadcrumbs.module.css";

type Crumb = { label: string; href: string };

/** The trail to the current page. Home is added automatically and the last item is the page itself. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const items = [{ label: "Home", href: "/" }, ...trail];

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <JsonLd data={breadcrumbSchema(items)} />
      <ol>
        {items.map((item, index) => (
          <li key={item.href}>
            {index < items.length - 1 ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
