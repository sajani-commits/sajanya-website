import { AnalyticsChoice } from "@/components/Analytics";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "../pages.module.css";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What this website collects when you use the contact form or browse, why, how long it is kept, and how to ask for your details to be deleted.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <Breadcrumbs trail={[{ label: "Privacy policy", href: "/privacy" }]} />
      <div className={styles.prose}>
        <header className={styles.head}>
          <h1 className="display">Privacy policy</h1>
          <p>Last updated 30 December 2026</p>
        </header>

        <p>
          This is the personal website of {site.name}, {site.location}. I am responsible for the information collected
          here. For any question about it, email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>What I collect</h2>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address and message, and your company and phone number if you
            choose to add them.
          </li>
          <li>
            <strong>Protection against abuse:</strong> a scrambled version of your IP address, used only to limit how
            many times a form can be sent.
          </li>
          <li>
            <strong>Analytics:</strong> if you agree to it, Google Analytics uses cookies to count visits and show which
            pages are read. It does not run unless you say yes.
          </li>
        </ul>

        <h2>Why I collect it</h2>
        <p>
          I use your message and contact details to reply to you. I use analytics to improve the website. I do not sell
          your information or use it for advertising.
        </p>

        <h2>Who else handles it</h2>
        <p>
          The companies that host this website, store its messages and deliver its email process the information on my
          behalf. Google processes analytics data if you agreed to it. Some of these companies keep data outside Sri
          Lanka.
        </p>

        <h2>How long it is kept</h2>
        <p>
          Contact messages saved on this website are deleted after 12 months at the latest. The scrambled IP address is
          only used for the time limit on the form and is then removed.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete the information I hold about you by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. {site.replyPromise}
        </p>
        <AnalyticsChoice />
      </div>
    </div>
  );
}
