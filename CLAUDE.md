# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page marketing/lead-generation site for J K Alloys Castings (metal casting manufacturer,
Prakasam, Andhra Pradesh). No e-commerce, no backend, no database, no auth, no router — one static
page with anchor-scroll navigation between sections. The enquiry form is the only "backend"
interaction, and it posts directly to a third-party form service from the client.

## Commands

```bash
npm run dev      # start Vite dev server (HMR)
npm run build    # tsc -b (typecheck, no emit) && vite build — run this after any change to confirm it compiles
npm run preview  # serve the production build locally
npm run lint     # oxlint
```

There is no test suite configured in this repo.

## Architecture

### Content lives in `src/data/`, not in components

`src/data/company.ts` (company facts, phone/WhatsApp link builders, stats) and
`src/data/products.ts` (the full product catalog, grouped by category) are the single source of
truth. Every component — Hero, About, Products, Contact's dropdown, Footer — reads from these two
files. **To update prices, add a product, or change contact info, edit these files only**; don't
hand-edit copy inside components.

`products.ts` also exports `allProducts` (a flattened `{ ...item, category }[]`), used anywhere a
flat list is needed (e.g. the Contact form's product dropdown).

### Cross-component enquiry flow (`src/lib/enquiry.tsx`)

`EnquiryProvider` (wraps the whole app in `App.tsx`) holds `selectedProduct` state and a
`requestEnquiry(product?)` function that sets it and smooth-scrolls to `#contact`
(`src/lib/scroll.ts`). Every "Enquire" button (Hero, Navbar, ProductCard) calls
`requestEnquiry(...)`, and `Contact.tsx` reads `selectedProduct` to prefill its dropdown.

Product identity in this flow is `"${category} — ${name}"`, not just the product name — several
products across different categories share the same display name (e.g. "Aluminium Casting"
appears in both "Aluminium Die Casting" and "Aluminium Casting" categories at different prices).
Using name alone as a key/value caused a real duplicate-key bug and an ambiguous dropdown; if you
add new products, keep the category+name combination unique, or the same class of bug reappears.

### The "temper line" motion signature (`src/lib/temper.ts`, `TemperLine.tsx`)

The site's one signature visual idea: page scroll progress is mapped onto the color a steel
temper scale actually takes as it heats and cools (`useTemperProgress` in `src/lib/temper.ts`,
built on Framer Motion's `useScroll`/`useTransform`). Two things consume this shared
`scrollYProgress`/`color` MotionValue:
- `TemperLine.tsx` — the fixed vertical gauge on desktop (`hidden md:flex`, intentionally absent
  on mobile).
- `Scene3D.tsx`'s hero material color, read imperatively via `colorMv.get()` inside `useFrame`
  (not through React props/state, since it updates every frame).

If you touch scroll-linked color anywhere, go through this hook rather than adding a second
scroll listener.

### 3D hero (`Scene3D.tsx`, loaded from `Hero.tsx`)

React Three Fiber + drei, but deliberately minimal:
- Lazy-loaded (`React.lazy`/`Suspense`) so it never blocks first paint; falls back to a static
  CSS radial-gradient (`GradientFallback`) while loading.
- Gated behind `useReducedMotion()` and `isWebglSupported()` (`src/lib/useReducedMotion.ts`) —
  skipped entirely for `prefers-reduced-motion` or no WebGL, gradient fallback used instead.
- Wrapped in `SceneBoundary`, a small class-based error boundary, so a runtime R3F/WebGL failure
  degrades to the gradient instead of white-screening the page.
- Deliberately **does not** use drei's `<Environment preset="...">` — that fetches an HDR map
  from a third-party CDN (pmnd.rs) at runtime, which is both a reliability risk and against the
  "fast loading" requirement for this site. Lighting is done with plain `pointLight`s instead. Do
  not reintroduce `Environment` without re-checking that tradeoff.
- The R3F/three/drei code is intentionally isolated in this one file so it code-splits into its
  own chunk (~235KB gzip) separate from the main bundle — keep it that way rather than importing
  three.js APIs from other components.

### Fonts (`src/index.css`)

Inter and IBM Plex Mono are loaded normally via `@import "@fontsource/..."`. **Big Shoulders
Display is not** — `@fontsource/big-shoulders-display@5.3.0` ships a broken `exports` map for its
per-weight CSS subpaths (e.g. `.../700.css` resolves to a nonexistent `700.css.css`, confirmed via
plain `node -e "require.resolve(...)"`, not a Vite/rolldown bug). Its two weights actually used on
the site (700, 800) are declared by hand as `@font-face` rules pointing at the package's
`/files/*.woff2` files. If you add another weight of this font, follow the same pattern — don't
switch back to `@import ".../XXX.css"` for it, it will break the build. If you add a new font
family from `@fontsource`, the normal `@import` approach is fine; this workaround is specific to
this one package/version.

Tailwind v4 is configured CSS-first — there is no `tailwind.config.js`. Theme tokens (the
`--color-*`, `--font-*` custom properties, which become `bg-*`/`text-*`/`font-*` utilities
automatically) are defined in the `@theme` block at the top of `src/index.css`.

### Enquiry form delivery (`Contact.tsx`)

Posts to Web3Forms (`https://api.web3forms.com/submit`) using `VITE_WEB3FORMS_KEY` from the
environment (see `.env.example` — copy to `.env` and set a real key from web3forms.com). If the
key isn't set, submit falls back to opening a pre-filled `mailto:` link instead of calling the
API. Both paths need to keep producing the same information (name, phone, product, message).

### Placeholder facility images (`public/images/*.svg`)

`Facilities.tsx` points at hand-drawn SVG placeholders (`facility-manufacturing.svg`,
`facility-warehouse.svg`, `facility-machinery.svg`) clearly labeled "Photo coming soon". These are
meant to be swapped for real photography later — replace the files at the same paths (or update
the `image` field in `Facilities.tsx`) rather than restructuring the component.

### Build tooling note

`package.json` pulls in Vite 8 (rolldown-vite), which is the current default from
`npm create vite@latest` — bundling is done by Rolldown, not Rollup. This is newer/less battle-
tested than classic Vite; if you hit an obscure resolution or bundling error, check whether it's a
rolldown-specific quirk (as the big-shoulders-display issue above turned out to be a genuine
package bug, confirmed independent of rolldown, but similar dead-ends are more likely here than
with stable Vite).
