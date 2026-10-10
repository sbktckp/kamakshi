import Image from "next/image";
import Link from "next/link";
import { ceremony } from "@/lib/team";
import PostCard from "@/components/PostCard";
import EventCard from "@/components/EventCard";
import Reveal from "@/components/Reveal";
import PledgeTree from "@/components/PledgeTree";
import Manifesto from "@/components/Manifesto";
import PlusCta from "@/components/PlusCta";
import Sticker from "@/components/Sticker";
import Ledger from "@/components/Ledger";
import { events, posts } from "@/lib/data";

const progs = [
  ["01", "Conversations", "Open mics, circles and panels where every voice gets a turn, and the loud ones learn to listen.", "var(--indigo)"],
  ["02", "Safety", "Self-defence, know-your-rights guides and a clear map of who to call, and when.", "var(--crimson)"],
  ["03", "Mentorship", "Seniors, alumni and faculty pairing with students who need a branch to climb.", "var(--leaf-deep)"],
  ["04", "Campaigns", "Awareness drives that turn a pledge on a poster into a habit in a hostel corridor.", "var(--ink)"],
];

export default function Home() {
  const upcoming = events.filter((e) => e.status === "upcoming").slice(0, 2);
  const tilts = [-1.8, 1.2, -0.8];
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="strip mono">
            <span>Issue Nº 01</span>
            <span>KIIT · Bhubaneswar</span>
            <span>Free · Take one</span>
          </div>
          <div className="hero-grid">
            <div>
              <h1>
                <span className="ln"><span style={{ ["--i" as string]: 0 }}>Rooted in</span></span>
                <span className="ln"><span style={{ ["--i" as string]: 1 }}><mark>respect.</mark></span></span>
                <span className="ln"><span style={{ ["--i" as string]: 2 }}>Reaching</span></span>
                <span className="ln"><span style={{ ["--i" as string]: 3 }}><em>together.</em></span></span>
              </h1>
              <p className="lead">
                Kamakshi &amp; HeForShe is KIIT&apos;s society for gender equality: one conversation, every gender, a
                campus where everyone can grow to full height.
              </p>
              <div className="cta">
                <Link href="/join" className="btn">Become an ally →</Link>
                <Link href="/blog" className="btn btn-alt">Read the zine</Link>
              </div>
            </div>
            <div className="plate-wrap" id="pledge">
              <PledgeTree />
              <Sticker />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingBlock: "3.5rem" }}>
        <Ledger />
      </section>

      <Manifesto />

      <section className="wrap section">
        <Reveal>
          <p className="label mono">§ 02 · Programmes</p>
          <h2>What we actually do.</h2>
        </Reveal>
        <div className="progs">
          {progs.map(([n, t, d, c], i) => (
            <Reveal key={t} delay={i * 70}>
              <Link href="/events" className="prog" style={{ ["--c" as string]: c }}>
                <span className="mono n">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="arrow">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <Reveal>
            <p className="label mono">§ 03 · Events</p>
            <h2>Admit all.</h2>
          </Reveal>
          <Link href="/events" className="more">Every event →</Link>
        </div>
        <div className="tickets two">
          {upcoming.map((e, i) => (
            <Reveal key={e.title} kind="stamp" delay={i * 120}>
              <EventCard e={e} tilt={tilts[i]} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <Reveal>
            <p className="label mono">§ 04 · The zine</p>
            <h2>Read, then act.</h2>
          </Reveal>
          <Link href="/blog" className="more">All posts →</Link>
        </div>
        <div className="posts two">
          {posts.slice(0, 2).map((p, i) => (
            <Reveal key={p.slug} delay={i * 90} className={i === 0 ? "feature-wrap" : ""}>
              <PostCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="lead-teaser">
          <Reveal>
            <p className="label mono">Leadership · 2026–27</p>
            <h2>Three presidents. Three vice presidents. One society.</h2>
            <p className="lead" style={{ marginTop: 0 }}>
              Meet Anand, Riyansha, Rajashree, Nandini, Krishna and Aanya, the team steering Kamakshi this year, in their own words.
            </p>
            <div className="cta">
              <Link href="/team" className="btn">Meet the team →</Link>
            </div>
          </Reveal>
          <Reveal kind="stamp">
            <div className="ceremony-img">
              <Image src={ceremony.img} alt={ceremony.alt} fill sizes="(max-width: 900px) 100vw, 640px" />
            </div>
          </Reveal>
        </div>
      </section>

      <PlusCta />
    </>
  );
}
