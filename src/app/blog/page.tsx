import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import BlogList from "@/components/BlogList";
import { posts } from "@/lib/data";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHead plate="Plate 04 · The Zine" title={<>Stories, guides &amp; <em>voices.</em></>} lead="Perspectives from our members, and practical guides for students." />
      <div className="wrap section">
        <BlogList posts={posts} />
      </div>
    </>
  );
}
