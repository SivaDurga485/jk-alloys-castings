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

Every `Product` has its own `image` (per-item, not per-category — two categories have items that
share a name/price but are genuinely different products, and had duplicate images until this was
per-item). Files live in `public/images/products/`, sourced from the company's real IndiaMART
listing rather than stock photography. **Image paths must be built with
`` `${import.meta.env.BASE_URL}images/products/...` ``, never a hardcoded `"/images/..."` string**
— see "Deployment" below for why.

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
built on Framer Motion's `useScroll`/`useTransform`). `TemperLine.tsx` — the fixed vertical gauge
on desktop (`hidden md:flex`, intentionally absent on mobile) — is the only thing that renders the
`color` MotionValue. `Hero.tsx` also calls `useTemperProgress()`, but only for its `scrollYProgress`
value (passed to `Scene3D` to drive the hero object's extra rotation on scroll) — the hero object's
own material color is fixed, not scroll-linked; see "3D hero" below for why.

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
- The R3F/three/drei code is intentionally isolated in this one file so it code-splits into its
  own chunk (separate from the main bundle) — keep it that way rather than importing three.js
  APIs from other components.

The hero object is a `THREE.LatheGeometry` (a revolved flanged-bushing cross-section, `Bushing` in
Scene3D.tsx) rather than a primitive shape — it's meant to read as one of the real cast parts, not
an abstract blob. It idly rotates every frame, additionally rotates by the scroll delta
(`scrollYProgress` passed down from `Hero.tsx`'s `useTemperProgress()`), tilts slightly with the
pointer, and bobs on a sine wave — layer any new motion on top of this rather than replacing it.
Its material is a fixed neutral aluminium/steel grey (`meshPhysicalMaterial`, metalness ~1,
roughness ~0.32); it does **not** consume the scroll-driven temper color the way `TemperLine.tsx`
does — real metal doesn't change color as you scroll, so that coupling was deliberately removed.

Lighting **does** use drei's `<Environment>`, but built from local `<Lightformer>` panels (a
procedural studio softbox), not a `preset`/HDR file — a plain-lit PBR metal material looks flat
and plasticky without something to reflect, but fetching an HDR from a third-party CDN (pmnd.rs)
at runtime was rejected for the same reliability/fast-loading reasons noted below for images. If
you touch the lighting, keep it in this local-`Lightformer` form; don't switch to
`<Environment preset="...">`.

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

### Deployment (GitHub Pages)

The site deploys via `.github/workflows/deploy.yml` (build + `actions/deploy-pages`) on every push
to `main`, live at `https://sivadurga485.github.io/jk-alloys-castings/`. Because it's a project
page (not a custom domain or a `<user>.github.io` root repo), `vite.config.ts` sets
`base: '/jk-alloys-castings/'` — the app is not served from the domain root.

This has one sharp edge: **Vite only rewrites the `base` path into HTML and into assets it
resolves through imports/`new URL(...)`** — it does not touch plain string literals in your code.
Any `src`/`href` built as a hardcoded `"/something"` string (as the product/facility image paths
originally were) silently 404s under this base, in both `npm run dev` and production, because the
real path has the `/jk-alloys-castings/` prefix. Always build asset paths as
`` `${import.meta.env.BASE_URL}path/to/asset` `` instead. If the repo is ever renamed, both the
`base` value here and the Pages source config need to change together.

### Build tooling note

`package.json` pulls in Vite 8 (rolldown-vite), which is the current default from
`npm create vite@latest` — bundling is done by Rolldown, not Rollup. This is newer/less battle-
tested than classic Vite; if you hit an obscure resolution or bundling error, check whether it's a
rolldown-specific quirk (as the big-shoulders-display issue above turned out to be a genuine
package bug, confirmed independent of rolldown, but similar dead-ends are more likely here than
with stable Vite).
