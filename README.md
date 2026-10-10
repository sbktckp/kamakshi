# Kamakshi & HeForShe · KIIT

Website for Kamakshi, KIIT's gender-equality student society. Next.js (App Router) + TypeScript, planned backend on Supabase, hosting on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Status

Frontend demo. Content lives in `src/lib/data.ts` and `src/lib/team.ts`; the Join form, event registration, admin dashboard and pledge tree are in-memory or `localStorage` only. Sample events, posts, numbers and speakers are hypothetical placeholders. The team posters in `public/team/` are the society's real 2026–27 announcements.

Next: Supabase for auth (admin), `posts`, `registrations`, `pledges` and gallery storage, then deploy on Vercel.

## Design idea

A four-ink protest zine. The logo uses four flat inks, so the site is "printed" with them on newsprint:

| Ink | Meaning |
|---|---|
| Indigo `#4B2E83` | Dignity (suffrage purple) |
| Leaf `#6AB42D` | Hope and growth |
| Crimson `#D6004F` | Action (the HeForShe arrow) |
| Ink `#17141F` | Solidarity (the "He" block) |

Type: Fraunces (headlines, Kamakshi's rooted voice), Hanken Grotesk (body, the global HeForShe voice), DM Mono (zine small print).

Signature interactions: the Pledge Tree (every pledge plants a leaf), the pinned scroll-inked manifesto, the growing stem scroll bar, ticket-style events, and a footer whose eyes follow the cursor ("Kamakshi" means "the one with loving eyes").

To use real photos instead of the illustrations, put files in `public/` and set `image` on a post or `src` on a gallery item.
