"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mark } from "./Logo";

const links = [
  ["/about", "About"],
  ["/events", "Events"],
  ["/blog", "Blog"],
  ["/team", "Team"],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Mark size={34} />
          <span>
            Kamakshi
            <small className="mono">&amp; HeForShe · KIIT</small>
          </span>
        </Link>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main" className={`links mono ${open ? "open" : ""}`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={path.startsWith(href) ? "active" : ""} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/join" className="btn btn-sm" onClick={() => setOpen(false)}>
            Join
          </Link>
        </nav>
      </div>
    </header>
  );
}
