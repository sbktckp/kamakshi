"use client";
import { useState } from "react";

// Demo only. Production: insert into a Supabase `subscribers` table.
export default function NotifyForm() {
  const [ok, setOk] = useState(false);
  return ok ? (
    <div className="stampbox sm">You&apos;re in</div>
  ) : (
    <form className="pform" onSubmit={(e) => { e.preventDefault(); setOk(true); }}>
      <label>Email<input required type="email" autoComplete="email" inputMode="email" /></label>
      <button className="btn" type="submit">Tell me next time →</button>
    </form>
  );
}
