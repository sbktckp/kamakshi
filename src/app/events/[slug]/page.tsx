import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Art";
import EventCard from "@/components/EventCard";
import Gallery from "@/components/Gallery";
import NotifyForm from "@/components/NotifyForm";
import RegisterForm from "@/components/RegisterForm";
import Reveal from "@/components/Reveal";
import { events, fmtLong } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return { title: e?.title, description: e?.blurb };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  if (!e) notFound();
  const past = e.status === "past";
  const others = events.filter((x) => x.slug !== e.slug && x.status === e.status).slice(0, 2);

  const Schedule = (
    <Reveal>
      <h2>Run of show</h2>
      <ol className="tl">
        {e.schedule.map((s) => (
          <li key={s.time}>
            <span className="mono">{s.time}</span>
            <span>{s.item}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  );

  return (
    <>
      <section className="ev-hero">
        <div className="wrap ev-hero-in">
          <div>
            <Link href="/events" className="back">← All events</Link>
            <p className="label mono" style={{ marginTop: "1.5rem" }}>{e.kind} · {past ? "Happened" : "Upcoming"}</p>
            <h1>{e.title}</h1>
            <dl className="facts">
              <div><dt className="mono">When</dt><dd>{fmtLong(e.date)}<br />{e.time}</dd></div>
              <div><dt className="mono">Where</dt><dd>{e.place}</dd></div>
              <div><dt className="mono">Cost</dt><dd>Free</dd></div>
            </dl>
          </div>
          <div className="ev-art">
            <Cover scene={e.scene} alt={`Illustration for ${e.title}`} />
          </div>
        </div>
      </section>

      <div className="wrap ev-layout">
        <div className="ev-main">
          {past && e.recap && (
            <Reveal>
              <p className="label mono">What happened</p>
              {e.recap.map((p, i) => <p key={i} className="ev-p">{p}</p>)}
              {e.stats && (
                <div className="ledger sm">
                  {e.stats.map((s, i) => (
                    <div key={s.label} className="led" style={{ ["--c" as string]: ["var(--indigo)", "var(--crimson)", "var(--leaf-deep)", "var(--ink)"][i % 4] }}>
                      <b>{s.n}</b>
                      <span className="mono">{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
              {e.highlights && (
                <>
                  <h2>Highlights</h2>
                  <ul className="ev-highlights">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                </>
              )}
              {e.quotes?.map((q) => (
                <blockquote key={q.who} className="pull">
                  “{q.text}”
                  <cite className="mono">{q.who}</cite>
                </blockquote>
              ))}
            </Reveal>
          )}

          {past && e.gallery && (
            <section className="ev-sec">
              <h2>Gallery</h2>
              <Gallery items={e.gallery} />
            </section>
          )}

          {!past && (
            <Reveal>
              <p className="label mono">About the event</p>
              {e.about.map((p, i) => <p key={i} className="ev-p">{p}</p>)}
            </Reveal>
          )}

          <section className="ev-sec">{Schedule}</section>

          <section className="ev-sec">
            <Reveal>
              <h2>{past ? "Who was there" : "Who's speaking"}</h2>
              <div className="speakers">
                {e.speakers.map((s, i) => (
                  <div key={s.name} className="speaker" style={{ ["--c" as string]: ["var(--indigo)", "var(--crimson)", "var(--leaf-deep)"][i % 3] }}>
                    <span className="sp-av">{s.name.replace(/^(Dr\.|Prof\.|Coach|Adv\.|Sgt\.)\s/, "").split(" ").map((w) => w[0]).join("")}</span>
                    <div>
                      <b>{s.name}</b>
                      <span className="mono">{s.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {e.know.length > 0 && (
            <section className="ev-sec">
              <Reveal>
                <h2>Good to know</h2>
                <div className="faq">
                  {e.know.map((k) => (
                    <details key={k.q}>
                      <summary>{k.q}</summary>
                      <p>{k.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            </section>
          )}
        </div>

        <aside className={`ev-aside ${past ? "" : "up"}`}>
          <div className="aside-card">
            {past ? (
              <>
                <p className="label mono">Registrations closed</p>
                <h3>{e.registered} of {e.capacity} seats were filled.</h3>
                <p style={{ margin: "0.8rem 0 1.4rem" }}>Missed it? Get a note when the next one opens.</p>
                <NotifyForm />
              </>
            ) : (
              <>
                <p className="label mono">Register · free</p>
                <h3>Reserve your seat</h3>
                <RegisterForm event={e} />
              </>
            )}
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <p className="label mono">{past ? "More from the archive" : "Also coming up"}</p>
          <div className="tickets">
            {others.map((o, i) => <EventCard key={o.slug} e={o} tilt={i ? 1 : -1} />)}
          </div>
        </section>
      )}
    </>
  );
}
