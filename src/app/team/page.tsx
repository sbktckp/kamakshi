import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { ceremony, leaders, type Leader } from "@/lib/team";

export const metadata: Metadata = { title: "Team" };

const tilts = [-1.6, 1.2, -0.8];

function Card({ l, i }: { l: Leader; i: number }) {
  return (
    <Reveal kind="stamp" delay={(i % 3) * 120}>
      <figure className="leader" style={{ ["--c" as string]: l.ink, ["--r" as string]: `${tilts[i % 3]}deg` }}>
        <div className="poster">
          <Image src={l.img} alt={l.alt} fill sizes="(max-width: 700px) 100vw, 380px" />
        </div>
        <figcaption className="sr-only">{l.name}, {l.role} {l.term}. {l.quote}</figcaption>
      </figure>
    </Reveal>
  );
}

export default function Team() {
  const presidents = leaders.filter((l) => l.role === "President");
  const vps = leaders.filter((l) => l.role === "Vice President");
  return (
    <>
      <PageHead
        plate="Plate 03 · Team"
        title={<>Meet the <em>leadership.</em></>}
        lead="The 2026–27 office-bearers of Kamakshi & HeForShe, KIIT: three Presidents and three Vice Presidents, in their own words."
      />

      <div className="wrap section">
        <Reveal>
          <p className="label mono">Presidents · 2026–27</p>
          <h2>The ones who set the course.</h2>
        </Reveal>
        <div className="leaders">{presidents.map((l, i) => <Card key={l.slug} l={l} i={i} />)}</div>

        <div style={{ marginTop: "6rem" }}>
          <Reveal>
            <p className="label mono">Vice Presidents · 2026–27</p>
            <h2>The ones who keep it moving.</h2>
          </Reveal>
          <div className="leaders">{vps.map((l, i) => <Card key={l.slug} l={l} i={i} />)}</div>
        </div>
      </div>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <p className="label mono">Induction · 2026–27</p>
          <h2>Welcomed on stage.</h2>
        </Reveal>
        <Reveal kind="stamp">
          <figure className="ceremony">
            <div className="ceremony-img">
              <Image src={ceremony.img} alt={ceremony.alt} fill sizes="(max-width: 1240px) 100vw, 1240px" />
            </div>
            <figcaption className="mono">{ceremony.caption}</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="wrap" style={{ paddingBottom: "5rem" }}>
        <div className="after">
          <p>Want to be part of the team? We&apos;re always looking for volunteers.</p>
          <Link href="/join" className="btn">Join us →</Link>
        </div>
      </section>
    </>
  );
}
