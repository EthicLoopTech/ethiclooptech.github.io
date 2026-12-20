/* ethiclooptech core: shared helpers used by every component.  Everything is exposed on window.ELT. */
(function () {
  "use strict";
  const { useState, useEffect, useRef, useMemo, useContext, createContext } = React;
  const html = htm.bind(React.createElement);
  const S = window.SITE;

  /* merge the data files into one SITE object */
  S.services = [].concat(window.SITE_SERVICES_1, window.SITE_SERVICES_2);
  S.services.forEach((s) => { const c = S.categories.find((x) => x.name === s.cat); s.catSlug = c ? c.slug : ""; });
  Object.assign(S, window.SITE_CONTENT);
  S.team = window.SITE_TEAM;
  const IC = window.ICONS || { bi: {}, brand: {} };
  const isBrowser = typeof document !== "undefined";
  const IS_FILE = isBrowser && location.protocol === "file:";      // opened by double-click: folder links need index.html

  /* ---------- page context: which page, and how far it sits from the site root ---------- */
  const PageCtx = createContext({ page: "home", root: "", slug: "" });
  function usePage() {
    const c = useContext(PageCtx);
    const u = (p) => { p = p || ""; let x = c.root + p; if (IS_FILE && (p === "" || p.endsWith("/"))) x += "index.html"; return x; };
    const a = (p) => c.root + "assets/" + p;
    return { page: c.page, slug: c.slug, root: c.root, u, a };
  }
  /* Title Case for headings and buttons. Keeps acronyms (DMCA, FAQ), brand words (WhatsApp, ethiclooptech) and small words in lower case. */
  const SMALL = new Set("a an the and or but nor for so yet of in on at to by from with as per via vs into over".split(" "));
  function tc(str) {
    if (!str) return str;
    const words = String(str).split(" ");
    return words.map((w, i) => {
      if (!w) return w;
      const m = w.match(/^([^A-Za-z0-9]*)(.*)$/); const lead = m[1], core = m[2];
      if (!core) return w;
      if (core === "ethiclooptech" || /\d/.test(core) || /[A-Z]/.test(core.slice(1))) return w;   // brand, numbers, acronyms, camelCase
      const prev = i > 0 ? words[i - 1] : "";
      const first = i === 0 || /[:?.!]$/.test(prev);
      const bare = core.toLowerCase().replace(/[^a-z]/g, "");
      if (!first && i !== words.length - 1 && SMALL.has(bare)) return lead + core.toLowerCase();
      return lead + core.replace(/(^|-)([a-z])/g, (x, p, c) => p + c.toUpperCase());
    }).join(" ");
  }
  const waLink = (msg) => "https://wa.me/" + S.contact.whatsapp + "?text=" + encodeURIComponent(msg || generalMsg());
  const serviceUrl = (s) => S.url.replace(/\/+$/, "") + "/services/" + s.slug + "/";
  /* ready-made WhatsApp message for one service (used by every WhatsApp button on a service) */
  const serviceMsg = (s) => ["Hello ethiclooptech,", "", "I would like to avail this service:", "*" + s.title + "* (" + s.cat + ")", "",
    "I found it on your website: " + serviceUrl(s), "", "Could you please tell me the next steps, timeline and price?", "",
    "Details I can share:"].concat(s.needs.slice(0, 3).map((n) => "- " + n)).concat(["", "My name: "]).join("\n");
  const packageMsg = (p) => ["Hello ethiclooptech,", "", "I am interested in the *" + p.name + "* package (" + p.tag.toLowerCase() + ").", "", "Please send me a quote and the next steps.", "", "My name: "].join("\n");
  /* general message (used by buttons that are not about one service) */
  const generalMsg = () => S.contact.whatsappMessage + "\n\nMy name: ";
  const telLink = () => "tel:" + S.contact.phone.replace(/\s/g, "");
  const svcBySlug = (slug) => S.services.find((s) => s.slug === slug);

  /* ---------- small UI primitives ---------- */
  function Icon({ name, className }) {
    return html`<svg className=${"ic " + (className || "")} viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" dangerouslySetInnerHTML=${{ __html: IC.bi[name] || "" }}></svg>`;
  }
  function Brand({ slug }) {
    return html`<svg className="ic" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d=${IC.brand[slug] || ""}></path></svg>`;
  }
  /* Logo: shows the white logo on dark theme and the dark logo on light theme. onDark = always white (footer). */
  function Logo({ width = 176, onDark }) {
    const { a } = usePage();
    const h = Math.round(width * 70 / 430);
    const img = (v, cls) => html`<img className=${cls} src=${a("img/brand/logo-" + v + ".webp")} width=${width} height=${h} alt="ethiclooptech logo" decoding="async" />`;
    return onDark ? img("light", "logo-img") : html`<${React.Fragment}>${img("light", "logo-img logo-on-dark")}${img("dark", "logo-img logo-on-light")}<//>`;
  }
  function SecHead({ kicker, title, lead, id, left }) {
    return html`<div className=${"sec-head reveal" + (left ? " left" : "")}>
      ${kicker && html`<span className="kicker">${kicker}</span>`}
      <h2 id=${id}>${tc(title)}</h2>
      ${lead && html`<p className="lead">${lead}</p>`}
    </div>`;
  }
  function Section({ id, tone, kicker, title, lead, children, left, sr }) {
    const tid = id ? id + "-title" : undefined;
    return html`<section className=${"sec" + (tone ? " sec-" + tone : "")} id=${id} aria-labelledby=${title ? tid : undefined}>
      <div className="container">
        ${!title && sr && html`<h2 className="visually-hidden">${sr}</h2>`}
        ${title && html`<${SecHead} id=${tid} kicker=${kicker} title=${title} lead=${lead} left=${left} />`}
        ${children}
      </div>
    </section>`;
  }
  function Breadcrumb({ items }) {
    const { u } = usePage();
    return html`<nav className="crumbs" aria-label="Breadcrumb"><ol>
      ${items.map((it, i) => html`<li key=${i}>${it.path !== undefined && i < items.length - 1 ? html`<a href=${u(it.path)}>${it.label}</a>` : html`<span aria-current=${i === items.length - 1 ? "page" : undefined}>${it.label}</span>`}</li>`)}
    </ol></nav>`;
  }
  function PageHero({ kicker, title, text, crumbs, children }) {
    return html`<section className="page-hero"><div className="container">
      ${crumbs && html`<${Breadcrumb} items=${crumbs} />`}
      ${kicker && html`<span className="kicker">${kicker}</span>`}
      <h1>${tc(title)}</h1>
      ${text && html`<p className="page-hero-text">${text}</p>`}
      ${children}
    </div></section>`;
  }

  /* ---------- hooks ---------- */
  function useInView(ref, threshold) {
    const [seen, setSeen] = useState(false);
    useEffect(() => {
      const el = ref.current; if (!el) return;
      if (!("IntersectionObserver" in window)) { setSeen(true); return; }
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: threshold || 0.3 });
      io.observe(el); return () => io.disconnect();
    }, []);
    return seen;
  }
  function useCount(target, go) {
    const [n, setN] = useState(0);
    useEffect(() => {
      if (!go) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
      const t0 = performance.now(), dur = 1200; let raf;
      const tick = (t) => { const p = Math.min((t - t0) / dur, 1); setN(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
    }, [go, target]);
    return n;
  }
  const reducedMotion = () => isBrowser && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- cookie consent + analytics (analytics loads only after consent) ---------- */
  const CK = "elt_consent_v1";
  const Consent = {
    get() { try { return JSON.parse(localStorage.getItem(CK)); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(CK, JSON.stringify(v)); } catch (e) {} Consent.apply(v); },
    apply(v) {
      const id = S.config.gaId;
      if (!id || !v || !v.analytics) { if (window.gtag && id) window.gtag("consent", "update", { analytics_storage: "denied" }); return; }
      if (window.__gaLoaded) { window.gtag("consent", "update", { analytics_storage: "granted" }); return; }
      window.__gaLoaded = true; window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date()); window.gtag("consent", "update", { analytics_storage: "granted" });
      window.gtag("config", id, { anonymize_ip: true, allow_google_signals: false });
      const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id); document.head.appendChild(s);
    }
  };

  window.ELT = Object.assign(window.ELT || {}, { tc, packageMsg, generalMsg, serviceUrl, React, html, S, IC, Icon, Brand, Logo, SecHead, Section, Breadcrumb, PageHero, PageCtx, usePage, waLink, serviceMsg, telLink, svcBySlug, useInView, useCount, reducedMotion, Consent, isBrowser, IS_FILE });
})();
