# ethiclooptech website

Professional multi-page cyber security agency website. HTML + CSS + Bootstrap 5 + React. **No build step, no npm, no external CDNs.** Everything is self-hosted, so it loads fast and cannot break when a CDN is down.

## Pages (34)
| URL | Page |
|---|---|
| `/` | Home: hero, services by category, popular services, packages, process, case studies, team slider, moving testimonials, FAQ, contact |
| `/about/` | Story, mission, values, process, team slider, frameworks and tools |
| `/services/` | All 24 services with search and category filter |
| `/services/<name>/` | **One page per service (24):** overview, full start-to-finish workflow, what we need from you, what you receive, timeline and pricing, honest limits, service-specific FAQs, related services, direct WhatsApp / call / message buttons and a pre-filled request form |
| `/packages/` | Packages, what every engagement includes, pricing FAQ |
| `/faq/` | All FAQs in four categories |
| `/contact/` | Contact details and form |
| `/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/` | Legal pages |
| `404.html` | Custom animated 404 page |

## Folder structure
```
ethiclooptech-site/
├── index.html                         Home (generated)
├── 404.html                           Custom 404 (generated)
├── about/  services/  packages/  faq/  contact/
│   └── index.html                     one folder per page (generated)
├── services/<service-name>/index.html one folder per service (generated)
├── privacy-policy/  terms-and-conditions/  cookie-policy/
├── sitemap.xml  robots.txt  site.webmanifest  favicon.ico   (generated / static)
├── .well-known/security.txt           how researchers can report vulnerabilities
├── assets/
│   ├── css/    bootstrap.min.css, base.css, layout.css, components.css, pages.css
│   ├── fonts/  Manrope + Inter (self-hosted)
│   ├── img/    brand/ (logos, favicons)  social/ (preview image)  team/ (member photos)
│   └── js/
│       ├── data/        <- YOUR CONTENT: site.js, services-1.js, services-2.js, content.js, team.js
│       ├── lib/         core.js (helpers), icons.js (inline icons)
│       ├── components/  layout.js (header, footer, cookie banner), ui.js (cards, slider, form, FAQ)
│       ├── pages/       home.js, about.js, services.js, packages.js, legal.js
│       ├── vendor/      React, ReactDOM, htm
│       ├── main.js      starts the site     boot.js  loading screen + https redirect
├── tools/   prerender.js, set-domain.py, check_links.py
└── docs/    SEO-GUIDE.md
```

## Light and dark theme
The site follows the device setting automatically (light or dark). A sun / moon button in the header lets visitors choose, and the choice is remembered. Dark is the default look; light is a soft mint theme (no pure white). Colours live in `assets/css/base.css` (dark) and `assets/css/theme.css` (light). The logo switches automatically.

## 1. Edit your content (only the files in `assets/js/data/`)
| What | File |
|---|---|
| Email, phone, **WhatsApp number** (already set to +92 322 8943722) (`923001234567`, no + or spaces), address, social links, domain, form/analytics ids | `data/site.js` |
| Any service: text, workflow steps, requirements, deliverables, FAQs | `data/services-1.js`, `data/services-2.js` (copy a block to add a service; a new page is created automatically) |
| Packages, case studies, testimonials, general FAQs, About text | `data/content.js` |
| Team members (name, role, bio, photo, links) | `data/team.js` (copy one block per person) |

Team photos: put square images (480 x 480, `.webp` or `.jpg`) in `assets/img/team/` and write the file name in `photo`.
Everything marked `[DUMMY]` is sample data. Replace it before going live. Social links that still contain `YOUR-` are hidden from search-engine data automatically.

## 2. Set your address and rebuild (important for SEO)
```
python3 tools/set-domain.py https://www.yourdomain.com
node tools/prerender.js
```
`prerender.js` regenerates every HTML page (so Google sees your real content), the sitemap, robots.txt and the structured data (Organization, Service, FAQ, breadcrumbs). **Run it every time you edit a data file.** Without Python/Node, use find and replace to change `https://malikhaseebriaz1010.github.io/ethiclooptech` to your address in all files.

## 3. Publish free on GitHub Pages
1. Create a **public** repository named `YOUR-NAME.github.io` (the custom 404 page needs the site at the root of a domain). A custom domain is even better.
2. Upload everything in this folder, including `.nojekyll`, `.well-known` and `assets`.
3. Settings > Pages > Deploy from a branch > `main` / `(root)`.
4. Tick **Enforce HTTPS**. This is the real HTTPS enforcement. The site also redirects http to https in code and sends `upgrade-insecure-requests`.

## 4. Contact form (spam protected)
Create a free form at formspree.io and paste its URL into `config.formEndpoint` in `data/site.js`. Until then the form opens WhatsApp with the message pre-filled, so it never breaks.
Built-in spam protection: hidden honeypot field, minimum fill time, 60-second resend limit, length limits and full validation. Optional Cloudflare Turnstile: put only the **site key** in `config.turnstileSiteKey` (secret keys never go in this repository).

## 5. Analytics and Search Console
`config.gaId` (Google Analytics 4, loads only after cookie consent), `config.googleVerification` and `config.bingVerification`. Then run `prerender.js`, upload, verify and submit `sitemap.xml`. See `docs/SEO-GUIDE.md`.

## WhatsApp messages
Every WhatsApp button on a service (cards, service page, floating button on that page) opens WhatsApp with a ready-made message for that service: its name, category, page link, the details the client can share, and a line for their name. Buttons outside services (home, contact, header) send a general message. The wording is built in `assets/js/lib/core.js` (`serviceMsg`, `packageMsg`, `generalMsg`) and the general text is `whatsappMessage` in `data/site.js`.

## 6. Security notes
No secrets live in the front end: the form URL, GA id and Turnstile site key are public identifiers by design. A strict Content Security Policy is set on every page (edit `CSP` in `tools/prerender.js` if you add a new third-party script). GitHub Pages cannot send HSTS or other headers. The file `_headers` (generated) contains the full set (HSTS, nosniff, frame protection, CSP): Cloudflare Pages and Netlify use it automatically, and for GitHub Pages you can put the domain behind free Cloudflare. The long address you see when opening the site from a folder (`/home/.../index.html`) is only because it is opened locally; online the address is short, for example `https://yourdomain.com/faq/`.

## 7. Test locally
```
python3 -m http.server 8000      # open http://localhost:8000
python3 tools/check_links.py     # broken links, anchors, missing images, alt text
```
Automated checks on this build: 34 pages load with no console errors, no horizontal scroll on phones, 0 accessibility violations (axe-core incl. colour contrast), all internal links valid, every image has alt text and size.

## Legal pages
The Privacy Policy, Terms and Cookie Policy are professional starting points written for this business. Have a lawyer review them before relying on them.
