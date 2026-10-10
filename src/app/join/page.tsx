"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";

// Demo only: no backend yet. Will insert into a Supabase `members` table.
export default function Join() {
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHead plate="Plate 05 · Join" title={<>Become an <em>ally.</em></>} lead="Everyone is welcome, whatever your gender, branch or year." />
      <div className="wrap narrow section">
        {done ? (
          <div>
            <div className="stampbox">Received</div>
            <p className="lead">Thank you. We&apos;ll be in touch soon. (Demo: nothing was stored.)</p>
          </div>
        ) : (
          <form className="pform" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <label>Name<input required name="name" /></label>
            <label>KIIT email<input required type="email" name="email" /></label>
            <label>
              I&apos;d like to help with
              <select name="team" defaultValue="Events">
                <option>Events</option><option>Outreach</option><option>Content</option><option>Tech</option>
              </select>
            </label>
            <label>Why Kamakshi?<textarea name="msg" rows={3} /></label>
            <button className="btn" type="submit" style={{ justifySelf: "start" }}>Stamp it →</button>
          </form>
        )}
      </div>
    </>
  );
}
