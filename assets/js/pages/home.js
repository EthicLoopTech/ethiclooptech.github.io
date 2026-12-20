/* Home page. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, usePage, waLink, React } = E;
  const FEATURED = ["hacked-account-recovery", "data-recovery", "dmca-takedown-leak-removal", "ransomware-malware-cleanup", "wifi-network-hardening", "phishing-awareness-training"];

  function LoopArt() {
    return html`<svg className="hero-loop" viewBox="0 0 600 300" aria-hidden="true" focusable="false">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9be3b3" /><stop offset="1" stopColor="#2f9e5a" /></linearGradient></defs>
      <path d="M300 150 C360 40 560 40 560 150 C560 260 360 260 300 150 C240 40 40 40 40 150 C40 260 240 260 300 150 Z" fill="none" stroke="url(#lg)" strokeWidth="26" strokeLinejoin="round" />
    </svg>`;
  }

  function Hero() {
    const { u } = usePage();
    return html`<section className="hero" id="top" aria-labelledby="hero-title">
      <${LoopArt} />
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-7">
            <span className="eyebrow"><span className="pulse"></span>${S.hero.eyebrow} · Lahore, Pakistan · Remote worldwide</span>
            <h1 id="hero-title">${E.tc(S.hero.title)}</h1>
            <p className="hero-text">${S.hero.text}</p>
            <div className="hero-cta">
              <a href=${u("contact/")} className="btn btn-brand btn-lg">Get a Free Consultation</a>
              <a href=${waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg"><${Icon} name="bi-whatsapp" /> WhatsApp Us</a>
            </div>
            <ul className="hero-trust">
              <li><${Icon} name="bi-patch-check" /> Legal and Ethical</li>
              <li><${Icon} name="bi-lock" /> Confidential</li>
              <li><${Icon} name="bi-lightning-charge" /> Same-Day Urgent Response</li>
            </ul>
          </div>
          <div className="col-lg-5"><${E.Dashboard} /></div>
        </div>
      </div>
    </section>`;
  }

  function HomePage() {
    const { u } = usePage();
    const featured = FEATURED.map(E.svcBySlug).filter(Boolean);
    return html`<${React.Fragment}>
      <${Hero} />
      <${E.Stats} />
      <${E.Section} id="categories" kicker="What we do" title="Security help for every kind of problem" lead="Pick the area you need. Every service has its own page with the full workflow, requirements, FAQs and a direct way to contact us.">
        <${E.CategoryTiles} />
      <//>
      <${E.Section} id="popular" tone="raise" kicker="Popular services" title="Most requested by our clients" lead="Open any service to see exactly how the work flows from first message to delivery.">
        <${E.ServiceGrid} list=${featured} />
        <div className="center-btn reveal"><a className="btn btn-brand btn-lg" href=${u("services/")}>View All ${S.services.length} Services <${Icon} name="bi-arrow-right" /></a></div>
      <//>
      <${E.Section} id="why" kicker="Why ethiclooptech" title="Security help you can actually rely on" lead="We combine field experience with a strict ethical approach, so you always know what we are doing and why.">
        <${E.WhyGrid} />
        <${E.LogoMarquee} label="Methods and Frameworks We Work With" items=${S.frameworks} />
      <//>
      <${E.Section} id="process" tone="green" kicker="How it works" title="From first message to closed case" lead="A simple five-step process with clear updates at every stage.">
        <${E.ProcessSteps} />
      <//>
      <${E.Section} id="packages" tone="raise" kicker="Packages" title="Choose how you want to be protected" lead="Every engagement starts with a free discussion and a fixed quote. Packages are a starting point and can be tailored.">
        <${E.PackageCards} />
      <//>
      <${E.Section} id="cases" kicker="Case studies" title="Recent results" lead="Examples of the work we do. Client details are anonymized.">
        <${E.Cases} />
        <${E.LogoMarquee} label="Tools We Use" items=${S.tools} reverse=${true} />
      <//>
      <${E.Section} id="team" tone="raise" kicker="Our team" title="The specialists behind your case" lead="Swipe, drag or use the arrows to meet the team.">
        <${E.TeamSlider} />
      <//>
      <section className="sec sec-green" id="testimonials" aria-labelledby="t-title">
        <div className="container"><${E.SecHead} id="t-title" kicker="Testimonials" title="What our clients say" /></div>
        <${E.Testimonials} />
      </section>
      <${E.Section} id="faq" kicker="FAQ" title="Questions we hear most" lead="Quick answers about how we work. More questions are on the FAQ page.">
        <div className="container-narrow"><${E.FaqList} items=${S.faqs[0].items.concat(S.faqs[1].items.slice(0, 2)).map((i) => [i.q, i.a])} prefix="h" /></div>
        <div className="center-btn reveal"><a className="btn btn-ghost btn-lg" href=${u("faq/")}>See All FAQs <${Icon} name="bi-arrow-right" /></a></div>
      <//>
      <${E.CtaBand} />
      <${E.ContactSection} tone="raise" />
    <//>`;
  }
  E.HomePage = HomePage;
})();
