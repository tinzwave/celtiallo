# Celtiallo website

Next.js site for Celtiallo Nigeria Limited, replacing the WordPress site at celtiallo.com.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Where to change things

| What | File |
| --- | --- |
| Estates, sizes, prices, price list date | `src/lib/estates.ts` |
| Phone, email, address, social links | `src/lib/site.ts` |
| Team | `src/lib/team.ts` |
| Colours and type | `src/app/globals.css` |
| Redirects from old URLs | `next.config.ts` |
| Hero film | `public/video/` (landscape and portrait) |

## Enquiries

The enquiry form opens WhatsApp or the visitor's email app with the message written out. Nothing is stored on a server.

## Content

- Header dropdowns (Estates, Services, About) are built in `src/lib/menu.ts`; main links are in `src/lib/site.ts`
- Articles live in `src/lib/articles.ts`.
- Do not lay blend-mode effects such as `.grain` over a playing video; it causes dropped frames.
- Pictures: add originals to `public/images`. `npm run dev` and `npm run build` create the sized copies in `public/_img` (or run `npm run images`).
- Price flyers, YouTube videos and the downloadable form are listed in `src/lib/media.ts`.
