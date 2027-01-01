import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import cards from "@/components/ProjectCard.module.css";
import { faqs } from "@/data/faqs";
import { projects } from "@/data/projects";
import { faqSchema, pageMetadata } from "@/lib/seo";
import styles from "../pages.module.css";

export const metadata = pageMetadata({
  title: "Business Analysis & Project Management Case Studies",
  description:
    "Nine case studies by a business analyst in Sri Lanka: client websites, requirement changes, risk management, CRM tracking and order fulfilment.",
  path: "/projects",
  keywords: [
    "business analyst case studies",
    "business analyst portfolio",
    "project management case studies",
    "requirements gathering example",
  ],
});

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <Breadcrumbs trail={[{ label: "Projects", href: "/projects" }]} />

      <header className={styles.head}>
        <h1 className="display">All projects</h1>
        <p>
          Business analysis and project management case studies from client websites, an education platform, CRM and
          operations work in Sri Lanka. Each one covers the challenge, my role and what came out of it.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/#contact">
            Let&apos;s talk
          </Link>
          <Link className={styles.secondary} href="/blog">
            Read the blog
          </Link>
        </div>
      </header>

      <div className={styles.projects}>
        {projects.map((project) => (
          <article key={project.slug} className={cards.card}>
            <h2 className="display">{project.title}</h2>
            <p>{project.summary}</p>
            <Link href={`/projects/${project.slug}`} aria-label={`Read more about ${project.title}`}>
              Read more →
            </Link>
          </article>
        ))}
      </div>

      <section className={styles.faq} aria-labelledby="faq">
        <JsonLd data={faqSchema(faqs)} />
        <h2 className="display" id="faq">
          Frequently asked questions
        </h2>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
