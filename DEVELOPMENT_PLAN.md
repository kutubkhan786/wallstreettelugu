# Wall Street Telugu — Development Plan

Premium marketing site for Wall Street Telugu (`wallstreettelugu.com`). The workspace was empty: no existing app, README, dependencies, or client image files. This plan is the build contract before implementation.

## Design direction

Institutional, editorial, and quiet. The reference is a hedge-fund site crossed with a Bloomberg-like information density, not a generic blue forex template.

- Backgrounds stay near-black (`#080B10`, `#10151D`, `#151C26`).
- Gold (`#D6AE62`, `#F2D49A`) is reserved for eyebrows, a single word in key headlines, focus rings, and primary CTAs.
- Type is Space Grotesk for headings and Inter for body. Layout uses large type, wide margins, and hairline borders. Corners stay sharp.
- Motion is short, scroll-triggered, and disabled when `prefers-reduced-motion` is set.
- Every performance figure, testimonial, biography fact, and “live” state must be either supplied by the client or labelled as unverified / placeholder. Nothing is invented to fill a gap.

## What is true in the product

Client-stated, and labelled as such in the UI:

- Brand, domain, and social links (Telegram, YouTube, Instagram).
- Community size claim of 8,000+ members (unverified until the client confirms).
- New York session trading, education, and market discussion as the offer.
- VIP joining steps and a stated deposit band of $300–$500, subject to eligibility. Acceptance is not guaranteed.
- Copy trading from a stated minimum of $2,000. Risk is not removed.
- Historical client-submitted outcomes described only as an unverified range of about $10,000 to $67,000.

Not available yet, so the UI reserves the slot instead of faking it:

- Trader photographs, trade screenshots, P&L images, community photos.
- Structured performance series. Charts render in an explicit placeholder mode.
- Authorised testimonials and real names.
- Personal biography, licences, years of experience, and qualifications.
- A WhatsApp number and an enquiry API.
- A confirmed live-session status. The site links to YouTube and does not show a live badge.

## Stack

React, Vite, JavaScript, Tailwind CSS, Framer Motion, Lucide React, Recharts, React Router, React Hook Form. No extra libraries. Document metadata is set with a small hook instead of a head-management package. The lightbox is custom.

## Information architecture

| Route | Role |
| --- | --- |
| `/` | Full landing funnel: hero through enquiry |
| `/about` | Editorial brand story and reserved biography |
| `/services` | Four services, VIP steps, copy-trading detail |
| `/performance` | Placeholder dashboard, screenshot gallery, disclaimer |
| `/education` | Curriculum categories and editable articles |
| `/education/:slug` | Single educational article |
| `/testimonials` | Authorised stories only; designed empty state until then |
| `/contact` | Enquiry form |
| `/privacy`, `/terms`, `/risk` | Legal and risk pages linked from the footer |

Primary conversion is the free Telegram community. Secondary conversions are VIP, copy-trading, and education enquiries, WhatsApp (once a number is configured), and YouTube.

## Project structure

```
src/
  components/     layout, sections, form, lightbox
  pages/          one file per route
  data/           copy, services, education, media, performance
  hooks/
  lib/            enquiry API and WhatsApp helpers
public/
  images/         named placeholders, swapped via src/data/media.js
  robots.txt
  sitemap.xml
```

Content the client will edit lives in `src/data/` and `public/images/`, not inside layout components.

## Implementation phases

1. Scaffold Vite and install only the approved dependencies.
2. Tokens, global CSS, fonts, favicon, SEO files, and image placeholders.
3. Chrome: sticky nav, mobile menu, footer, floating WhatsApp, mobile join bar.
4. Homepage sections in the brief’s order, then the inner pages that reuse them.
5. Enquiry layer that posts only when `VITE_ENQUIRY_API_URL` is set, and says so when it is not.
6. Run the dev server and check routes, outbound links, the form, reduced motion, and desktop plus mobile layouts.

## Enquiry backend contract

`POST` JSON to `VITE_ENQUIRY_API_URL`:

```json
{
  "fullName": "",
  "email": "",
  "whatsapp": "",
  "service": "Free Community | VIP Trading | Copy Trading | Forex Education",
  "experience": "",
  "capitalRange": "",
  "message": "",
  "submittedAt": "ISO-8601"
}
```

Expect `2xx` and CORS from the site origin. Do not put API keys in frontend code. Until this variable is set, the form validates and then tells the visitor the enquiry was not saved.

`VITE_WHATSAPP_NUMBER` is digits only, country code included, no plus sign. The floating button and WhatsApp CTAs stay hidden until it is set.

## Image replacement

Put the real file in `public/images/` and point `src/data/media.js` at it. Hero uses `trader.hero`. Trading screenshots use `trading`. Testimonial photos are fields on each object in `src/data/testimonials.js`. Do not drop in stock portraits or generated people.

## Performance data replacement

Keep `src/data/performance.js` in `mode: "placeholder"` until the client supplies a structured series. Switching to `mode: "client"` and filling `series` and `records` removes the placeholder banner. Records stay labelled unverified unless `verified: true` is set on a record that has actually been independently checked.

## Motion and performance

Page transitions, hero reveal, in-view section fades, staggered cards, stat counters, a drawing VIP line, carousel drag, and chart mount animations. Images below the hero use `loading="lazy"`. Routes are code-split. Decorative canvases are `aria-hidden` and omitted under reduced motion.
