"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/data/posts";
import styles from "./PostList.module.css";

const filters = ["All articles", "Industry news", "Problem & solution"] as const;

type Props = { posts: Pick<Post, "slug" | "title" | "category" | "description" | "image" | "minutes">[] };

export function PostList({ posts }: Props) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All articles");
  const visible = posts.filter((post) => filter === "All articles" || post.category === filter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter articles">
        {filters.map((name) => (
          <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {visible.map((post, index) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
            <Image
              src={post.image}
              alt={`Cover image for the article: ${post.title}`}
              width={1280}
              height={720}
              sizes="(min-width: 1100px) 30vw, (min-width: 760px) 45vw, 90vw"
              loading={index < 3 ? "eager" : "lazy"}
            />
            <div>
              <p className={styles.category}>{post.category}</p>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <p className={styles.meta}>
                {post.minutes} min read <strong>Read article →</strong>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
