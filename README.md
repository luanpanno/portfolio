<div align="center">

# Luan Panno · Portfolio

**Senior Full Stack Engineer.** Building web products end to end, from the
database to accessible interfaces, with AI agents in the loop.

[**luanpanno.dev**](https://www.luanpanno.dev) ·
[Português](https://www.luanpanno.dev/pt) ·
[Resume](https://www.luanpanno.dev/resume/luan-panno-resume-en.pdf) ·
[LinkedIn](https://www.linkedin.com/in/luanpanno)

[![Netlify Status](https://api.netlify.com/api/v1/badges/d7aff8f9-2791-4ea4-882d-69f2bfcde0f2/deploy-status)](https://app.netlify.com/sites/luanpanno-portfolio/deploys)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-6-DB7093?logo=styledcomponents&logoColor=white)

<br />

<picture>
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/screenshot-light.webp" />
  <img alt="The portfolio home page: name, job title, headline, and contact buttons" src=".github/assets/screenshot-dark.webp" width="860" />
</picture>

</div>

## About

My personal site: a single, fast, bilingual page with my profile, experience,
selected projects, and a contact form. It is a static export of a Next.js app,
served by Netlify with no server code at all.

The goal is a page that reads well, loads instantly, and works for everyone,
so the small details got as much attention as the layout.

## Highlights

- **Bilingual.** English at `/`, Portuguese at `/pt`. Portuguese browsers are
  sent to `/pt` automatically, and an explicit language choice is remembered.
- **Light and dark themes.** Dark by default, with the choice saved per visitor.
- **Accessible.** Semantic landmarks, keyboard navigation, a visible focus
  ring, labelled form fields, contrast checked in both themes, and reduced
  motion support.
- **SEO ready.** Per-locale titles and descriptions, `hreflang`, canonical URLs,
  Open Graph and Twitter cards, JSON-LD `Person` data, sitemap, and manifest.
- **Privacy first.** Analytics (Hotjar, Clarity) load only after the visitor
  accepts cookies, and only when their IDs are configured.
- **Hardened.** A strict Content-Security-Policy is generated on every build,
  allowing each inline script by its SHA-256 hash instead of `unsafe-inline`.
- **Lightweight.** Static HTML, one self-hosted variable font, WebP images
  served through the Netlify Image CDN, and long-lived caching for hashed
  assets.

## Tech stack

| Area      | Tools                                                   |
| --------- | ------------------------------------------------------- |
| Framework | Next.js 16 (Pages Router, static export), React 19      |
| Language  | TypeScript                                              |
| Styling   | styled-components 6, design tokens, CSS variables       |
| i18n      | next-i18next, i18next, react-i18next                    |
| Font      | Geist Variable (self-hosted with Fontsource)            |
| Quality   | ESLint 9, Prettier, enforced import order               |
| Hosting   | Netlify (static hosting, Image CDN, headers, redirects) |
| Forms     | formsubmit.co                                           |

## Getting started

You need **Node.js 20+** and **Yarn Classic (1.x)**.

```bash
git clone https://github.com/luanpanno/portfolio.git
cd portfolio
yarn
yarn dev
```

Open [localhost:3000](http://localhost:3000), or
[localhost:3000/pt](http://localhost:3000/pt) for Portuguese.

### Scripts

| Command        | What it does                                                      |
| -------------- | ----------------------------------------------------------------- |
| `yarn dev`     | Starts the development server                                     |
| `yarn build`   | Exports the static site to `out/` and writes its security headers |
| `yarn lint`    | Runs ESLint and Prettier                                          |
| `yarn analyze` | Builds with the bundle analyzer                                   |

Run `npx tsc --noEmit` for a type check. There is no test suite: lint, type
check, and build are the checks.

> [!NOTE]
> In production, images go through the Netlify Image CDN. A plain local
> `yarn build` therefore shows no images; serve it with `netlify dev` to see
> them.

### Environment variables

Both are optional. Without them the site works the same, with no analytics.

```bash
NEXT_PUBLIC_CLARITY_PROJECT_ID=
NEXT_PUBLIC_HOTJAR_PROJECT_ID=
```

## Project structure

```text
src/
├── pages/            # Routes: / (English), /pt (Portuguese), 404 pages
├── views/
│   ├── HomePage/     # Page shell shared by both locales: SEO tags, JSON-LD
│   └── Home/         # Sections: Hero, About, Experience, Work, Contact
├── components/       # Shared UI: Section, Input, LanguageSwitch, ThemeToggle…
├── contexts/         # Theme and cookie consent
├── hooks/            # useLocale (reads the locale from the route)
├── assets/styles/    # Theme tokens, global styles, reset
└── utils/            # i18n helpers, links, image loader
public/
├── locales/{en,pt}/  # Translations
├── images/           # Profile photo, project screenshots, social previews
└── resume/           # Resume PDFs in English and Portuguese
scripts/
├── security-headers.mjs  # Builds the hash-based CSP after `next build`
└── generate-images.mjs   # Renders the social preview images and icons
netlify.toml          # Build, headers, redirects, localized 404s
```

## How a few things work

- **Two locales on a static site.** Next.js i18n routing does not work with
  `output: 'export'`, so `/` and `/pt` are separate pages that render the same
  view. A small inline script in `_document.tsx` handles the redirect for
  Portuguese browsers, because Netlify would cache a cookie-based redirect for
  everyone.
- **Projects are data.** Each project is an entry in
  [`src/views/Home/Work/projects.ts`](src/views/Home/Work/projects.ts), with its
  copy in the locale files and a screenshot in `public/images/projects/`.
- **Social previews are generated.** `node scripts/generate-images.mjs` builds
  the Open Graph images and icons from the locale files, so they never drift
  from the page copy.

## Built with AI agents

This repo is set up for working with [Claude Code](https://claude.com/claude-code).
[`CLAUDE.md`](CLAUDE.md) documents the conventions, and `.claude/` holds
project skills (design, styling, accessibility, SEO, i18n, performance), slash
commands such as `/add-project` and `/verify`, and review agents for UI,
accessibility, and SEO.

## Contact

- Email: [luanpanno@gmail.com](mailto:luanpanno@gmail.com)
- LinkedIn: [linkedin.com/in/luanpanno](https://www.linkedin.com/in/luanpanno)
- GitHub: [@luanpanno](https://github.com/luanpanno)
