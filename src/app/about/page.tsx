import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About" };

const inks = [
  ["Indigo", "#4B2E83", "var(--indigo)", "Dignity", "Purple was the colour of the suffrage movement: a promise that every person is owed respect. It is our structure and our roots."],
  ["Leaf", "#6AB42D", "var(--leaf-deep)", "Hope", "Suffrage green meant hope. Here it is the grass under our tree and every leaf somebody plants. It only ever appears where something is growing."],
  ["Crimson", "#D6004F", "var(--crimson)", "Action", "The arrow in the HeForShe mark points up and out: do something. We use crimson sparingly, only on things you can click, sign or join."],
  ["Ink", "#17141F", "var(--ink)", "Solidarity", "The black block in the HeForShe plus is the ally, standing shoulder to shoulder. It is our text, our borders, and every hard shadow."],
];

export default function About() {
  return (
    <>
      <PageHead
        plate="Plate 01 · About"
        title={<>A tree with deep roots and <em>wide arms.</em></>}
        lead="Kamakshi is KIIT's student society for gender equality and part of the global HeForShe movement started by UN Women."
      />

      <div className="wrap section">
        <div className="narrow" style={{ margin: 0 }}>
          <Reveal>
            <p className="label mono">The name</p>
            <h2>Kamakshi: the one with loving eyes.</h2>
            <p className="lead" style={{ marginTop: 0 }}>
              We chose a name that is about attention, about really seeing the person next to you. Our logo is a woman
              whose arms become branches, standing on green ground, beside the HeForShe plus. Strength that grows
              outward, and allies who stand beside her.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <p className="label mono">The design</p>
          <h2>Why this site looks like a zine.</h2>
          <p className="lead" style={{ marginTop: 0 }}>
            Movements have always spread on photocopied pamphlets. Our logo already uses four flat inks, so we printed
            the whole site with them: no gradients, no glow, just ink on newsprint. Every colour has a job.
          </p>
        </Reveal>
        <div className="inks">
          {inks.map(([name, hex, c, word, why], i) => (
            <Reveal key={name} kind="stamp" delay={i * 100}>
              <div className="ink-card">
                <div className="sw" style={{ ["--c" as string]: c }}>
                  <span className="mono">{hex}</span>
                </div>
                <div className="body">
                  <h3>{name} = {word}</h3>
                  <p style={{ marginTop: "0.6rem", fontSize: "0.97rem" }}>{why}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="overprint" aria-hidden="true"><i /><i /><i /></div>
        <p className="mono" style={{ opacity: 0.6 }}>Overprint: where inks overlap they mix, like two people on the same side. (Hover.)</p>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <h2>Two voices, one page.</h2>
          <p className="lead" style={{ marginTop: 0, marginBottom: "2rem" }}>
            Headlines are set in a soft serif with curves like branches: Kamakshi&apos;s rooted, human voice. Body text
            is a clean sans, the modern global voice of HeForShe. They share every page, as He and She do.
          </p>
        </Reveal>
        <div className="specimen">
          <div className="spec"><div className="big">Aa</div><p className="mono">Fraunces · headlines · Kamakshi</p></div>
          <div className="spec sans"><div className="big">Aa</div><p className="mono">Hanken Grotesk · body · HeForShe</p></div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <h2>What we stand for</h2>
        <div className="vals">
          {[["Roots", "Respect and dignity for everyone, whoever they are.", "var(--indigo)"], ["Growth", "Mentorship, skills and spaces that help people flourish.", "var(--leaf-deep)"], ["Allyship", "Equality is a shared effort. Everyone has a part to play.", "var(--crimson)"]].map(([t, d, c], i) => (
            <Reveal key={t} delay={i * 100}>
              <div className="val" style={{ ["--c" as string]: c }}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
