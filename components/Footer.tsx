import Link from "next/link";
import { site } from "@/data/site";
import { Icon, type IconName } from "./icons";
import styles from "./Footer.module.css";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/#about", label: "About", icon: "user" },
  { href: "/#experience", label: "Experience", icon: "briefcase" },
  { href: "/projects", label: "Projects", icon: "grid" },
  { href: "/blog", label: "Blog", icon: "document" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.intro}>
          <Link href="/" className={styles.name}>
            {site.firstName} <em>Nandakumar</em>
          </Link>
          <div className={styles.actions}>
            <a className={styles.download} href={site.cv} download>
              ↓ Download CV
            </a>
            <a className={styles.linkedin} href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile">
              in
            </a>
          </div>
        </div>

        <nav className={styles.links} aria-label="Footer">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <Icon name={link.icon} />
              {link.label}
            </Link>
          ))}
        </nav>

        <address className={styles.contact}>
          <a href={`mailto:${site.email}`}>
            <span>
              <Icon name="mail" />
            </span>
            {site.email}
          </a>
          <a href={site.phoneHref}>
            <span>
              <Icon name="phone" />
            </span>
            {site.phone}
          </a>
          <p>
            <span>
              <Icon name="pin" />
            </span>
            {site.location}
          </p>
        </address>
      </div>

      <p className={styles.legal}>
        © {new Date().getFullYear()} {site.name}. <Link href="/privacy">Privacy policy</Link>
      </p>
    </footer>
  );
}
