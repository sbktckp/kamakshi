// Office-bearers for 2026-27. Names, roles and quotes are taken from the society's own announcement posters.
// Each `img` is the full poster; the site crops it to a square so the person and name stay in frame.

export type Leader = {
  slug: string;
  name: string;
  role: "President" | "Vice President";
  term: string;
  quote: string;
  img: string;
  alt: string;
  ink: string;
};

const all: Leader[] = [
  {
    slug: "rajashree-ghosh",
    name: "Rajashree Ghosh",
    role: "President",
    term: "2026–27",
    quote: "Empowerment grows when people come together – and she stands ready to turn ideas into meaningful action.",
    img: "/team/rajashree-ghosh.png",
    alt: "Rajashree Ghosh, President 2026–27, in a black blazer over a floral saree",
    ink: "var(--leaf-deep)",
  },
  {
    slug: "riyansha-sahoo",
    name: "Riyansha Sahoo",
    role: "President",
    term: "2026–27",
    quote:
      "A society truly grows when every voice is heard, every identity is respected, and every individual feels safe to be themselves. Leadership in a gender society is about listening, amplifying, and acting – so that equality is not just a goal, but a lived reality for everyone.",
    img: "/team/riyansha-sahoo.png",
    alt: "Riyansha Sahoo, President 2026–27, in a floral printed kurta",
    ink: "var(--crimson)",
  },
  {
    slug: "anand-jadon",
    name: "Anand Jadon",
    role: "President",
    term: "2026–27",
    quote:
      "Leadership is not just about taking the lead; it is about standing together, creating awareness, and building a community where equality belongs to everyone.",
    img: "/team/anand-jadon.png",
    alt: "Anand Jadon, President 2026–27, in a black three-piece suit",
    ink: "var(--ink)",
  },
  {
    slug: "aanya-sinha",
    name: "Aanya Sinha",
    role: "Vice President",
    term: "2026–27",
    quote:
      "A voice for equality and a believer in collective action, bringing energy and purpose to the journey towards a more inclusive society.",
    img: "/team/aanya-sinha.png",
    alt: "Aanya Sinha, Vice President 2026–27, in a maroon embroidered kurta",
    ink: "var(--crimson)",
  },
  {
    slug: "krishna-agarwal",
    name: "Krishna Agarwal",
    role: "Vice President",
    term: "2026–27",
    quote:
      "A voice for equality and a believer in collective action, bringing energy and purpose to the journey towards a more inclusive society.",
    img: "/team/krishna-agarwal.png",
    alt: "Krishna Agarwal, Vice President 2026–27, smiling in a dark kurta",
    ink: "var(--indigo)",
  },
  {
    slug: "nandini",
    name: "Nandini",
    role: "Vice President",
    term: "2026–27",
    quote: "With compassion, confidence, and commitment, she represents the spirits of empowerment and positive change.",
    img: "/team/nandini.png",
    alt: "Nandini, Vice President 2026–27, in a yellow dress with a bouquet of roses",
    ink: "var(--leaf-deep)",
  },
];

export const ceremony = {
  img: "/team/induction-ceremony.png",
  alt: "The 2026–27 KSAC Student Society Induction Ceremony: faculty and student office-bearers standing together on stage",
  caption: "KSAC Student Society Induction Ceremony 2026–27: our new office-bearers on stage with faculty.",
};

// Display order (presidents, then vice presidents).
const ORDER = ["anand-jadon", "riyansha-sahoo", "rajashree-ghosh", "nandini", "krishna-agarwal", "aanya-sinha"];
export const leaders: Leader[] = ORDER.map((s) => all.find((l) => l.slug === s)!);
