# Portfolio — Dudekula Shameen

Software engineering portfolio of **Dudekula Shameen**, a Computer Science and Engineering student at JNTUA College of Engineering, Anantapur, on an exchange year at Blekinge Institute of Technology (BTH), Sweden.

**Live site:** https://portfolio-shameen.vercel.app

It is a static site built with [Astro](https://astro.build) and Tailwind CSS, with no client-side framework and no backend. Every project figure on the site links to its source, such as a CI run, a test suite or a committed results file.

---

## What is on the site

| Section | Content |
| --- | --- |
| Hero | Positioning, education summary, calls to action (projects, GitHub, LinkedIn, contact, résumé) and a keyboard-accessible project preview with reduced-motion support and an Infosys completion certificate link |
| Selected work | Four flagship projects in a fixed order: **RANResilience**, **VisionIQ**, **WardrobeIQ**, **AI Agent Review Harness**. Each shows the problem, approach, capabilities, verified evidence, stack, scope note and a real screenshot |
| Case studies | `/projects/<slug>/` for each flagship: problem, objectives, architecture with a flow diagram, implementation, decisions, challenges, testing, verified results, limitations and documentation links |
| Other projects | Smaller and earlier work with repository and demo links |
| Skills | Grouped by area; each skill names the projects that demonstrate it (no self-ratings) |
| About & education | BTH exchange, JNTUA B.Tech (in progress), Infosys Springboard virtual internship, certificates |
| Contact | FormSubmit contact form plus email, LinkedIn and GitHub |

## Tech stack

- **Astro 7**: static output, typed components, built-in image optimisation (WebP, responsive `srcset`)
- **Tailwind CSS 4**: compiled at build time through `@tailwindcss/vite`, with design tokens in `src/styles/global.css`
- **TypeScript (strict)**: project and profile content is typed data in `src/data/`
- **Self-hosted fonts**: Schibsted Grotesk and JetBrains Mono through Fontsource (no third-party font requests)
- **Vanilla TypeScript** for the theme toggle, mobile navigation, active-section indicators, scroll reveals and contact form (bundled and inlined by Astro)
- **@astrojs/sitemap**, Open Graph/Twitter metadata, JSON-LD (`Person`, `WebSite`, `SoftwareSourceCode`, `BreadcrumbList`)
- **ESLint** with `eslint-plugin-astro` and its strict jsx-a11y rules; `astro check` for type checking
- **Vercel** for static hosting (`vercel.json`)

## Run locally

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Shameendudekula/portfolio.git
cd portfolio
npm ci
npm run dev        # http://localhost:4321
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run check` | Type-check `.astro` and `.ts` files |
| `npm run lint` | ESLint, including accessibility rules |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
portfolio/
├── public/                 Served as-is: résumé PDF, favicons, og.png, robots.txt
├── screenshots/            README screenshots of this site
├── src/
│   ├── assets/             Profile photo and project screenshots (optimised at build time)
│   ├── components/         Header, Hero, FlagshipFeature, BrowserFrame, FlowDiagram, Skills, About, Contact…
│   ├── data/
│   │   ├── projects.ts     Flagship projects, case studies and secondary projects (typed)
│   │   └── site.ts         Profile, links, education, experience, certificates, skills
│   ├── layouts/Base.astro  Document shell: SEO metadata, theme bootstrapping, skip link, header/footer
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/[slug].astro   One case study per flagship project
│   │   └── 404.astro
│   ├── scripts/motion.ts   Scroll reveals, counters, pointer effects, pause control
│   └── styles/global.css   Tailwind import, design tokens (light/dark), components, motion rules
├── astro.config.mjs
├── eslint.config.js
├── tsconfig.json
└── vercel.json
```

### Editing content

- **Projects:** edit `src/data/projects.ts`. The homepage and case-study pages are generated from it, and the flagship order is the array order.
- **Profile, education, skills:** edit `src/data/site.ts`.
- **Screenshots:** add images to `src/assets/projects/` and import them in `projects.ts`. Astro generates WebP variants automatically.

### Content accuracy policy

Figures on the site are taken from verifiable sources: CI runs, test suites, committed evaluation files and repository documentation. Simulated, synthetic or locally measured results are labelled as such. When a project changes, update its figures and its `source` links together.

## Accessibility and performance

- Semantic landmarks, a logical heading order, a skip link, visible focus styles and keyboard-operable navigation
- Light and dark themes based on the system preference, with a persisted toggle and no flash on load
- `prefers-reduced-motion` turns off entrance animations, scroll reveals, smooth scrolling and view transitions. Content is never hidden without JavaScript
- Motion is CSS plus a small script ([src/scripts/motion.ts](src/scripts/motion.ts)), with no animation library: a word-by-word headline, drifting hero colour, a cursor-lit grid, a scrolling technology band, scroll-driven screenshot entrances, staggered reveals, counting evidence numbers, card spotlights, screenshot tilt, magnetic buttons, a reading-progress bar and a screenshot morph between the home page and each case study. Hover effects run only for a mouse or pen, and a "Pause motion" button stops every looping animation (WCAG 2.2.2) and remembers the choice
- Images are lazy-loaded with explicit dimensions (no layout shift), and the main font is preloaded

## Deployment

The site deploys to Vercel as static files. `vercel.json` sets the Astro framework preset, `npm ci`, `npm run build` and the `dist` output directory, so no dashboard configuration is needed.

The contact form posts to [FormSubmit](https://formsubmit.co). The first message sent to a new address triggers a one-time activation email.

## Screenshots

<table>
<tr><td width="50%"><b>Home, light</b><br><img src="screenshots/desktop-home-light.png" alt="Portfolio home page in light theme" width="100%"></td><td width="50%"><b>Home, dark</b><br><img src="screenshots/desktop-home-dark.png" alt="Portfolio home page in dark theme" width="100%"></td></tr>
<tr><td><b>Flagship project</b><br><img src="screenshots/desktop-flagship.png" alt="RANResilience flagship project section" width="100%"></td><td><b>Case study</b><br><img src="screenshots/desktop-case-study.png" alt="VisionIQ case study architecture section" width="100%"></td></tr>
<tr><td align="center"><b>Mobile</b><br><img src="screenshots/mobile-home.png" alt="Home page on a 390px wide phone" width="260"></td><td align="center"><b>Mobile menu</b><br><img src="screenshots/mobile-menu.png" alt="Open mobile navigation menu" width="260"></td></tr>
</table>

## Contact

- Email: dudekulasha2006@gmail.com
- LinkedIn: https://www.linkedin.com/in/shameen-d/
- GitHub: https://github.com/Shameendudekula
