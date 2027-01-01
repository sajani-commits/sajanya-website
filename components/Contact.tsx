import Image from "next/image";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";
import { Icon } from "./icons";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.columns}>
        <div className={styles.details}>
          <h2 className="display">
            Let’s get
            <br />
            connected.
          </h2>

          <div className={styles.person}>
            <Image
              src="/images/sajanya-contact.webp"
              alt="Portrait of Sajanya Nandakumar"
              width={58}
              height={58}
              sizes="116px"
            />
            <strong>{site.name}</strong>
          </div>

          <ul>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener">
                <span>in</span>
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <span>
                  <Icon name="mail" />
                </span>
                {site.email}
              </a>
              <CopyButton value={site.email} label="Copy email address" />
            </li>
            <li>
              <a href={site.phoneHref}>
                <span>
                  <Icon name="phone" />
                </span>
                {site.phone}
              </a>
              <CopyButton value={site.phone} label="Copy phone number" />
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
