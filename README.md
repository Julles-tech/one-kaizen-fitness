# One Kaizen Fitness

Marketing website for **One Kaizen Fitness**, an independent gym in Santa
Rita, Guiguinto, Bulacan, Philippines offering open gym access, one-on-one
personal coaching, and boxing/circuit training.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-3D_Hero-black?logo=three.js)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animation-e535ab?logo=framer)
![License](https://img.shields.io/badge/license-Proprietary-lightgrey)

## Tech stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` design tokens)
- **3D / animation:** React Three Fiber + drei (hero scene), Framer Motion
  (scroll reveals, nav, micro-interactions)
- **Forms:** react-hook-form + Zod, validated client- and server-side
- **Icons:** lucide-react

See [CLAUDE.md](./CLAUDE.md) for the full design-system reference, folder
structure, and a complete list of placeholder content to review before
launch.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in real values before deploying
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build (must complete with zero errors) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

This project is Vercel-ready out of the box:

1. Push this repository to GitHub.
2. Import it into [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` in the Vercel project
   settings.
4. Deploy.

## Project structure

```
src/app/          Routes (App Router)
src/components/    UI primitives, page sections, and the 3D hero scene
src/content/       Site copy and structured data (programs, pricing, FAQ, blog, …)
src/lib/           Business config, SEO helpers, validation, hooks
public/images/     Brand assets
```

## License

Proprietary — all rights reserved by One Kaizen Fitness. This codebase is
not licensed for reuse.
