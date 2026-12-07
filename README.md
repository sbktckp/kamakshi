<h1 align="center">KAMAKSHI & HEFORSHE · KIIT</h1>
<p align="center"><b>The website for Kamakshi, KIIT's gender-equality student society and its HeForShe chapter.</b><br>Designed as a four-ink protest zine, with a pledge tree that grows a leaf for every person who signs.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/status-front--end%20demo-9333ea?style=for-the-badge" alt="Front-end demo" />
</p>

<p align="center">
  <a href="https://kamakshihfs.vercel.app"><b>kamakshihfs.vercel.app</b></a> &nbsp;·&nbsp;
  <a href="https://smit.website/work/kamakshi-heforshe">case study</a> &nbsp;·&nbsp;
  <a href="#read-the-code-in-this-order">read the code</a>
</p>

<p align="center"><img src=".github/preview.png" alt="Kamakshi & HeForShe" width="88%" /></p>

---

## WHAT THIS IS

A student society website usually ends up as a template with a logo swapped in. Kamakshi deserved better. Its logo is printed in four flat inks, so the whole site is "printed" with those same four inks on newsprint, and every interaction carries the society's message rather than decorating it.

Pages: a home page with the manifesto and the pledge tree, about, team, events with ticket-style registration, a blog, a join form and an admin room for publishing posts.

## WHAT I BUILT

| | |
|---|---|
| **The Pledge Tree** | A procedural tree whose trunk is a woman's silhouette. Every pledge plants a leaf. The tree is generated from a seeded random number generator, so the server and the browser draw exactly the same tree. |
| **An inked manifesto** | The section pins in place and each word "inks in" as you scroll. |
| **A growing stem scroll bar** | Reading progress shown as a stem, with the leaf at its tip marking how far you have read. |
| **Eyes that follow you** | "Kamakshi" means "the one with loving eyes". The footer's eyes follow your cursor. |
| **Ticket-style events** | Event cards designed as tickets, with a registration form. |
| **Four-ink design system** | Indigo for dignity, leaf green for hope, crimson for action and ink black for solidarity. Fraunces for headlines, Hanken Grotesk for text, DM Mono for small print. |

## READ THE CODE IN THIS ORDER

1. **[`src/lib/tree.ts`](src/lib/tree.ts)**: seeded randomness (`mulberry32`) and why it matters for server rendering. A good small example of deterministic procedural drawing.
2. **[`src/components/PledgeTree.tsx`](src/components/PledgeTree.tsx)**: turning that geometry into an SVG that grows as pledges arrive, saved in `localStorage` for now.
3. **[`src/components/Manifesto.tsx`](src/components/Manifesto.tsx)**: scroll-linked text with a pinned section.
4. **[`src/components/GrowthBar.tsx`](src/components/GrowthBar.tsx)** and **[`src/components/Eyes.tsx`](src/components/Eyes.tsx)**: two small, self-contained interaction pieces.
5. **[`src/lib/data.ts`](src/lib/data.ts)** and **[`src/lib/team.ts`](src/lib/team.ts)**: all the content, kept separate from the components.

## STATUS

This is a front-end demo. The join form, event registration, admin room and pledge tree keep their data in memory or `localStorage`, and the comments in each file note the Supabase table that will replace it (`posts`, `registrations`, `pledges`, `members`). Sample events, posts and numbers are placeholders. The team posters in `public/team/` are the society's real 2026 to 2027 announcements.

## RUN IT LOCALLY

```bash
git clone https://github.com/sbktckp/kamakshi.git
cd kamakshi
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

To use real photos instead of the illustrations, put files in `public/` and set `image` on a post or `src` on a gallery item.

## WHAT I LEARNED

- **Let the brand set the rules.** Four inks and three typefaces, used everywhere, made the site feel designed rather than assembled.
- **Procedural art needs a seed.** Without deterministic randomness, the server and browser draw different trees and React complains.
- **Ship the front end first.** Building the full experience on local state let the society review it before any database existed.

---

<p align="center">Built by <a href="https://smit.website"><b>Smit Bharat Patil</b></a>, Tech Lead at Kamakshi & HeForShe.<br><sub>The Kamakshi and HeForShe names, logo and team posters belong to their owners. The code is shared so others can learn from it.</sub></p>
