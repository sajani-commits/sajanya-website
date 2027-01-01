import type { Metadata } from "next";
import type { Post } from "@/data/posts";
import type { Project } from "@/data/projects";
import { skillGroups } from "@/data/experience";
import { site } from "@/data/site";

type PageInfo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  article?: { publishedTime: string };
};

/** Title, description, canonical address and social preview for one page. */
export function pageMetadata({ title, description, path, image, keywords, article }: PageInfo): Metadata {
  const images = [{ url: image ?? "/og/default.jpg", width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_GB",
      images,
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, authors: [site.name] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const absolute = (path: string) => new URL(path, site.url).toString();
const personId = `${site.url}/#person`;

const address = {
  "@type": "PostalAddress",
  addressLocality: "Kandana",
  addressCountry: "LK",
};

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  url: site.url,
  image: absolute("/images/sajanya-hero.webp"),
  jobTitle: "Business Analyst",
  description: site.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address,
  worksFor: { "@type": "Organization", name: "Zincat Technologies" },
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Colombo School of Computing" },
  knowsAbout: skillGroups.flatMap((group) => group.skills),
  knowsLanguage: ["English", "Tamil", "Sinhala"],
  sameAs: [site.linkedin],
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en" },
    { "@type": "ProfilePage", "@id": `${site.url}/#page`, url: site.url, mainEntity: { "@id": personId } },
    personSchema,
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: `${site.name}, Business Analysis and Project Management`,
      url: site.url,
      image: absolute("/og/default.jpg"),
      email: site.email,
      telephone: site.phone,
      address,
      areaServed: "Sri Lanka",
      founder: { "@id": personId },
    },
  ],
};

export function breadcrumbSchema(trail: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absolute(item.href),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function projectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: absolute(`/projects/${project.slug}`),
    image: absolute(`/og/projects/${project.slug}.jpg`),
    keywords: project.skills.join(", "),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
  };
}

export function postSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: absolute(post.image),
    datePublished: post.publishedAt,
    keywords: post.keyword,
    mainEntityOfPage: absolute(`/blog/${post.slug}`),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
    citation: post.sources.map((source) => source.url),
  };
}
