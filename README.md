# Blog Details Page — Nuxt 3

A Nuxt 3 rebuild of the original vanilla HTML/CSS/JS + Tailwind blog page.
Same idea — render `page.components` dynamically based on `definition.slug`,
nothing hardcoded — now expressed as a server route, a composable, and Vue
components instead of hand-rolled DOM strings.

## Folder structure

```
nuxt-blog/
├── app.vue                        # App shell (<NuxtPage />)
├── pages/
│   ├── index.vue                  # Redirects to the demo article
│   └── blog/[slug].vue            # Fetch -> sort -> render, per slug
├── server/api/blog/[slug].get.ts  # Server-side proxy to the upstream CMS API
├── composables/
│   └── useBlogPage.ts             # useFetch + sort by position + split SEO block
├── components/
│   ├── StickyNav.vue               # Section quick-nav bar
│   └── Blog/
│       ├── LoadingState.vue        # slug-agnostic loading spinner
│       ├── ErrorState.vue          # Error panel + "Try again"
│       ├── ComponentRenderer.vue   # slug -> component registry (was componentMap.js)
│       ├── Breadcrumb.vue          # Static Home / Blog / <title> trail
│       ├── Title.vue               # slug: blog-title  (CMS-driven breadcrumb)
│       ├── Head.vue                # slug: blog-head   (hero)
│       ├── KeyNote.vue             # slug: blog-key-note (quick overview / TOC)
│       ├── Description.vue         # slug: blog-description (rich text + images)
│       └── Faq.vue                 # slug: index-faq  (accordion)
├── utils/richtext.ts               # escapeHtml() / richTextToHtml() / optionalImage()
├── assets/css/main.css             # Tailwind directives + rich-text/FAQ/fade-in CSS
├── tailwind.config.ts
└── nuxt.config.ts
```

## How the dynamic mapping works

1. `pages/blog/[slug].vue` calls the `useBlogPage(slug)` composable.
2. That composable calls `useFetch('/api/blog/<slug>')`, which hits the
   **server route** `server/api/blog/[slug].get.ts` — this proxies the
   upstream CMS API server-side, so the browser never deals with CORS or
   knows the upstream URL.
3. `page.components` is sorted by `position`, and the non-visual
   `seo-component` entry is split off (used for `<title>` / meta tags via
   `useSeoMeta`, not rendered).
4. For every remaining component, `<BlogComponentRenderer>` looks up
   `component.definition.slug` in its internal map (the direct equivalent of
   the old `componentMap.js`) and renders the matching `.vue` file, passing
   only `component.data` as a prop — same contract the old renderer
   functions had.
5. Unrecognized slugs are silently skipped, same as before.

Adding a new section type later only means adding one `.vue` file under
`components/Blog/` and one entry in `ComponentRenderer.vue`'s map.

## States handled

- **Loading** — `<BlogLoadingState>` while `useFetch` is pending.
- **Error** — network failures, non-2xx responses, or a malformed payload
  render `<BlogErrorState>` with a **Try again** button that calls `refresh()`.
- **Empty** — a valid response with zero components also shows the error
  panel, with a friendlier message.
- **Success** — content fades in (`.fade-in`) once everything is mounted.

## Rich text / markdown-ish content

`blog-head.description` and `blog-description.description[].content` come
back as lightly-formatted text (`**bold**`, `##### Heading`, `- list items`).
`utils/richtext.ts` → `richTextToHtml()` escapes all raw text first (XSS-safe)
and converts that limited syntax into semantic HTML, which `Description.vue`
renders via `v-html`.

## Anchors / quick nav

`KeyNote.vue` and `StickyNav.vue` link to `#section-N` anchors. `<BlogComponentRenderer>`
assigns each top-level rendered component `id="section-<position-in-list>"`,
so the quick-overview list and sticky nav jump to the right general area of
the page. (The CMS content isn't chunked 1:1 with the "Quick Overview" list
items, so this is a best-effort mapping, same limitation the original static
markup had.)

## Environment

Copy `.env.example` to `.env` if you need to point at a different upstream
API base:

```bash
cp .env.example .env
```

`NUXT_BLOG_API_BASE` defaults to `https://api.boom.yugme.com/api/pages/blog`.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL — it redirects to
`/blog/complete-guide-for-businesses-on-sending-otp-messages` by default.
Visit any other slug directly at `/blog/<slug>`.

## What changed vs. the vanilla version

- `api.js` → `server/api/blog/[slug].get.ts` (now a real server-side proxy,
  not a client-side `fetch` against a static GitHub JSON file).
- `main.js`'s fetch/loading/error/render orchestration → `useBlogPage.ts` +
  `pages/blog/[slug].vue`.
- `componentMap.js` → `ComponentRenderer.vue`'s internal map.
- `components/*.js` (string-returning renderers) → `components/Blog/*.vue`
  (real Vue SFCs with props, not manually-escaped template strings).
- `utils.js` → `utils/richtext.ts` (same logic, typed).
- Tailwind CDN + inline config → `@nuxtjs/tailwindcss` module +
  `tailwind.config.ts`, same `brand` color scale.
- SEO (`<title>` / meta description) is now handled via `useSeoMeta` /
  `useHead`, which also works for SSR instead of mutating the DOM after
  hydration.
