# Nadia Kamal — portfolio template

A two-language (English / Arabic) portfolio template built with Next.js 16, React 19 and plain CSS.
It is a full multi-page site, not a landing page: home, work index, six case studies, about,
services, client notes, contact and credits, each in both languages with RTL handled properly.

Everything is static. `npm run build:export` writes a deployable folder to `out/`, so it can go on
GitHub Pages, Netlify, Cloudflare Pages or any static host.

```bash
npm install
npm run dev          # http://localhost:3000 -> redirects to /en
npm run build        # normal Next build
npm run build:export # static export into out/ (also copies out/en/index.html to out/index.html)
```

## Where the content lives

| File | What it holds |
| --- | --- |
| `lib/content.ts` | Every string on the site, in English and Arabic: site meta, six projects, four services, process, six client notes, experience, skills, tools, awards, FAQs, credits |
| `lib/i18n.ts` | The `Locale` type and the `Bi` pair type used by all content |
| `styles/globals.css` | The whole design system |
| `public/img/` | Portrait plus ten generated mockup covers and screens |

To change the person, edit `site` in `lib/content.ts`; nothing else hard-codes the name.
The FAQ entry at the end of `faqs` is the line that says the whole site is fictional. Keep it.

## Design system

The template is a printed-poster system: warm paper, heavy ink, one loud accent, hairline rules
and a lot of air. Type does the work; there are no gradients, no glass, no drop shadows.

**Colour** (CSS variables in `:root`)

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#f4f1ea` | `#0f0e0c` | page ground |
| `--ink` | `#14120f` | `#f2efe8` | text and rules |
| `--ink-soft` | muted ink | muted paper | secondary text |
| `--vermilion` | `#e1462a` | `#ff5b3a` | the only accent: index numbers, the second half of the name, links on hover, the marquee band |

**Type**: Syne (display, 600-800) for headings, Epilogue (300-600) for text, Alexandria for
Arabic, and a monospace for labels, index numbers and years. Arabic headings and body drop
letter-spacing to zero and get more line-height, because negative tracking breaks Arabic joining.

**Structure**

- `.wrap` is the 1180px measure; `.blk` is a section (64px), `.blk.tight` is 44px.
- `.eyebrow` is the small monospace label above every section title.
- `.shead` is the section head: title left, one-line aside right.
- `.wrow` is a work row: index, thumbnail, name, tags, year, hairline between rows.
- `.pcard` is a work card for grids, `.pgrid` its two-column layout.
- `.facts` is the five-column case-study strip; `.tl` is the numbered timeline used for approach,
  process and career; `.figure` frames the case-study hero image.
- `.numbers` is the four-up stat row, `.quotes` the three-up client notes, `.faq` uses native
  `<details>` so it works without JavaScript.
- `.btn` is the solid ink button, `.btn.line` the outlined one, `.link` the underlined text link.

**Themes and languages.** The header carries a light/dark toggle (stored in `localStorage` under
`nadia-theme`, applied before paint by a small inline script so there is no flash) and an EN/ع
switch that keeps you on the same page. `/` is a redirect to `/en`; `out/index.html` is a copy of
the English home so static hosts serve something at the root.

## Notes

- The contact form is a sample: it validates, then shows a confirmation and sends nothing.
  Wire it to a form endpoint if you want it to work.
- All projects, clients, numbers and testimonials are invented for the template. The portrait is a
  Pexels photograph and the covers are drawn for this template; both are listed on `/en/credits`.
- Fonts load from Google Fonts at runtime. Self-host them if you need the site to work offline.
