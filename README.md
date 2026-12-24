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
| Audit offer | `src/pages/audit.astro` |
| Cost calculator | `src/components/Calculator.astro` |
| Questions and answers | `src/data/questions.ts` |
| Use cases and the homepage demo | `src/data/useCases.ts` |
| How we work steps | top of `src/pages/services.astro` |
| Photos | `src/assets/photos/` (replace a file, keep its name) |
| Colors, type, spacing | top of `src/styles/global.css` |

## Good to know

- The use cases and demo are illustrative and labelled that way. Replace them with real projects when you have them.
- The contact form posts to `api/contact.js`, which emails you through [Resend](https://resend.com). Add `RESEND_API_KEY` in Vercel (Project, Settings, Environment Variables) and redeploy. Until then, or if sending fails, the form opens the visitor's email app with the message filled in. Set `CONTACT_TO` and `CONTACT_FROM` once your domain is verified in Resend; before that, Resend only delivers to the address you signed up with, so set `CONTACT_TO` to that.
- The answers in `src/data/questions.ts` and the offer in `src/pages/audit.astro` are promises to customers. Check them before you advertise the site.
- Fill in `contact` and `founder` in `src/data/site.ts` to show WhatsApp, a booking link, and a founder section.
- Photos are from Unsplash under the [Unsplash License](https://unsplash.com/license) and the hero film is cut from [Coverr](https://coverr.co/license) clips. Both are free for commercial use. All share one warm, muted colour grade; grade new pictures to match. Photographers: Creatopy, TheStandingDesk, LinkedIn Sales Solutions, Leon Seibert, Vitaly Gariev, Yolk CoWorking, Adrian Sulyok, Daniel McCullough, Helena Lopes, Luke Caunt, Romain Dancre.
- The hero film is `public/video/reel.mp4` (desktop) and `reel-small.mp4` (phones). Its still frame is `src/assets/photos/hero.jpg`.
- The people shown are stock models, not the team.
- When you have a domain, update `site` in `astro.config.mjs` and the URL in `public/robots.txt`.
- The earlier Redowl Studio version is in git at commit `ef3f07b`.
