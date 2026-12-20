/* Services overview page + one detail page per service. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, usePage, waLink, serviceMsg, telLink, svcBySlug, React } = E;
  const { useState, useEffect, useMemo } = React;

  function ServicesPage() {
    const [cat, setCat] = useState("All"); const [q, setQ] = useState("");
    useEffect(() => {
      const read = () => { const c = S.categories.find((x) => x.slug === location.hash.slice(1)); if (c) setCat(c.name); };
      read(); window.addEventListener("hashchange", read); return () => window.removeEventListener("hashchange", read);
    }, []);
    const list = useMemo(() => S.services.filter((s) => (cat === "All" || s.cat === cat) && (s.title + " " + s.text + " " + s.cat).toLowerCase().includes(q.trim().toLowerCase())), [cat, q]);
    const pick = (name, slug) => { setCat(name); try { history.replaceState(null, "", slug ? "#" + slug : location.pathname + location.search); } catch (e) {} };
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="Services" title="Cyber security services built around real problems" text=${S.services.length + " services across privacy, recovery, audits, devices, networks and training. Open any service to see the complete workflow, what we need from you, FAQs and how to start."} crumbs=${[{ label: "Home", path: "" }, { label: "Services" }]} />
      <${E.Section} id="all-services" sr="All services">
        <div className="svc-tools reveal">
          <label className="svc-search"><span className="visually-hidden">Search services</span><${Icon} name="bi-search" /><input type="search" placeholder="Search services, e.g. recovery, wifi, malware" value=${q} onInput=${(e) => setQ(e.target.value)} /></label>
          <div className="tabs" role="group" aria-label="Filter services by category">
            <button type="button" className=${"tab" + (cat === "All" ? " on" : "")} aria-pressed=${cat === "All"} onClick=${() => pick("All", "")}>All</button>
            ${S.categories.map((c) => html`<button type="button" key=${c.slug} className=${"tab" + (cat === c.name ? " on" : "")} aria-pressed=${cat === c.name} onClick=${() => pick(c.name, c.slug)}>${c.name}</button>`)}
          </div>
          <p className="svc-count" aria-live="polite">${list.length} ${list.length === 1 ? "service" : "services"} shown</p>
        </div>
        <${E.ServiceGrid} list=${list} />
        ${list.length === 0 && html`<p className="empty">No service matches "${q}". Clear the search or choose another category.</p>`}
      <//>
      <${E.CtaBand} title="Not sure which service you need?" text="Describe the problem and we will tell you honestly what will help, for free." />
    <//>`;
  }

  function ServiceDetail() {
    const { slug, u } = usePage();
    const s = svcBySlug(slug);
    if (!s) return html`<${E.PageHero} title="Service not found" />`;
    const related = S.services.filter((x) => x.cat === s.cat && x.slug !== s.slug).concat(S.services.filter((x) => x.cat !== s.cat)).slice(0, 3);
    const wa = waLink(serviceMsg(s));
    return html`<${React.Fragment}>
      <section className="page-hero svc-hero"><div className="container">
        <${E.Breadcrumb} items=${[{ label: "Home", path: "" }, { label: "Services", path: "services/" }, { label: s.title }]} />
        <div className="row g-4 align-items-end">
          <div className="col-lg-8">
            <a className="svc-hero-cat" href=${u("services/") + "#" + s.catSlug}><${Icon} name=${s.icon} /> ${s.cat}</a>
            <h1>${s.title}</h1>
            <p className="page-hero-text">${s.summary}</p>
            <ul className="facts">
              <li><${Icon} name="bi-clock" /> <span><b>Timeline</b>${s.time}</span></li>
              <li><${Icon} name="bi-geo-alt" /> <span><b>Delivery</b>${s.mode}</span></li>
              <li><${Icon} name="bi-lock" /> <span><b>Privacy</b>Confidential, NDA on request</span></li>
            </ul>
          </div>
          <div className="col-lg-4"><div className="hero-actions">
            <a className="btn btn-wa btn-lg" href=${wa} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> Avail This Service on WhatsApp</a>
            <a className="btn btn-ghost btn-lg" href="#start"><${Icon} name="bi-chat-text" /> Send Us a Message</a>
          </div></div>
        </div>
      </div></section>

      <section className="sec svc-body"><div className="container"><div className="row g-4 gx-lg-5">
        <div className="col-lg-8">
          <div className="block reveal">
            <h2>Overview</h2><p>${s.summary}</p>
            <h3 className="block-h3">Who This Is For</h3>
            <ul className="tick">${s.audience.map((x) => html`<li key=${x}><${Icon} name="bi-check-circle-fill" /> ${x}</li>`)}</ul>
          </div>

          <div className="block reveal" id="workflow">
            <h2>How the Work Flows, from Start to Done</h2>
            <p className="block-lead">Here is exactly what happens after you contact us. You are kept informed at every step.</p>
            <ol className="flow">
              ${s.steps.map((st, i) => html`<li key=${i}><span className="flow-n">${i + 1}</span><div><h3>${E.tc(st[0])}</h3><p>${st[1]}</p></div></li>`)}
              <li className="flow-done"><span className="flow-n"><${Icon} name="bi-check-lg" /></span><div><h3>Delivered and Closed</h3><p>You receive the result and a clear summary, and we stay available for questions.</p></div></li>
            </ol>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-md-6"><div className="block h-100 reveal"><h2 className="h2s"><${Icon} name="bi-clipboard-check" /> What We Need from You</h2>
              <ul className="tick">${s.needs.map((x) => html`<li key=${x}><${Icon} name="bi-check2-square" /> ${x}</li>`)}</ul></div></div>
            <div className="col-md-6"><div className="block h-100 reveal"><h2 className="h2s"><${Icon} name="bi-gift" /> What You Receive</h2>
              <ul className="tick">${s.gets.map((x) => html`<li key=${x}><${Icon} name="bi-check-circle-fill" /> ${x}</li>`)}</ul></div></div>
          </div>

          <div className="block reveal">
            <h2>Timeline, Pricing and Honest Limits</h2>
            <div className="row g-3">
              <div className="col-md-4"><div className="mini"><${Icon} name="bi-clock-history" /><b>Typical Timeline</b><span>${s.time}</span></div></div>
              <div className="col-md-4"><div className="mini"><${Icon} name="bi-receipt" /><b>Pricing</b><span>Free assessment, then a fixed written quote. Nothing starts before you approve it.</span></div></div>
              <div className="col-md-4"><div className="mini"><${Icon} name="bi-shield-check" /><b>Confidentiality</b><span>Your data is used only for your case. NDA available.</span></div></div>
            </div>
            <div className="limits"><${Icon} name="bi-info-circle" /><p><b>Good to know:</b> ${s.limits}</p></div>
          </div>

          <div className="block reveal" id="faq">
            <h2>Questions About ${s.title}</h2>
            <${E.FaqList} items=${s.faqs} prefix=${"s-"} />
          </div>
        </div>

        <aside className="col-lg-4"><div className="start-card reveal">
          <h2>Start This Service</h2>
          <p>Talk to us directly. We reply fast and the first discussion is free.</p>
          <a className="btn btn-wa w-100" href=${wa} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> WhatsApp Us Now</a>
          <a className="btn btn-brand w-100" href="#start"><${Icon} name="bi-chat-text" /> Send a Message</a>
          <a className="btn btn-ghost w-100" href=${telLink()}><${Icon} name="bi-telephone" /> Call ${S.contact.phone}</a>
          <ul className="start-list">
            <li><${Icon} name="bi-check-circle-fill" /> Free first assessment</li>
            <li><${Icon} name="bi-check-circle-fill" /> Fixed quote before any work</li>
            <li><${Icon} name="bi-check-circle-fill" /> Confidential and legal only</li>
            <li><${Icon} name="bi-check-circle-fill" /> Urgent cases answered 24/7</li>
          </ul>
          <p className="start-mail"><${Icon} name="bi-envelope" /> <a href=${"mailto:" + S.contact.email + "?subject=" + encodeURIComponent("Service request: " + s.title)}>${S.contact.email}</a></p>
        </div></aside>
      </div></div></section>

      <${E.Section} id="related" tone="raise" kicker="Related services" title="You may also need">
        <${E.ServiceGrid} list=${related} />
      <//>
      <${E.ContactSection} id="start" kicker="Get started" title=${"Start: " + s.title} lead="Send us a message and we will reply within one working day with the next steps and a fixed quote. For urgent cases use WhatsApp." preset=${s.title} />
    <//>`;
  }
  E.ServicesPage = ServicesPage; E.ServiceDetail = ServiceDetail;
})();
