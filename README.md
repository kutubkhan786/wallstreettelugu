# Wall Street Telugu

Premium marketing site for the Wall Street Telugu trading community. React, Vite, Tailwind CSS, Framer Motion, Recharts, React Router, and React Hook Form.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Copy `.env.example` to `.env` when you have values. Leave both variables empty until they are real.

## Environment

`VITE_ENQUIRY_API_URL`  
POST endpoint for the enquiry form. Until this is set, the form validates and then tells the visitor the enquiry was **not** saved.

`VITE_WHATSAPP_NUMBER`  
Digits only, country code included, no plus sign (`919876543210`). WhatsApp buttons stay hidden until this is set.

The endpoint should accept:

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

Respond with a 2xx status and allow the site origin through CORS. Do not place API keys in frontend code.

## Replace client media

Edit `src/data/media.js`. Put files in `public/images/trader`, `public/images/trading`, and `public/images/testimonials`. Use the trader’s own photographs. Do not drop in stock portraits or generated people.

## Replace performance, stories, and videos

- `src/data/performance.js` — set `mode` to `"client"` and fill `series` and `records`. Leave `verified` false unless a record was independently checked.
- `src/data/testimonials.js` — add a quote only when the member agreed, and set `nameAuthorised`.
- `src/data/videos.js` — add a YouTube id, title, and level. The social and education sections embed it.
- `src/data/education.js` — add or edit written guides, then add the new URL to `public/sitemap.xml`.

The chart ships in placeholder mode on purpose. The sample curve is labelled as a sample and is not a profit figure.

## Design notes

The direction, page map, and honesty rules are in `DEVELOPMENT_PLAN.md`.
