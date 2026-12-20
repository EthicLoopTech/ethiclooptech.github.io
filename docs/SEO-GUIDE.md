# SEO and online presence guide for ethiclooptech

Nobody can guarantee rankings, but these steps are what search engines and clients actually reward. Do them in this order.

## 1. Make every account point to the website (and back)
- Use the **same name, spelling and logo** everywhere: `ethiclooptech`. Use the same short description and the same email/phone.
- Put the website link in the bio of Instagram, Facebook, LinkedIn company page, X, YouTube (About), TikTok, GitHub (profile README and organization), Telegram channel.
- Add the real profile links to `social` in `assets/js/data/site.js`. They go into the page footer, contact section and the structured data (`sameAs`) so Google connects the accounts to the website as one brand.
- Link back from each account: use the website URL, not a link-in-bio service, where the platform allows it.

## 2. Google properties (free, highest impact)
1. **Google Search Console**: verify the site, submit `sitemap.xml`, request indexing of the home page.
2. **Google Business Profile**: category "Computer security service". If you serve clients remotely, create it as a service-area business and hide the street address. Add services, photos, logo and the website link. Ask happy clients for reviews.
3. **Bing Webmaster Tools**: import from Search Console in one click.

## 3. Keywords to target (already used in the page copy and FAQ)
Local: cyber security company Lahore, data recovery Lahore, CCTV and network security Lahore.
Problem based: hacked Instagram account recovery, Facebook account recovery help, DMCA takedown service, remove leaked photos from Google, formatted hard drive recovery, remove spyware from phone, ransomware removal, WordPress security audit, phishing awareness training.
Add more as you learn what people search. Search Console > Performance shows the real queries.

## 4. Content that brings clients (the site is built to link to it)
Write one useful article a week or two on LinkedIn, Medium or a blog, each ending with a link to the matching service section. Ideas: "What to do in the first hour after your Instagram is hacked", "How DMCA takedowns work", "Can deleted files be recovered?", "5 router settings every office must change", "How to spot a fake invoice email". Short videos of the same topics work for Instagram Reels, TikTok and YouTube Shorts, with the keyword in the caption and on-screen text.

## 5. Instagram and social SEO
Put the main keyword in the **Name** field (for example "ethiclooptech | Cyber Security"), not only the username. Use keyword-rich bio, captions, alt text and Reels descriptions. Pin posts that explain your services, and keep a Highlight for "Services", "Reviews" and "FAQ".

## 6. Trust signals and backlinks
Real client reviews (with permission) on Google, LinkedIn and the site; certifications and training pages (TryHackMe, Hack The Box, CompTIA etc.) with links; listings in honest local business directories; guest posts and partnerships with local IT shops, web designers and lawyers.

## 7. Technical SEO already done
Unique titles and descriptions per page, canonical URLs, Open Graph and Twitter preview image (1200 x 630), JSON-LD (Organization, ProfessionalService with service catalog, FAQPage, WebSite, breadcrumbs), `sitemap.xml`, `robots.txt`, semantic headings, alt text on all images, fast loading (self-hosted assets, WebP images, lazy loading), mobile-first layout, HTTPS.
After you change content run `node tools/prerender.js` so these stay in sync.

## 8. Measure monthly
Search Console: impressions, clicks, queries, pages. Analytics (after cookie consent): visits, source, form submissions. Track which channel (Instagram, Google, WhatsApp) brings clients and do more of that.
