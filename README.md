# Mohamed NAJA — Portfolio

Personal website of **Mohamed NAJA**, software engineer in Lyon working on cloud and distributed systems: Java and Spring Boot services, Kafka pipelines and transaction systems for international banking and payments.

**Live:** https://www.mohamednaja.com

![Portfolio preview](docs/preview.jpg)

## Highlights

- Opens on three real projects running on screen, on a single burgundy colour block with an apricot accent
- Playable Agent Pay Guard demo: a visitor sets a budget, approves or refuses, and follows an AI agent's purchase through a small animated world, up to the response code. `src/data/guard.ts` holds the scenarios, with the limits and codes of the real app
- Films of Agent Pay Guard and JobWatcher (`ProjectFilm.tsx`), from the projects' own repositories: loaded only when the visitor comes near them, with chapters and French captions
- Wall of the 26 attacks that Agent Pay Guard's test suite replays, and a fan of real screenshots
- Playable JobWatcher demo, inside its closed detail: pick or write a job title and follow it through matching, the Telegram alert and Claude's answer. `src/lib/jobMatch.ts` is a port of the app's own matching rules; the offers are fictional and Claude's answers are simulated
- French and English versions, light and dark themes (both remembered in `localStorage`)
- Experience shown as an expandable index of client programmes, with official client and employer logos
- Case studies for four personal projects, with real screenshots: Agent Pay Guard (the main one), AI Incident & Log Investigation Platform, Deals Watcher and JobWatcher
- Experience as a map: each client mission flies out from HPS and plays its own illustrated scene
- Line-engraved portrait that reveals the photo, JobWatcher view that comes apart into eight illustrated parts, live Lyon clock and scroll reveals, with motion disabled for visitors who prefer reduced motion
- Self-hosted fonts and WebP images, link-preview card (Open Graph and Twitter tags) and a downloadable CV

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS 3, CSS variables for theming |
| Fonts | Schibsted Grotesk, JetBrains Mono (via Fontsource) |
| Icons | lucide-react |
| Hosting | Vercel (deploys on every push to `main`) |

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev       # http://127.0.0.1:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check with `tsc`, then build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
├── index.html               # Meta tags, link-preview card, structured data, favicon
├── public/
│   ├── Mohamed-NAJA-CV.pdf  # CV served at /Mohamed-NAJA-CV.pdf
│   ├── share-card.jpg       # 1200×630 link-preview image
│   ├── robots.txt, sitemap.xml, llms.txt  # Search engines and AI crawlers
│   └── favicon.svg
├── src/
│   ├── data/portfolio.ts    # Site copy, in French and English
│   ├── data/showcase.ts     # Copy for the opening screen, the project overview and the demo
│   ├── data/guard.ts        # Agent Pay Guard: copy, scenarios and attacks
│   ├── pages/App.tsx        # Page sections: hero, profile and education, experience, expertise and certifications, projects, contact
│   ├── components/          # Navbar, section header, links, clock, rich text
│   ├── lib/useReveal.ts     # Scroll-reveal hook
│   ├── showcase.css         # Colour block, opening text and JobWatcher demo
│   ├── me.css               # Opening portrait and profile tiles
│   ├── styles.css           # Theme variables, fonts and global styles
│   └── assets/              # Portrait, project screenshots, logos
└── tailwind.config.js       # Colour tokens, font families, animations
```

## Editing content

Almost everything you'd want to change lives in **`src/data/portfolio.ts`**:

- Text is defined twice, under `en` and `fr`. Keep both in sync.
- Wrap a word in asterisks to set it in the orange italic accent, for example `"Software engineering grounded in *production*."`
- Experience entries list their logos by key (`hsbc`, `thales`, `absa`, `erste`, `fnb`). Logo files live in `src/assets/logos/` and are mapped in `App.tsx`.
- Contact details, the CV path and social links are exported at the top of the file.

To update the CV, replace `public/Mohamed-NAJA-CV.pdf` and keep the same file name.

To change colours, edit the CSS variables in `src/styles.css` (`--paper`, `--ink`, `--muted`, `--signal`). Each theme has its own set.

## Deployment

The site deploys to Vercel automatically:

- each push to `main` goes to production
- pull requests get a preview URL

There are no environment variables to configure.

## Credits

Client and employer logos are trademarks of their respective owners and are shown only to identify past work.
