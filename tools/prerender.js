#!/usr/bin/env node
/*
 * Generates every HTML page (with an SEO-friendly pre-rendered snapshot of the React app),
 * sitemap.xml, robots.txt, site.webmanifest and .well-known/security.txt from the files in assets/js/data/.
 * Run after you edit any data file:   node tools/prerender.js
 * (Node.js 18+ only. No npm install needed.)
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, c) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), c); };

/* the same scripts, in the same order, that the browser loads */
const SCRIPTS = [
  "assets/js/vendor/react.production.min.js", "assets/js/vendor/react-dom.production.min.js", "assets/js/vendor/htm.umd.js",
  "assets/js/data/site.js", "assets/js/data/services-1.js", "assets/js/data/services-2.js", "assets/js/data/content.js", "assets/js/data/team.js",
  "assets/js/lib/icons.js", "assets/js/lib/core.js",
  "assets/js/components/layout.js", "assets/js/components/ui.js",
  "assets/js/pages/home.js", "assets/js/pages/about.js", "assets/js/pages/services.js", "assets/js/pages/packages.js", "assets/js/pages/legal.js",
  "assets/js/main.js"
];
const STYLES = ["assets/css/bootstrap.min.css", "assets/css/fonts.css", "assets/css/base.css", "assets/css/layout.css", "assets/css/components.css", "assets/css/pages.css", "assets/css/theme.css"];

/* ---- load the React app in a sandbox (server-side render) ---- */
const sandbox = { console, setTimeout, clearTimeout, TextEncoder, TextDecoder, queueMicrotask };
sandbox.window = {}; sandbox.self = sandbox;
const ctx = vm.createContext(sandbox);
["tools/vendor/react-dom-server-legacy.browser.production.min.js"].length;
SCRIPTS.slice(0, 1).concat(["tools/vendor/react-dom-server-legacy.browser.production.min.js"], SCRIPTS.filter((f) => !/react\.production|react-dom\.production/.test(f)))
  .forEach((f) => vm.runInContext(read(f), ctx, { filename: f }));
const E = sandbox.window.ELT, S = E.S;
const renderPage = (page, rootPath, slug) => sandbox.ReactDOMServer.renderToString(sandbox.React.createElement(E.App, { page, root: rootPath, slug }));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const trim = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const URL0 = S.url.replace(/\/+$/, "");
const today = new Date().toISOString().slice(0, 10);
const realSocials = S.social.map((s) => s.url).filter((u) => !/YOUR-/.test(u));

/* ---- page list ---- */
const pages = [
  { page: "home", dir: "", title: "ethiclooptech | Cyber Security, Data & Account Recovery Agency", desc: "ethiclooptech helps individuals and small businesses with hacked account recovery, data recovery, DMCA takedowns, malware cleanup, security audits and network hardening.", prio: "1.0", freq: "weekly" },
  { page: "about", dir: "about", title: "About ethiclooptech | Ethical Cyber Security Agency", desc: "Meet ethiclooptech: an ethical cyber security and digital recovery agency built from real networking and CCTV field experience. Our story, mission, values and team.", prio: "0.7", freq: "monthly" },
  { page: "services", dir: "services", title: "Cyber Security Services | ethiclooptech", desc: "All " + S.services.length + " cyber security services: data and account recovery, DMCA takedowns, malware cleanup, audits, network hardening, backups and training. See each service workflow.", prio: "0.9", freq: "weekly" },
  { page: "packages", dir: "packages", title: "Security Packages & Pricing | ethiclooptech", desc: "Clear cyber security packages for individuals, small businesses and ongoing protection. Free first discussion and a fixed written quote before any paid work.", prio: "0.7", freq: "monthly" },
  { page: "faq", dir: "faq", title: "FAQ | Cyber Security & Recovery Questions | ethiclooptech", desc: "Answers to common questions about hacked account recovery, data recovery, takedowns, pricing, confidentiality and how ethiclooptech works.", prio: "0.7", freq: "monthly" },
  { page: "contact", dir: "contact", title: "Contact ethiclooptech | Free Security Consultation", desc: "Contact ethiclooptech for a free consultation. Message us on WhatsApp or send a request. Urgent cases such as hacked accounts and leaks are answered 24/7.", prio: "0.8", freq: "monthly" },
  { page: "privacy", dir: "privacy-policy", title: "Privacy Policy | ethiclooptech", desc: "How ethiclooptech collects, uses and protects your personal information, and the choices you have.", prio: "0.3", freq: "yearly" },
  { page: "terms", dir: "terms-and-conditions", title: "Terms and Conditions | ethiclooptech", desc: "The terms that apply to using the ethiclooptech website and hiring our cyber security and recovery services.", prio: "0.3", freq: "yearly" },
  { page: "cookies", dir: "cookie-policy", title: "Cookie Policy | ethiclooptech", desc: "What cookies and browser storage ethiclooptech uses, why, and how to manage your cookie preferences.", prio: "0.3", freq: "yearly" }
];
S.services.forEach((s) => pages.push({ page: "service", slug: s.slug, dir: "services/" + s.slug, svc: s, title: trim(s.title + " Service | ethiclooptech", 62), desc: trim(s.summary, 158), prio: "0.8", freq: "monthly" }));
pages.push({ page: "404", dir: "", file: "404.html", title: "Page not found (404) | ethiclooptech", desc: "The page you are looking for could not be found.", noindex: true });

