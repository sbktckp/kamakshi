"use client";
import { useState } from "react";
import type { EventItem } from "@/lib/data";

// Demo only: nothing is stored. Production: insert into a Supabase `registrations` table,
// with a unique (event_id, email) constraint and a seat-count check in a Postgres function.
export default function RegisterForm({ event }: { event: EventItem }) {
  const [ticket, setTicket] = useState<{ no: string; name: string } | null>(null);
  const [taken, setTaken] = useState(event.registered);
  const left = event.capacity - taken;
  const pct = Math.min(100, Math.round((taken / event.capacity) * 100));
  const full = left <= 0;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const code = event.slug.split("-").map((w) => w[0]).join("").toUpperCase().slice(0, 3);
    setTicket({ no: `KMK-${code}-${String(Math.floor(1000 + Math.random() * 9000))}`, name: String(f.get("name")) });
    setTaken((t) => t + 1 + Number(f.get("guests") || 0));
  };

  const addToCalendar = () => {
    const d = event.date.replaceAll("-", "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kamakshi//EN", "BEGIN:VEVENT",
      `UID:${event.slug}@kamakshi`, `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${event.title}`,
      `LOCATION:${event.place}`, `DESCRIPTION:${event.time}. ${event.blurb}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `${event.slug}.ics`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="reg">
      <div className="seats">
        <div className="seat-top mono">
          <span>{full ? "Full: join the waitlist" : `${left} seats left`}</span>
          <span>{taken}/{event.capacity}</span>
        </div>
        <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Seats taken">
          <i style={{ width: `${pct}%` }} className={pct > 85 ? "hot" : ""} />
        </div>
      </div>

      {ticket ? (
        <div className="my-ticket">
          <div className="stampbox sm">Confirmed</div>
          <p className="mono">Ticket</p>
          <b className="tno">{ticket.no}</b>
          <p>See you there, {ticket.name.split(" ")[0]}. Show this number at the door. (Demo: nothing was stored.)</p>
          <button className="btn btn-alt" onClick={addToCalendar} type="button">Add to calendar ↓</button>
        </div>
      ) : (
        <form className="pform" onSubmit={submit}>
          <label>Name<input required name="name" autoComplete="name" /></label>
          <label>KIIT email<input required type="email" name="email" autoComplete="email" inputMode="email" /></label>
          <label>
            Year &amp; branch
            <select name="year" defaultValue="">
              <option value="" disabled>Choose</option>
              <option>1st year</option><option>2nd year</option><option>3rd year</option><option>4th year</option><option>Faculty / staff</option><option>Alumni</option>
            </select>
          </label>
          <label>
            Guests with you
            <select name="guests" defaultValue="0">
              <option value="0">Just me</option><option value="1">+1</option><option value="2">+2</option>
            </select>
          </label>
          <label>Access needs or questions (optional)<textarea name="note" rows={2} /></label>
          <button className="btn" type="submit">{full ? "Join waitlist →" : "Reserve my seat →"}</button>
        </form>
      )}
    </div>
  );
}
