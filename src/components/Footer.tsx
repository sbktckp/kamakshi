import Link from "next/link";
import Eyes from "./Eyes";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-word">
            <span>Kamakshi</span>
            <Eyes />
          </div>
          <p className="foot-note">
            <b>Kamakshi</b> is Sanskrit for &ldquo;the one with loving eyes&rdquo;. Keep an eye on us; we&apos;re keeping one on you, kindly.
          </p>
        </div>
        <div className="foot-links mono">
          <Link href="/about">About</Link>
          <Link href="/events">Events</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/team">Team</Link>
          <Link href="/join">Join</Link>
          <Link href="/admin">Admin</Link>
          <a href="https://www.instagram.com/kamakshi.heforshe.kiit/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
        <p className="colophon mono">
          Colophon: set in Fraunces &amp; Hanken Grotesk, printed in four inks: indigo (dignity), green (hope), crimson (action), black (solidarity).
        </p>
      </div>
    </footer>
  );
}
