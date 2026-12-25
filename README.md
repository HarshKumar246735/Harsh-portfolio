# Portfolio

Personal portfolio of Harsh Kumar, built with [Next.js](https://nextjs.org) (App Router) and [Tailwind CSS](https://tailwindcss.com) v4.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
```

## Structure

One application that can hold several, completely separate portfolio designs.

- `src/versions/registry.mjs` – the list of designs the switcher shows
- `src/versions/v1/` – V1, "Gasp Cursor": the page and its components
- `src/versions/v2/` – V2, "The Series": a streaming-style design; its text is in `content.js`
- `src/versions/v3/` – V3, "Blue Door": every section plays with the scrolling (`useScene.js`); its text is in `content.js`
- `src/shared/data/portfolio.js` – links, skills, projects, education
- `src/shared/components/` – the version switcher, and parts any design may use
- `src/app/` – layout, routes, and `globals.css` (Tailwind theme, V1's keyframes)
- `public/` – images and `resume.pdf`

## Adding a version

For a new design, V2 for example:

1. Put it in `src/versions/v2/`, with its own components and styles. It does not
   have to share anything with V1; `src/shared/` is there if it is useful.
2. Create `src/app/(portfolio)/v/2/page.jsx`:
   `export { default } from "@/versions/v2/NameOfTheDesign";`
3. Add it to `VERSIONS` in `src/versions/registry.mjs`:
   `{ id: 2, name: "Name of the design", swatch: ["#background", "#accent"] }`
4. Restart `npm run dev`, because `next.config.mjs` reads the registry.

The switcher, `/portfolio?v=2` and back/forward then work. Things to know:

- Keep styles in a CSS module. The base styles in `globals.css` are in a layer,
  so the module's rules win over them.
- To place and color the switcher for the design, set the `--switcher-*`
  variables on `body:has(.root)` in that module (see `globals.css`).
- Switching keeps the reader in the same section if both designs have a
  `<section id="…">` with the same id inside `<main>`. Otherwise the design opens
  at the top.

## Build animation

`AgentLayer` animates every element that has a `data-build` attribute. Add the
attribute to a new block to include it. Visitors who prefer reduced motion get
the finished page straight away.
