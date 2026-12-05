# HA Services — Digital studio website

A premium, responsive agency website for **HA Services**. Built with Next.js (App Router), PostgreSQL and Drizzle ORM. The first visit opens in a carefully designed **light theme**; visitors can switch to dark mode and the preference is saved in `localStorage`.

## International languages

- **Arabic, English and French** are written by hand and available instantly. Arabic uses RTL; French and English use LTR.
- The language picker offers **80+ languages** with search by native name, English name or code. Other languages are machine-translated from English on demand through [MyMemory's documented API](https://mymemory.translated.net/doc/spec.php). Translations are cached in PostgreSQL (`translation_cache`) for reuse. If the service is unavailable or a quota is reached, missing strings fall back to English and a notice is shown. Automatic translation is not a substitute for a human review of legal or marketing copy.
- On the first visit, selection order is: explicit `?lang=fr` URL → saved cookie/localStorage → country from CDN header or forwarded public IP → browser-side country lookup ([country.is](https://country.is/)) → browser language → English. The choice is saved for one year. The visitor can always override it.
- Examples: **France → French**, **Algeria → Arabic**. For multilingual countries (Belgium, Switzerland, Canada, India), the browser's language preference takes priority rather than assuming one official language.
- RTL direction is used for Arabic, Hebrew, Persian, Urdu, Pashto and Sindhi. CSS uses logical properties so spacing and alignment mirror correctly.
- The geolocation lookup sends the visitor's IP to country.is only when the host does not supply a country header. MyMemory receives public site copy only, never private form contents.
- MyMemory's free daily quota is limited. For sustained high-volume translation, replace the provider with a paid service/API key; the native AR/EN/FR versions never depend on a translation service.

## Contact

- Floating circular **official WhatsApp** button visible on every page, including the homepage: [wa.me/213784954392](https://wa.me/213784954392).
- Instagram: <https://www.instagram.com/ha_services12?fqnt=MXFoN2p0bGxlYWhxdA==>
- Email: <haservices1212@gmail.com>
- The contact form validates input, uses a hidden honeypot and a one-hour per-IP rate limit, then saves genuine enquiries to `contact_messages` via Drizzle ORM. When unavailable, visitors get direct WhatsApp and email alternatives. To see enquiries, use your database dashboard or `psql`:
  `SELECT name,email,project_type,message,created_at FROM contact_messages ORDER BY created_at DESC;`

## Run locally

```bash
npm install
npx drizzle-kit push
npm run dev
```

Open `http://localhost:3000`. `DATABASE_URL` is required in `.env` (the project template already provides it in the sandbox).

### Optional environment variables

- `NEXT_PUBLIC_SITE_URL` — public canonical URL for Open Graph, sitemap and robots when behind a proxy (otherwise uses the request host).
- `TRANSLATION_CONTACT_EMAIL` — contact email sent to MyMemory for its documented higher free quota; defaults to the public agency contact email.
- `CONTACT_RATE_SALT` — private value used when hashing IPs for contact form rate limiting. Set a long random string in production.

## Routes

| Route | Description |
| --- | --- |
| `/` | Complete multilingual homepage |
| `/services` | Detailed service directory |
| `/work` | Portfolio index; SA PERFUME is the first completed concept project, never claimed as a paid client |
| `/work/sa-perfume` | Project detail and live-site link |
| `/about` | Studio and process |
| `/contact` | Contact information and working form |
| `/api/locale` | Country detection endpoint |
| `/api/translate` | Translation and database cache endpoint |
| `/api/contact` | Form submission endpoint |
| `/sitemap.xml` · `/robots.txt` | Search-engine discovery |

## Validation

Run `npx next typegen`, `npm exec tsc -- --noEmit --pretty false`, `npm run build`, then start through the platform preview. Test the language endpoints with `cf-ipcountry: FR` and `cf-ipcountry: DZ` headers, choose a non-native language (e.g. Spanish) to verify translation caching, and submit the contact form to verify PostgreSQL persistence.
