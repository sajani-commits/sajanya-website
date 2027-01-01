import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostList } from "@/components/PostList";
import { posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";
import styles from "../pages.module.css";

export const metadata = pageMetadata({
  title: "Business Analysis & Project Management Blog",
  description:
    "Articles on requirements gathering, scope creep, status updates, AI in project teams and business analyst careers in Sri Lanka.",
  path: "/blog",
  keywords: posts.map((post) => post.keyword),
});

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <Breadcrumbs trail={[{ label: "Blog", href: "/blog" }]} />
      <header className={styles.head}>
        <h1 className="display">Blog</h1>
        <p>
          Practical notes on business analysis and project management: requirements gathering, scope, stakeholder
          communication and what is changing in the industry.
        </p>
      </header>
      <PostList
        posts={posts.map(({ slug, title, category, description, image, minutes }) => ({
          slug,
          title,
          category,
          description,
          image,
          minutes,
        }))}
      />
    </div>
  );
}
