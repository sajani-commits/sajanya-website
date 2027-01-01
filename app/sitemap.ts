import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/projects`, priority: 0.9 },
    { url: `${site.url}/blog`, priority: 0.8 },
    ...projects.map((project) => ({ url: `${site.url}/projects/${project.slug}`, priority: 0.7 })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.publishedAt,
      priority: 0.6,
    })),
    { url: `${site.url}/privacy`, priority: 0.1 },
  ];
}
