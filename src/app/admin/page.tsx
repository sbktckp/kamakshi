"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { posts as seed, Post } from "@/lib/data";

// Demo only: state lives in memory. Production: Supabase Auth + `posts` table with RLS.
export default function Admin() {
  const [list, setList] = useState<(Post & { draft?: boolean })[]>(seed);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const add = (draft: boolean) => {
    if (!title.trim()) return;
    setList([
      {
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        excerpt: body.slice(0, 120),
        role: "Admin",
        scene: "tree",
        caption: "Illustration: the Kamakshi tree.",
        author: "You",
        date: new Date().toISOString(),
        tag: "New",
        readMins: Math.max(1, Math.round(body.split(" ").length / 200)),
        body: [body],
        draft,
      },
      ...list,
    ]);
    setTitle("");
    setBody("");
  };

  return (
    <>
      <PageHead plate="Back room · demo" title={<>Press <em>room.</em></>} lead="Write, publish or save a draft. In production this sits behind Supabase Auth." />
      <div className="wrap narrow section">
        <div className="pform">
          <label>Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <label>Body<textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} /></label>
          <div className="cta" style={{ marginTop: 0 }}>
            <button className="btn" onClick={() => add(false)}>Publish</button>
            <button className="btn btn-alt" onClick={() => add(true)}>Save draft</button>
          </div>
        </div>
        <h2 style={{ marginTop: "4rem" }}>Posts ({list.length})</h2>
        <div>
          {list.map((p) => (
            <div key={p.slug} className="row">
              <span>{p.title}</span>
              <span className={`pill ${p.draft ? "draft" : "live"}`}>{p.draft ? "Draft" : "Live"}</span>
              <button className="link" onClick={() => setList(list.filter((x) => x.slug !== p.slug))}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
