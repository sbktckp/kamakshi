import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Art";
import PostCard from "@/components/PostCard";
import { posts, fmtDate } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.excerpt };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const i = posts.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = posts[i];
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <header className="art-head">
        <div className="wrap narrow">
          <Link href="/blog" className="back">← The zine</Link>
          <p className="label mono" style={{ marginTop: "1.5rem" }}>{p.tag} · {p.readMins} min read</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.excerpt}</p>
          <div className="byline mono">
            <span className="by-av">{p.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
            <span>{p.author}</span>
            <span style={{ opacity: 0.6 }}>{p.role}</span>
            <span>{fmtDate(p.date)}</span>
          </div>
        </div>
        <figure className="wrap hero-img">
          <div className="hero-frame"><Cover scene={p.scene} src={p.image} alt={p.caption} /></div>
          <figcaption className="mono">{p.caption}</figcaption>
        </figure>
      </header>

      <article className="wrap narrow prose">
        {p.body.map((line, k) => {
          if (line.startsWith("## ")) return <h2 key={k}>{line.slice(3)}</h2>;
          if (line.startsWith("> ")) return <blockquote key={k} className="pull">{line.slice(2)}</blockquote>;
          return <p key={k}>{line}</p>;
        })}
        <div className="endmark" aria-hidden="true">✦</div>
        <div className="after">
          <p className="mono">Read, then act.</p>
          <Link href="/#pledge" className="btn">Plant a leaf on the tree →</Link>
        </div>
      </article>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="label mono">Keep reading</p>
        <div className="posts">
          {more.map((m) => <PostCard key={m.slug} p={m} />)}
        </div>
      </section>
    </>
  );
}
