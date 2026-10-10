import Link from "next/link";
import { EventItem } from "@/lib/data";

// Events are tickets: a dated stub, a perforation, then the details. The whole ticket links to the event page.
export default function EventCard({ e, tilt = 0 }: { e: EventItem; tilt?: number }) {
  const d = new Date(e.date);
  const left = e.capacity - e.registered;
  return (
    <Link href={`/events/${e.slug}`} className={`ticket ${e.status}`} style={{ ["--r" as string]: `${tilt}deg` }}>
      <div className="stub">
        <span className="mono">{d.toLocaleDateString("en-IN", { month: "short" })}</span>
        <b>{String(d.getDate()).padStart(2, "0")}</b>
        <span className="mono">{d.getFullYear()}</span>
      </div>
      <div className="tk-body">
        <span className="mono tk-kind">{e.kind}</span>
        <h3>{e.title}</h3>
        <p>{e.blurb}</p>
        <span className="mono">@ {e.place}</span>
        <span className="mono tk-cta">
          {e.status === "past" ? "Read the recap →" : left <= 10 ? `Only ${left} seats left →` : "Register →"}
        </span>
      </div>
    </Link>
  );
}
