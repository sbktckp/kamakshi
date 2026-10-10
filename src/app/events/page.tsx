import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { events } from "@/lib/data";

export const metadata: Metadata = { title: "Events" };

export default function Events() {
  const tilts = [-1.5, 1, -0.7, 1.4];
  const up = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");
  return (
    <>
      <PageHead plate="Plate 02 · Events" title={<>Show up. <em>Speak up.</em></>} lead="Workshops, open mics and drives happening around campus. Every ticket is free. Open one for the full programme, speakers and registration." />
      <div className="wrap section">
        <h2>Upcoming <span className="count mono">{up.length}</span></h2>
        <div className="tickets">
          {up.map((e, i) => (
            <Reveal key={e.slug} kind="stamp" delay={i * 100}><EventCard e={e} tilt={tilts[i % 4]} /></Reveal>
          ))}
        </div>
        <h2 style={{ marginTop: "5rem" }}>The archive <span className="count mono">{past.length}</span></h2>
        <p className="lead" style={{ marginTop: 0, marginBottom: "2.5rem" }}>What happened, with recaps, numbers and photos.</p>
        <div className="tickets">
          {past.map((e, i) => (
            <Reveal key={e.slug} kind="stamp"><EventCard e={e} tilt={tilts[(i + 2) % 4]} /></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
