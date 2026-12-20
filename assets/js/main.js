/* Application shell: picks the page from <body data-page>, renders it and starts the site. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, React } = E;
  const { useEffect } = React;
  const ROUTES = {
    home: () => html`<${E.HomePage} />`, about: () => html`<${E.AboutPage} />`, services: () => html`<${E.ServicesPage} />`, service: () => html`<${E.ServiceDetail} />`,
    packages: () => html`<${E.PackagesPage} />`, faq: () => html`<${E.FaqPage} />`, contact: () => html`<${E.ContactPage} />`,
    privacy: () => html`<${E.Legal} kind="privacy" />`, terms: () => html`<${E.Legal} kind="terms" />`, cookies: () => html`<${E.Legal} kind="cookies" />`, 404: () => html`<${E.NotFound} />`
  };
  function App({ page, root, slug }) {
    useEffect(() => {
      const els = Array.prototype.slice.call(document.querySelectorAll(".reveal")); let io;
      if (!("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("in"));
      else { io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }); els.forEach((e) => io.observe(e)); }
      if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 80); }
      document.documentElement.classList.add("ready");
      return () => io && io.disconnect();
    }, []);
    const body = (ROUTES[page] || ROUTES[404])();
    return html`<${E.PageCtx.Provider} value=${{ page, root, slug }}>
      <a className="skip-link" href="#main">Skip to main content</a>
      <${E.Header} /><main id="main">${body}</main><${E.Footer} /><${E.Floating} /><${E.CookieBanner} />
    <//>`;
  }
  E.App = App;
  if (E.isBrowser && document.getElementById("root")) {
    const b = document.body;
    ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} page=${b.getAttribute("data-page") || "home"} root=${b.getAttribute("data-root") || ""} slug=${b.getAttribute("data-slug") || ""} />`);
  }
})();
