import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout } from "@/components/Callout";
import { JsonLd } from "@/components/JsonLd";
import { getProject, projects } from "@/data/projects";
import { pageMetadata, projectSchema } from "@/lib/seo";
import styles from "../../pages.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} Case Study`,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: `/og/projects/${project.slug}.jpg`,
    keywords: [...project.skills, "business analyst case study"],
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumbs}>
        <Breadcrumbs
          trail={[
            { label: "Projects", href: "/projects" },
            { label: project.title, href: `/projects/${project.slug}` },
          ]}
        />
      </div>
      <JsonLd data={projectSchema(project)} />

      <div className={styles.split}>
        <article className={styles.article}>
          <p className={styles.badge}>Professional</p>
          <h1 className="display">{project.title}</h1>
          <p className={styles.byline}>
            {project.context} · {project.company}
          </p>
          <p className={styles.lead}>{project.summary}</p>
          <div className={`${styles.actions} ${styles.leadActions}`}>
            <Link className={styles.primary} href="/#contact">
              Talk to me about a project like this
            </Link>
          </div>
          <div className={styles.body}>
            {project.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className={styles.chips} aria-label="Skills used">
            {project.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>

        <aside className={styles.related}>
          <h2 className={styles.label}>Other projects</h2>
          {projects
            .filter((other) => other !== project)
            .map((other) => (
              <Link key={other.slug} href={`/projects/${other.slug}`}>
                <strong>{other.title}</strong>
                <span>
                  {other.context} · {other.company}
                </span>
              </Link>
            ))}
        </aside>
      </div>

      <Callout />
    </div>
  );
}
