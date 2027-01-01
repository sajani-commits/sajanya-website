import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { Icon } from "./icons";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <p className={styles.name}>
        <span className={styles.inner}>
          <small>I am</small> {site.firstName}
        </span>
      </p>
      <div className={styles.band} />
      <Image
        className={styles.portrait}
        src="/images/sajanya-hero.webp"
        alt="Sajanya Nandakumar, business analyst in Sri Lanka, in a black blazer with her arms crossed"
        width={810}
        height={1145}
        sizes="(min-width: 760px) 42vw, 100vw"
        preload
      />
      <h1 className={`display ${styles.headline}`}>Business Analyst who also manages the project.</h1>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/#projects">
          My Projects
        </Link>
        <Link className={styles.secondary} href="/#contact">
          Let&apos;s Talk <Icon name="chat" />
        </Link>
      </div>
    </section>
  );
}
