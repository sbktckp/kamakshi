"use client";
import { useState } from "react";
import PostCard from "./PostCard";
import Reveal from "./Reveal";
import type { Post } from "@/lib/data";

// Filter chips. Production: same filter, but driven by a Supabase query on `posts.tag`.
export default function BlogList({ posts }: { posts: Post[] }) {
  const tags = ["All", ...Array.from(new Set(posts.map((p) => p.tag)))];
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? posts : posts.filter((p) => p.tag === tag);

  return (
    <>
      <div className="chips" role="tablist" aria-label="Filter posts">
        {tags.map((t) => (
          <button key={t} role="tab" aria-selected={tag === t} className={`mono ${tag === t ? "on" : ""}`} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="posts" key={tag}>
        {shown.map((p, i) => (
          <Reveal key={p.slug} delay={i * 90} className={i === 0 && tag === "All" ? "span-all" : ""}>
            <PostCard p={p} feature={i === 0 && tag === "All"} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
