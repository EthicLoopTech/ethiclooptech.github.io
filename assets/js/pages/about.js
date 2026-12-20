/* About page. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, usePage, React } = E;
  function AboutPage() {
    const { a } = usePage();
    const ab = S.about, founder = S.team[0];
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="About us" title="Ethical security, built from real field experience" text="We help people and small businesses recover, protect and stay in control of their digital lives." crumbs=${[{ label: "Home", path: "" }, { label: "About" }]} />
      <section className="sec" id="story" aria-labelledby="story-title"><div className="container">
        <div className="row g-4 gx-lg-5 align-items-stretch">
          <div className="col-lg-7 reveal">
            <span className="kicker">Our Story</span>
            <h2 className="story-h" id="story-title">Why ethiclooptech Exists</h2>
            <div className="story">${ab.story.map((p, i) => html`<p key=${i}>${p}</p>`)}</div>
          </div>
          <div className="col-lg-5"><figure className="founder reveal">
            <div className="founder-pic"><img src=${a("img/team/" + founder.photo)} width="480" height="480" loading="lazy" decoding="async" alt=${founder.name + ", " + founder.role + " of ethiclooptech"} /></div>
            <blockquote>${ab.quote}</blockquote>
            <figcaption><b>${founder.name}</b><span>${E.tc(founder.role)}</span></figcaption>
          </figure></div>
        </div>
      </div></section>
      <${E.Section} id="mission" tone="raise" kicker="Mission and values" title="What drives our work">
        <div className="row g-4 mb-4">
          <div className="col-md-6"><div className="mv reveal"><h3><${Icon} name="bi-bullseye" /> Mission</h3><p>${ab.mission}</p></div></div>
          <div className="col-md-6"><div className="mv reveal"><h3><${Icon} name="bi-eye" /> Vision</h3><p>${ab.vision}</p></div></div>
        </div>
        <div className="row g-4">${ab.values.map((v) => html`<div className="col-sm-6 col-lg-3" key=${v.title}><div className="why reveal"><div className="why-ico"><${Icon} name=${v.icon} /></div><h3>${E.tc(v.title)}</h3><p>${v.text}</p></div></div>`)}</div>
      <//>
      <${E.Section} id="process" tone="green" kicker="How we work" title="Assess, fix, verify, protect" lead="The same simple loop on every case.">
        <${E.ProcessSteps} />
      <//>
      <${E.Section} id="team" kicker="Our team" title="Meet the specialists" lead="A small, focused team with hands-on experience in networks, forensics, web security and training.">
        <${E.TeamSlider} />
      <//>
      <${E.Section} id="approach" tone="raise" kicker="Our approach" title="Frameworks and tools we trust">
        <${E.LogoMarquee} label="Frameworks" items=${S.frameworks} />
        <${E.LogoMarquee} label="Tools" items=${S.tools} reverse=${true} />
      <//>
      <${E.CtaBand} title="Let us protect what matters to you" text="Start with a free, no-obligation conversation about your situation." />
    <//>`;
  }
  E.AboutPage = AboutPage;
})();
