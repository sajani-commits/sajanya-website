import type { Metadata } from "next";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { OldLinks } from "@/components/OldLinks";
import { ProjectReel } from "@/components/ProjectReel";
import { ScrollGuide } from "@/components/ScrollGuide";
import { Story } from "@/components/Story";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { homeSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.title,
    description: site.description,
    path: "/",
    keywords: site.keywords,
  }),
  title: { absolute: site.title },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <OldLinks projects={projects.map(({ slug }) => slug)} posts={posts.map(({ slug }) => slug)} />
      <ScrollGuide />
      <Hero />
      <Story />
      <Experience />
      <ProjectReel projects={projects.map(({ slug, title, summary }) => ({ slug, title, summary }))} />
      <Contact />
      <BackToTop />
    </>
  );
}
