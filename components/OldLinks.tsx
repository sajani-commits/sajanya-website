"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** The old website used addresses like /#blog/some-post. The server never sees that part, so forward it here. */
export function OldLinks({ projects, posts }: { projects: string[]; posts: string[] }) {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const post = hash.replace(/^blog\//, "");
    if (hash === "blog") router.replace("/blog");
    else if (hash === "all-projects") router.replace("/projects");
    else if (projects.includes(hash)) router.replace(`/projects/${hash}`);
    else if (posts.includes(post)) router.replace(`/blog/${post}`);
  }, [router, projects, posts]);

  return null;
}
