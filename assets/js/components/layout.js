/* Layout components: header with service menu, footer, floating buttons, cookie banner. */
(function () {
  "use strict";
  const { html, S, Icon, Brand, Logo, usePage, waLink, telLink, Consent, React, tc, serviceMsg, svcBySlug } = window.ELT;
  const { useState, useEffect } = React;

  /* light / dark switch. Follows the device automatically until the visitor chooses (boot.js sets the first value). */
  function ThemeToggle() {
    const [theme, setTheme] = useState("dark");
    useEffect(() => {
      const read = () => setTheme(document.documentElement.getAttribute("data-theme") || "dark");
      read(); window.addEventListener("elt:theme", read); return () => window.removeEventListener("elt:theme", read);
    }, []);
    const toggle = () => {
      const next = theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("elt_theme", next); } catch (e) {}
      window.dispatchEvent(new Event("elt:theme"));
    };
    return html`<button type="button" className="theme-toggle" onClick=${toggle} aria-label=${theme === "light" ? "Switch to dark theme" : "Switch to light theme"} title=${theme === "light" ? "Dark theme" : "Light theme"}><${Icon} name=${theme === "light" ? "bi-moon-stars-fill" : "bi-sun-fill"} /></button>`;
  }

  function Header() {
    const { page, u } = usePage();
    const [open, setOpen] = useState(false);
    const [sub, setSub] = useState(false);
    const [solid, setSolid] = useState(page !== "home");
    const active = page === "service" ? "services" : page;
    useEffect(() => {
      if (page !== "home") return;
      const f = () => setSolid(window.scrollY > 24); f();
      window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
    }, [page]);
    const close = () => { setOpen(false); setSub(false); };
    return html`<header className=${"site-header" + (solid || open ? " solid" : "") + (open ? " menu-open" : "")}>
      <nav className="navbar navbar-expand-lg container" aria-label="Main navigation">
        <a className="navbar-brand" href=${u("")} aria-label="ethiclooptech home"><${Logo} width=${172} /></a>
        <${ThemeToggle} />
        <button className=${"navbar-toggler" + (open ? " is-open" : "")} type="button" aria-controls="main-nav" aria-expanded=${open} aria-label=${open ? "Close menu" : "Open menu"} onClick=${() => setOpen(!open)}><span></span><span></span><span></span></button>
        <div id="main-nav" className=${"collapse navbar-collapse" + (open ? " show" : "")}>
          <ul className="navbar-nav mx-lg-auto">
            ${S.nav.map((n) => n.menu
              ? html`<li className="nav-item has-menu" key=${n.key}>
                  <div className="nav-split">
                    <a className=${"nav-link" + (active === n.key ? " active" : "")} href=${u(n.path)} aria-current=${active === n.key ? "page" : undefined} onClick=${close}>${n.label}</a>
                    <button type="button" className=${"sub-toggle" + (sub ? " on" : "")} aria-label="Show service categories" aria-expanded=${sub} onClick=${() => setSub(!sub)}><${Icon} name="bi-chevron-down" /></button>
                  </div>
                  <div className=${"mega" + (sub ? " open" : "")}>
                    <ul className="mega-list">
                      ${S.categories.map((c) => html`<li key=${c.slug}><a href=${u(n.path) + "#" + c.slug} onClick=${close}>
                        <span className="mega-ico"><${Icon} name=${c.icon} /></span><span><b>${c.name}</b><small>${c.text}</small></span></a></li>`)}
                    </ul>
                    <a className="mega-all" href=${u(n.path)} onClick=${close}>View All ${S.services.length} Services <${Icon} name="bi-arrow-right" /></a>
                  </div>
                </li>`
              : html`<li className="nav-item" key=${n.key}><a className=${"nav-link" + (active === n.key ? " active" : "")} href=${u(n.path)} aria-current=${active === n.key ? "page" : undefined} onClick=${close}>${n.label}</a></li>`)}
          </ul>
          <a className="btn-cta" href=${u("contact/")} onClick=${close}><span>Free Consultation</span><span className="btn-cta-ic"><${Icon} name="bi-arrow-right" /></span></a>
        </div>
      </nav>
    </header>`;
  }

  const POPULAR = ["data-recovery", "hacked-account-recovery", "dmca-takedown-leak-removal", "ransomware-malware-cleanup", "wifi-network-hardening", "cctv-iot-camera-security"];
  function Footer() {
    const { u } = usePage();
    const pop = POPULAR.map((s) => S.services.find((x) => x.slug === s)).filter(Boolean);
    return html`<footer className="site-footer">
      <div className="container">
        <div className="row gy-5 gx-4 gx-lg-5">
          <div className="col-lg-4">
            <a href=${u("")} aria-label="ethiclooptech home"><${Logo} width=${176} onDark=${true} /></a>
            <p className="mt-3 foot-text">${S.brand.tagline}. Ethical, legal and confidential security help for individuals and small businesses.</p>
            <ul className="social" aria-label="Social media">
              ${S.social.map((s) => html`<li key=${s.name}><a href=${s.url} target="_blank" rel="me noopener noreferrer" aria-label=${s.name + " (opens in a new tab)"}><${Brand} slug=${s.slug} /></a></li>`)}
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h2 className="foot-h">Popular services</h2>
            <ul className="foot-links">${pop.map((s) => html`<li key=${s.slug}><a href=${u("services/" + s.slug + "/")}>${s.title}</a></li>`)}</ul>
          </div>
          <div className="col-6 col-lg-2">
            <h2 className="foot-h">Company</h2>
            <ul className="foot-links">
              <li><a href=${u("")}>Home</a></li><li><a href=${u("about/")}>About</a></li><li><a href=${u("services/")}>All Services</a></li>
              <li><a href=${u("packages/")}>Packages</a></li><li><a href=${u("faq/")}>FAQ</a></li><li><a href=${u("contact/")}>Contact</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h2 className="foot-h">Contact</h2>
            <ul className="foot-links">
              <li><a href=${"mailto:" + S.contact.email}>${S.contact.email}</a></li>
              <li><a href=${telLink()}>${S.contact.phone}</a></li>
              <li><a href=${waLink()} target="_blank" rel="noopener noreferrer">WhatsApp Chat</a></li>
              <li>${S.contact.address}</li>
            </ul>
          </div>
          <div className="col-6 col-lg-12 foot-legal-col">
            <h2 className="foot-h">Legal</h2>
            <ul className="foot-links foot-inline">
              <li><a href=${u("privacy-policy/")}>Privacy Policy</a></li>
              <li><a href=${u("terms-and-conditions/")}>Terms and Conditions</a></li>
              <li><a href=${u("cookie-policy/")}>Cookie Policy</a></li>
              <li><button type="button" className="link-btn" onClick=${() => window.dispatchEvent(new Event("elt:cookies"))}>Cookie Settings</button></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© ${new Date().getFullYear()} ${S.brand.legalName}. All rights reserved.</span>
          <span>We only work on systems and accounts you own or are authorized to manage.</span>
        </div>
      </div>
    </footer>`;
  }

  function Floating() {
    const { page, slug } = usePage();
    const svc = page === "service" ? svcBySlug(slug) : null;       // on a service page the button sends that service's message
    const [top, setTop] = useState(false);
    useEffect(() => { const f = () => setTop(window.scrollY > 700); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
    return html`<aside className="fab" aria-label="Quick contact">
      <button type="button" className=${"fab-top" + (top ? " show" : "")} aria-label="Back to top" onClick=${() => window.scrollTo({ top: 0, behavior: "smooth" })}><${Icon} name="bi-arrow-up" /></button>
      <a className="fab-wa" href=${waLink(svc ? serviceMsg(svc) : undefined)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp (opens in a new tab)"><${Icon} name="bi-whatsapp" /><span>WhatsApp</span></a>
    </aside>`;
  }

  function CookieBanner() {
    const { u } = usePage();
    const [show, setShow] = useState(false), [panel, setPanel] = useState(false), [an, setAn] = useState(false);
    useEffect(() => {
      const c = Consent.get();
      if (c) Consent.apply(c); else setShow(true);
      const open = () => { const cur = Consent.get(); setAn(!!(cur && cur.analytics)); setPanel(true); setShow(true); };
      window.addEventListener("elt:cookies", open); return () => window.removeEventListener("elt:cookies", open);
    }, []);
    if (!show) return null;
    const save = (analytics) => { Consent.set({ necessary: true, analytics, at: new Date().toISOString() }); setShow(false); setPanel(false); };
    return html`<div className="cookie" role="dialog" aria-modal="false" aria-labelledby="ck-title">
      <div className="cookie-body">
        <h2 id="ck-title" className="cookie-title"><${Icon} name="bi-shield-check" /> Your Privacy Choices</h2>
        <p>We use essential storage to run this site and, only with your permission, analytics to understand how it is used. You can change your choice at any time. <a href=${u("cookie-policy/")}>Cookie Policy</a></p>
        ${panel && html`<div className="cookie-opts">
          <label className="switch-row"><span><b>Essential</b><small>Needed for security and to remember this choice. Always on.</small></span><input type="checkbox" checked disabled aria-label="Essential storage, always on" /></label>
          <label className="switch-row"><span><b>Analytics</b><small>Anonymous usage statistics that help us improve the site.</small></span><input type="checkbox" checked=${an} onChange=${(e) => setAn(e.target.checked)} aria-label="Analytics" /></label>
        </div>`}
        <div className="cookie-actions">
          <button type="button" className="btn btn-brand btn-sm" onClick=${() => save(true)}>Accept All</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick=${() => save(false)}>Reject Non-Essential</button>
          ${panel ? html`<button type="button" className="btn btn-link btn-sm" onClick=${() => save(an)}>Save Choices</button>`
                 : html`<button type="button" className="btn btn-link btn-sm" onClick=${() => setPanel(true)}>Customize</button>`}
        </div>
      </div>
    </div>`;
  }

  Object.assign(window.ELT, { ThemeToggle, Header, Footer, Floating, CookieBanner });
})();