const CSP = [
  "default-src 'self'", "script-src 'self' https://www.googletagmanager.com https://challenges.cloudflare.com", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com", "font-src 'self' data:",
  "connect-src 'self' https://formspree.io https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://challenges.cloudflare.com", "base-uri 'self'", "object-src 'none'", "form-action 'self' https://formspree.io", "upgrade-insecure-requests"
].join("; ");

const pageUrl = (p) => URL0 + "/" + (p.dir ? p.dir + "/" : "");
function breadcrumb(p) {
  const items = [{ name: "Home", item: URL0 + "/" }];
  if (p.page === "service") items.push({ name: "Services", item: URL0 + "/services/" });
  items.push({ name: p.page === "service" ? p.svc.title : p.title.split(" | ")[0], item: pageUrl(p) });
  return { "@type": "BreadcrumbList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })) };
}
const faqLd = (items) => ({ "@type": "FAQPage", mainEntity: items.map((i) => ({ "@type": "Question", name: i[0], acceptedAnswer: { "@type": "Answer", text: i[1] } })) });
function jsonLd(p) {
  if (p.noindex) return null;
  const orgId = URL0 + "/#organization";
  const org = {
    "@type": ["Organization", "ProfessionalService"], "@id": orgId, name: S.brand.name, legalName: S.brand.legalName, url: URL0 + "/",
    logo: URL0 + "/assets/img/brand/icon-512.png", image: URL0 + "/assets/img/social/og-image.jpg", description: S.brand.description,
    email: S.contact.email, telephone: S.contact.phone,
    address: { "@type": "PostalAddress", addressLocality: S.contact.city, addressRegion: S.contact.region, addressCountry: S.contact.country },
    areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide (remote services)"],
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: S.contact.email, telephone: S.contact.phone, availableLanguage: ["English", "Urdu"] }],
    knowsAbout: ["Cyber security", "Data recovery", "Account recovery", "DMCA takedown", "Digital forensics", "Network security", "Malware removal", "Security awareness training"]
  };
  if (realSocials.length) org.sameAs = realSocials;
  const web = { "@type": "WebSite", "@id": URL0 + "/#website", url: URL0 + "/", name: S.brand.name, inLanguage: S.lang, publisher: { "@id": orgId } };
  if (p.page === "home") {
    org.hasOfferCatalog = { "@type": "OfferCatalog", name: "Cyber security services", itemListElement: S.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text, url: URL0 + "/services/" + s.slug + "/", provider: { "@id": orgId } } })) };
    return { "@context": "https://schema.org", "@graph": [org, web, { "@type": "WebPage", "@id": URL0 + "/#webpage", url: URL0 + "/", name: p.title, description: p.desc, isPartOf: { "@id": URL0 + "/#website" }, about: { "@id": orgId }, inLanguage: S.lang }] };
  }
  const graph = [breadcrumb(p)];
  if (p.page === "faq") graph.push(faqLd(S.faqs.flatMap((g) => g.items.map((i) => [i.q, i.a]))));
  if (p.page === "service") {
    const s = p.svc;
    graph.push({ "@type": "Service", "@id": pageUrl(p) + "#service", name: s.title, serviceType: s.cat, description: s.summary, url: pageUrl(p), provider: org, areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide (remote services)"] });
    graph.push(faqLd(s.faqs));
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function build(p) {
  const is404 = p.page === "404";
  const depth = p.dir ? p.dir.split("/").length : 0;
  const R = is404 ? "/" : "../".repeat(depth);
  const abs = (x) => URL0 + "/" + x;
  const ld = jsonLd(p), url = pageUrl(p);
  const head = [
    '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>" + esc(p.title) + "</title>", '<meta name="description" content="' + esc(p.desc) + '">',
    '<meta name="robots" content="' + (p.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1") + '">',
    p.noindex ? "" : '<link rel="canonical" href="' + url + '">',
    '<meta name="theme-color" content="#05171b" media="(prefers-color-scheme: dark)">', '<meta name="theme-color" content="#edf3ef" media="(prefers-color-scheme: light)">', '<meta name="color-scheme" content="dark light">', '<meta name="referrer" content="strict-origin-when-cross-origin">',
    '<meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">', '<meta name="author" content="' + esc(S.brand.name) + '">',
    S.config.googleVerification ? '<meta name="google-site-verification" content="' + esc(S.config.googleVerification) + '">' : "",
    S.config.bingVerification ? '<meta name="msvalidate.01" content="' + esc(S.config.bingVerification) + '">' : "",
    '<meta property="og:type" content="website">', '<meta property="og:site_name" content="' + esc(S.brand.name) + '">', '<meta property="og:locale" content="en_US">',
    '<meta property="og:title" content="' + esc(p.title) + '">', '<meta property="og:description" content="' + esc(p.desc) + '">', '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + abs("assets/img/social/og-image.jpg") + '">', '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="ethiclooptech cyber security agency: Cyber security you can trust. Recovery when it matters.">',
    '<meta name="twitter:card" content="summary_large_image">', S.config.twitterHandle ? '<meta name="twitter:site" content="' + esc(S.config.twitterHandle) + '">' : "",
    '<meta name="twitter:title" content="' + esc(p.title) + '">', '<meta name="twitter:description" content="' + esc(p.desc) + '">',
    '<meta name="twitter:image" content="' + abs("assets/img/social/og-image.jpg") + '">', '<meta name="twitter:image:alt" content="ethiclooptech cyber security agency">',
    '<link rel="icon" href="' + R + 'favicon.ico" sizes="48x48">',
    '<link rel="icon" type="image/png" sizes="32x32" href="' + R + 'assets/img/brand/favicon-32.png">', '<link rel="icon" type="image/png" sizes="16x16" href="' + R + 'assets/img/brand/favicon-16.png">',
    '<link rel="apple-touch-icon" href="' + R + 'assets/img/brand/apple-touch-icon.png">', '<link rel="manifest" href="' + R + 'site.webmanifest">',
    STYLES.map((f) => '<link rel="stylesheet" href="' + R + f + '">').join("\n  "),
    '<script src="' + R + 'assets/js/boot.js"></script>',
    ld ? '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>" : ""
  ].filter(Boolean).join("\n  ");
  const scripts = SCRIPTS.map((f) => '<script src="' + R + f + '"></script>').join("\n  ");
  return "<!DOCTYPE html>\n<html lang=\"" + S.lang + "\">\n<head>\n  " + head + "\n</head>\n<body data-page=\"" + p.page + "\" data-root=\"" + R + "\"" + (p.slug ? ' data-slug="' + p.slug + '"' : "") + ">\n" +
    '  <div id="preloader" aria-hidden="true"><div class="pl-inner"><img class="logo-img logo-on-dark" src="' + R + 'assets/img/brand/logo-light.webp" width="200" height="33" alt=""><img class="logo-img logo-on-light" src="' + R + 'assets/img/brand/logo-dark.webp" width="200" height="33" alt=""><div class="pl-bar"><i></i></div></div></div>\n' +
    '  <div id="root">' + renderPage(p.page, R, p.slug) + "</div>\n  " + scripts + "\n</body>\n</html>\n";
}

pages.forEach((p) => { const f = p.file || (p.dir ? p.dir + "/index.html" : "index.html"); write(f, build(p)); });
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter((p) => !p.noindex).map((p) => "  <url>\n    <loc>" + pageUrl(p) + "</loc>\n    <lastmod>" + today + "</lastmod>\n    <changefreq>" + p.freq + "</changefreq>\n    <priority>" + p.prio + "</priority>\n  </url>").join("\n") + "\n</urlset>\n");
write("_headers", "# Security headers. Used automatically by Cloudflare Pages and Netlify. GitHub Pages ignores this file (put the domain behind free Cloudflare to get the same headers).\n/*\n  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n  Cross-Origin-Opener-Policy: same-origin\n  Content-Security-Policy: " + CSP + "; frame-ancestors 'none'\n");
write("robots.txt", "User-agent: *\nAllow: /\nDisallow: /404.html\nDisallow: /tools/\nDisallow: /docs/\n\nSitemap: " + URL0 + "/sitemap.xml\n");
write("site.webmanifest", JSON.stringify({ name: S.brand.name, short_name: S.brand.name, description: S.brand.tagline, start_url: "./", display: "standalone", background_color: "#05171b", theme_color: "#05171b",
  icons: [{ src: "assets/img/brand/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "assets/img/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }] }, null, 2) + "\n");
const exp = new Date(); exp.setFullYear(exp.getFullYear() + 1);
write(".well-known/security.txt", "Contact: mailto:" + S.contact.email + "\nExpires: " + exp.toISOString() + "\nPreferred-Languages: en\nCanonical: " + URL0 + "/.well-known/security.txt\n");
console.log("Done: " + pages.length + " pages built for " + URL0);
process.exit(0);
