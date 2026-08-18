# Digital Identity

A minimalist cyberpunk personal portfolio for **Jayansh Jain** — an animated hero, a scroll-driven timeline, a custom cursor, and an interactive Three.js particle field, all built on Next.js 16 and React 19.

## Features / Components

The site is assembled in `src/app/page.tsx` from self-contained client components in `src/components/`:

- **Hero Section** (`hero-section.tsx`) — Full-viewport intro with a 3D particle field rendered through `@react-three/fiber` + `drei` (3,000 additive-blended points in a sphere that slowly rotates and follows the pointer) and a gradient headline.
- **Identity Section** (`identity-section.tsx`) — Animated name intro with staggered Framer Motion reveal and a link to the CV (`/CV.pdf`).
- **Stack Marquee** (`stack-marquee.tsx`) — Infinite seamless marquee of technologies (Java, Python, C++, Unity, etc.) rendered as outlined text.
- **Proof of Work** (`proof-of-work.tsx`) — List-view project showcase with per-row hover gradients and magnetic "View Repo" links.
- **Experience Timeline** (`experience-timeline.tsx`) — Scroll-driven education/certification timeline using Framer Motion's `useScroll` + `useTransform`; each node expands on click via `AnimatePresence`.
- **Connect Section** (`connect-section.tsx`) — Glass-panel contact card with social links, a copy-to-clipboard email button, and a "Say Hello" mailto CTA.
- **Custom Cursor** (`custom-cursor.tsx`) — Spring-followed dual-ring cursor that scales on interactive elements, set globally in the root layout.
- **Magnetic Button** (`magnetic-button.tsx`) — Reusable button that translates toward the cursor on hover using spring motion values.
- **Tilt Card** (`tilt-card.tsx`) — Reusable 3D tilt-on-mouse card primitive.
- **Theme Provider / Toggle** (`theme-provider.tsx`, `theme-toggle.tsx`) — `next-themes` driven dark/light support (defaults to dark), with a `mix-blend-difference` toggle pinned to the corner.

## Tech Stack

- **Next.js 16.1.6** (App Router) and **React 19.2.3**
- **TypeScript 5**
- **Three.js 0.183** via `@react-three/fiber` 9 and `@react-three/drei` 10
- **Framer Motion 12** for animation, springs, and scroll progress
- **Tailwind CSS v4** (PostCSS plugin, CSS-first `@theme` config) with a custom cyberpunk palette (`neon-cyan`, `neon-purple`, `neon-pink`, `obsidian`)
- **next-themes** for theme switching
- **lucide-react** for icons; **clsx** + **tailwind-merge** via `src/lib/utils.ts`

## Prerequisites

- **Node.js 18.18+** (required by Next.js 16)
- **npm** (or compatible package manager — lockfile is `package-lock.json`)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads on edit.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
digital-identity/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout: fonts, ThemeProvider, CustomCursor, ThemeToggle
│   │   ├── page.tsx          # Home page composing all sections
│   │   ├── globals.css       # Tailwind v4 @theme tokens + base styles
│   │   └── favicon.ico
│   ├── components/
│   │   ├── hero-section.tsx        # 3D particle hero (react-three-fiber)
│   │   ├── identity-section.tsx     # Animated name + CV link
│   │   ├── stack-marquee.tsx       # Infinite tech marquee
│   │   ├── proof-of-work.tsx       # Projects list view
│   │   ├── experience-timeline.tsx # Scroll-driven expandable timeline
│   │   ├── connect-section.tsx     # Contact card
│   │   ├── custom-cursor.tsx       # Spring-followed custom cursor
│   │   ├── magnetic-button.tsx    # Cursor-magnetic button primitive
│   │   ├── tilt-card.tsx          # 3D tilt card primitive
│   │   ├── theme-provider.tsx     # next-themes wrapper
│   │   └── theme-toggle.tsx       # Light/dark toggle
│   └── lib/
│       └── utils.ts          # clsx + tailwind-merge helper
├── public/                   # Static assets
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs        # @tailwindcss/postcss plugin
├── eslint.config.mjs
└── package.json
```

The `@/*` path alias is configured in `tsconfig.json` and resolves to `src/*`.