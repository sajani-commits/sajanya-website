import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout } from "@/components/Callout";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { pageMetadata, postSchema } from "@/lib/seo";
import styles from "../../pages.module.css";

type Props = { params: Promise<{ slug: string }> };

const monthAndYear = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    ...pageMetadata({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      image: `/og/blog/${post.slug}.jpg`,
      keywords: [post.keyword, "business analyst blog"],
      article: { publishedTime: post.publishedAt },
    }),
    // Article titles are long already, so leave the site name off
    title: { absolute: post.title },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumbs}>
        <Breadcrumbs
          trail={[
            { label: "Blog", href: "/blog" },
            { label: post.title, href: `/blog/${post.slug}` },
          ]}
        />
      </div>
      <JsonLd data={postSchema(post)} />

      <div className={styles.split}>
        <article className={styles.article}>
          <p className={styles.badge}>{post.category}</p>
          <h1 className="display">{post.title}</h1>
          <p className={styles.byline}>
            <Link href="/#about">{site.name}</Link> · {post.minutes} min read ·{" "}
            <time dateTime={post.publishedAt}>{monthAndYear.format(new Date(post.publishedAt))}</time>
          </p>
          <Image
            className={styles.cover}
            src={post.image}
            alt={`Cover image for the article: ${post.title}`}
            width={1280}
            height={720}
            sizes="(min-width: 860px) 46rem, 90vw"
            preload
          />
          <div className={styles.body}>
            {post.body.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          <div className={styles.sources}>
            <h2 className={styles.label}>Sources</h2>
            <ul>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener">
                    {source.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <aside className={styles.related}>
          <h2 className={styles.label}>More articles</h2>
          {posts
            .filter((other) => other !== post)
            .map((other) => (
              <Link key={other.slug} href={`/blog/${other.slug}`} className={styles.withImage}>
                <Image src={other.image} alt="" width={1280} height={720} sizes="96px" />
                <strong>{other.title}</strong>
              </Link>
            ))}
        </aside>
      </div>

      <Callout />
    </div>
  );
}
