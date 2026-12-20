/* Packages, FAQ and Contact pages. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, React } = E;

  function PackagesPage() {
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="Packages" title="Clear packages, fixed quotes, no surprises" text="Every engagement starts with a free discussion. You approve a written quote before any paid work begins." crumbs=${[{ label: "Home", path: "" }, { label: "Packages" }]} />
      <${E.Section} id="plans" sr="Security packages"><${E.PackageCards} /><//>
      <${E.Section} id="included" tone="raise" kicker="Included" title="What every engagement includes" lead="Whichever package or single service you choose, you always get these.">
        <div className="row g-4">${S.about.included.map((w) => html`<div className="col-md-6 col-lg-4" key=${w.title}><div className="why reveal"><div className="why-ico"><${Icon} name=${w.icon} /></div><h3>${w.title}</h3><p>${w.text}</p></div></div>`)}</div>
      <//>
      <${E.Section} id="pricing-faq" kicker="Pricing FAQ" title="Questions about price and process">
        <div className="container-narrow"><${E.FaqList} items=${S.faqs[1].items.map((i) => [i.q, i.a])} prefix="p-" /></div>
      <//>
      <${E.CtaBand} title="Get a fixed quote for your case" text="Tell us what you need. The first discussion and the quote are free." />
    <//>`;
  }
  function FaqPage() {
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="FAQ" title="Frequently asked questions" text="Straight answers to the questions clients ask us most. Cannot find yours? Message us." crumbs=${[{ label: "Home", path: "" }, { label: "FAQ" }]} />
      <${E.Section} id="faqs" sr="FAQ categories"><div className="container-narrow"><${E.FaqGroups} groups=${S.faqs} /></div><//>
      <${E.CtaBand} title="Still have a question?" text="Ask us directly. We usually reply within one working day, and urgent cases right away." />
    <//>`;
  }
  function ContactPage() {
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="Contact" title="Get help now" text="Describe your problem and we will reply within one working day. Urgent cases are handled first." crumbs=${[{ label: "Home", path: "" }, { label: "Contact" }]} />
      <${E.ContactSection} id="contact-form" title=${null} lead=${null} sr="Contact details and form" />
    <//>`;
  }
  E.PackagesPage = PackagesPage; E.FaqPage = FaqPage; E.ContactPage = ContactPage;
})();
