# Astro + React + Tailwind + Radix UI

## Stack
- **Astro 5** – site framework / router
- **React 19** – interactive islands (`client:load` components)
- **Tailwind CSS v4** – via the official `@tailwindcss/vite` plugin (no `tailwind.config.js` / `postcss.config.js` needed)
- **Radix UI** – unstyled, accessible primitives (`@radix-ui/react-dialog`, `react-dropdown-menu`, `react-tooltip` included as examples)

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Project structure

```
src/
  components/
    ExampleDialog.tsx   # Radix Dialog styled with Tailwind, hydrated as a React island
  layouts/
    Layout.astro         # base HTML shell, imports global.css
  lib/
    utils.ts             # cn() helper (clsx + tailwind-merge)
  pages/
    index.astro           # home page
  styles/
    global.css            # `@import "tailwindcss";`
astro.config.mjs           # registers @astrojs/react + @tailwindcss/vite
```

## Adding more Radix primitives

Radix ships each primitive as its own package, e.g.:

```bash
npm install @radix-ui/react-popover @radix-ui/react-select @radix-ui/react-tabs
```

Import them inside a `.tsx` component, and mount that component from an
`.astro` file with a `client:*` directive (`client:load`, `client:visible`,
`client:idle`, etc.) so it hydrates in the browser.

## Notes

- Tailwind v4 doesn't require a `tailwind.config.js`/`content` glob for
  basic use — the Vite plugin scans your source automatically. If you need
  custom theme tokens, add them in `src/styles/global.css` inside an
  `@theme { ... }` block (already scaffolded).
- This project was scaffolded without network access, so dependencies have
  not been installed yet — run `npm install` after downloading.
