# Redowl Studio website

Static site built with [Astro](https://astro.build). Needs Node 22.12 or newer.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production files in dist/
```

## Where things live

| Change | File |
| --- | --- |
| Email, navigation, services | `src/data/site.ts` |
| Projects and case study text | `src/data/work.ts` |
| Project images | `src/assets/work/` (`<slug>.webp`, plus optional `-wide`, `-detail`, `-mobile`) |
| Colors, type, spacing | top of `src/styles/global.css` |
| Hero owls | `src/components/Parliament.astro` and `Owl.astro` |

Add a project by adding an entry to `src/data/work.ts` and a matching `<slug>.webp`. Its page is created automatically.

## Before replacing the current redowl.studio

- Case study buttons link to `https://redowl.studio/case-studies/...`. Keep those pages hosted, or change `live` in `src/data/work.ts`.
- The contact form opens the visitor's email app. It does not send anything to a server.
- `public/og.png` is the image shown when the site is shared.
