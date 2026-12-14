# Minseo Kim Portfolio

This portfolio showcases the manufacturing tools I built as an MES Administrator at Hyundai MOBIS MNAe, along with my Windows desktop and web projects. The site uses Next.js App Router, React, TypeScript, and CSS.

## Projects

| Project | Description |
| --- | --- |
| NG Message Monitoring | An MES dashboard that removes duplicate NG messages, groups them by battery production line, and refreshes each group in sequence. |
| WindowWise | A C# and WPF desktop utility with SQLite-backed clipboard history, download organization, and file sharing. |
| Coturial | A web platform where beginners can find programming tutorials and ask questions in a community Q&A. |
| SAM | A dashboard for managing courses and degree requirements at Stony Brook University. |
| Spikformer | A computer vision experiment using a spiking neural network. |

## Run locally

Install dependencies and start the development server from the repository root. These commands were verified with Node.js 24 and npm.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```powershell
npm run build
npm run typecheck
```

The build generates a static site in `out/`. On a fresh checkout, run the build before the standalone type check so Next.js can generate its type files.

## Source files

| File | Role |
| --- | --- |
| [app/page.tsx](app/page.tsx) | Renders About Me, contact information, and each project's description, contributions, stack, and screenshot. |
| [app/projects.ts](app/projects.ts) | Defines the project order, descriptions, contributions, images, and technology logos. |
| [app/portfolio-intro.tsx](app/portfolio-intro.tsx) | Plays the intro once per browser-tab session and shows Continue when the progress bar finishes. |
| [app/intro-scene.ts](app/intro-scene.ts) | Draws the swordsman, crescent slashes, and building on a canvas. The slashes reveal `Min`, `seo`, and `Kim` in order. |
| [app/scroll-effects.tsx](app/scroll-effects.tsx) | Updates the scroll progress and triggers project reveals. The description and stack slide up together when their project reenters the viewport. |
| [app/globals.css](app/globals.css) | Defines the responsive layout, preserves the original screenshot proportions, and styles the reveal animations. |
| [next.config.ts](next.config.ts) | Configures static export and the local development server. |

## Add or update a project

1. Put the original screenshot in `assets/projects/`.
2. Add an entry to `projects` in [app/projects.ts](app/projects.ts). Include a unique `id`, a description, your contributions, the technology stack, the screenshot, and its alt text. Projects appear in array order.
3. For a new technology logo, add its file to `public/technology/` and register it in `technologyLogos`.
4. Run `npm run build` and `npm run typecheck`.

