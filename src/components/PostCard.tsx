import Link from "next/link";
import { Post, fmtDate } from "@/lib/data";
import { Cover } from "./Art";

export default function PostCard({ p, feature = false }: { p: Post; feature?: boolean }) {
  return (
    <Link href={`/blog/${p.slug}`} className={`post ${feature ? "feature" : ""}`}>
      <div className="cover-box">
        <Cover scene={p.scene} src={p.image} alt={p.caption} />
      </div>
      <div className="post-body">
        <span className="mono post-meta">{p.tag} · {p.readMins} min</span>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <span className="mono post-by">{p.author} / {fmtDate(p.date)}</span>
      </div>
    </Link>
  );
}
