# InteractUp Nexus

**Accelerating Potential.** A full redesign of the InteractUp community site, built as a single Next.js application for the InteractUp Nexus National Hackathon 2026.

**Live site:** https://interactup-nexus-lemon.vercel.app/

> An independent redesign built for the InteractUp Nexus National Hackathon 2026. Not the official website. All programme details, links and images belong to InteractUp.

---

## Overview

InteractUp is a student community that runs programmes, initiatives and partnerships across campuses. This project rebuilds the public experience around one question: *what do you actually want right now?* A visitor picks a goal, and the site reuses that answer across a circle matcher, a speaking practice booth, a seven-day roadmap and an opportunity hub, so the site behaves like a guide rather than a brochure.

The build is a statically rendered Next.js App Router site with no backend, no database and no third-party API calls at runtime. All programme content lives in typed TypeScript modules, and all personal state stays in the visitor's browser.

## Features

**Guided entry**
- Goal picker with five intents (speak confidently, find a circle, career brand, build a startup, live project), remembered in `localStorage` and reused across the site
- Circle matcher that ranks community circles against the saved goal
- Seven-day growth roadmap that preselects the track matching the saved goal
- Opportunity hub with filters and deep links

**Community and programmes**
- Initiatives index with per-initiative detail pages and direct application links
- Programmes: Immersion, Nutrients and Startup, each with its own tools
- Campus network visualisation, portal directory, team and committee pages, announcements feed
- Experience gallery, streak arena and speaking booth with live speech recognition
- Partnerships page with pre-filled partner contact links

**Craft and interaction**
- Cinematic five-phase loading screen: particles arrive, connect into a constellation, resolve into the InteractUp symbol, reveal the wordmark, then dissolve into the hero. Plays on every full load and refresh, never on client-side navigation, capped at 2.4s, and honours reduced motion
- Hero prism sequence: 30 light and 30 dark frames played on a single canvas at the source's 10fps, fully preloaded and decoded before playback to avoid flicker
- Theme-aware custom cursor: violet dot with a spring-driven tracking ring, magnetic hover, ring expansion over links and the prism, disabled on touch and under reduced motion, with the native cursor as fallback
- Light and dark themes resolved before first paint from `localStorage`, with no flash of the wrong theme
- Brand system: traced SVG mark used across navbar, footer and loading screen, complete favicon set (ICO, SVG, 16/32/48/180/192/512 PNG, web manifest) with no white plate
- Custom conversation-bubble-and-compass mark for the InteractUp Guide, replacing generic AI iconography
- InteractUp Guide: a local, rule-based assistant panel with no network calls and no stored conversation

## Technology stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.4.6 (App Router, React Server Components) |
| UI runtime | React 19.3.1, React DOM 19.3.1 |
| Language | TypeScript 5.9.3 (strict) |
| Styling | Tailwind CSS 4.3.5 with a custom design-token layer in `globals.css` |
| Motion | GSAP 3.15.1, CSS transitions, Canvas 2D and SVG animation |
| 3D (available, not rendered on the homepage) | three.js 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9 |
| Icons | lucide-react 1.84.0 plus custom SVG marks |
| Tooling | ESLint 9.39.1, eslint-config-next, sharp 0.34.5 for asset encoding |
| Hosting | Vercel (production), Git for source control |

## Architecture

```
src/
  app/                     App Router routes, one folder per page
    layout.tsx             Root shell: metadata, theme boot script, providers
    page.tsx               Homepage: hero, prism, sections
    globals.css            Design tokens, components layer, motion and media queries
    icon.png / apple-icon.png / favicon.ico / manifest.ts
    <route>/page.tsx       19 public routes (community, experience, impact, ...)
  components/              Client and server components, one per feature
  content/                 Typed content modules: site, programmes, initiatives,
                           announcements, team, gallery, opportunities
  lib/                     Shared logic: goal persistence, network layout, utils
public/
  animations/prism/        light/ and dark/ each hold 30 WebP frames (860x757, alpha)
  images/                  Photography and the source logo
```

**Rendering model.** Every page is statically prerendered at build time. There is no server runtime, no API route and no database. The only dynamic inputs are the visitor's theme, saved goal and in-page tool state, all held in `localStorage` or React state.

**Content model.** Programme data is authored as typed objects in `src/content`. Pages import and render them, so content changes never touch layout code.

**Motion model.** The hero prism is drawn on one persistent canvas: frames are fetched and decoded up front, one frame is composited per tick with time-based selection, and the canvas is never cleared without a draw in the same tick. The loader and cursor are separate layers with independent reduced-motion fallbacks.

**Theme model.** A small inline script in `layout.tsx` reads the stored theme and sets `data-theme` on `<html>` before first paint. All colour is tokenised in CSS custom properties, so components never hard-code a theme colour.

## Getting started

```bash
# install dependencies
npm install

# development server on http://localhost:3000
npm run dev

# production build and local serve
npm run build
npm run start

# quality gates
npm run lint
npm run typecheck
```

Requires Node.js 20 or newer.

## Environment variables

**None are required.** The application makes no outbound API calls and needs no keys, database URLs or tokens to build or run. Content is compiled in at build time.

Deployment is handled by Vercel; if you connect the repository to your own Vercel project, no additional configuration is needed.

## Accessibility and performance

- Semantic landmarks, a skip link, and 100+ ARIA attributes across interactive components
- Visible `:focus-visible` rings on every interactive element, including the goal chips and the Guide launcher
- `prefers-reduced-motion` honoured by the loader, the prism, the custom cursor and the page transitions
- Custom cursor is decorative only: the layer carries `pointer-events: none`, text selection and inputs are untouched, and the native cursor returns on touch devices
- Theme resolved before first paint, so there is no flash of the wrong theme
- All routes statically prerendered; no client-side data fetching and no blocking third-party scripts
- Prism frames are WebP with alpha and preloaded before playback; images use `next/image`
- Loader cannot block the page behind it, is capped at 2.4s, and has a hard kill switch

## AI tools disclosure

| Tool | Contribution |
|---|---|
| **Base44** | The agent that implemented the codebase changes: prism canvas renderer, cinematic loader, custom cursor, brand marks and favicon set, goal picker and micro-interactions, and all production deployments and verification |
| **Muse AI** | Generated the original prism animation sequence (30 light and 30 dark frames) supplied by the team; the frames were re-encoded to WebP with alpha for the web |
| **ChatGPT** | Used by the team for copy and content drafting. Team-reported; not verifiable from this repository |

All code in this repository was reviewed and shipped through the process above. No feature listed here is simulated.

## Credits

Content, programme details, imagery and brand identity belong to InteractUp (https://www.interactup.in/). This repository is an independent redesign produced for the InteractUp Nexus National Hackathon 2026.
