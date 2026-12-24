# Red Owl Labs website

Static site built with [Astro](https://astro.build). Needs Node 22.12 or newer.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production files in dist/
```

## Where things live

| Change | File |
| --- | --- |
| Name, email, navigation, services | `src/data/site.ts` |
| Use cases and the homepage demo | `src/data/useCases.ts` |
| How we work steps | top of `src/pages/index.astro` |
| Illustrations | `src/components/Tile.astro`, `Parliament.astro`, `Owl.astro` |
| Colors, type, spacing | top of `src/styles/global.css` |

## Good to know

- The use cases and demo are illustrative and labelled that way. Replace them with real projects when you have them.
- The contact form opens the visitor's email app. It does not send anything to a server.
- When you have a domain, update `site` in `astro.config.mjs` and the URL in `public/robots.txt`.
- The earlier Redowl Studio version is in git at commit `ef3f07b`.
