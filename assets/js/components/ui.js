/* Reusable UI blocks used by several pages. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, Brand, usePage, waLink, serviceMsg, packageMsg, telLink, useInView, useCount, reducedMotion, tc, React } = E;
  const { useState, useEffect, useRef, useMemo } = React;

  /* ---------- hero security dashboard (illustration) ---------- */
  function Dashboard() {
    const [on, setOn] = useState(false);
    useEffect(() => { const t = setTimeout(() => setOn(true), 500); return () => clearTimeout(t); }, []);
    const R = 46, C = 2 * Math.PI * R, score = 94;
    const rows = [["bi-person-lock", "Accounts hardened", "MFA on"], ["bi-router", "Network exposure", "2 ports closed"], ["bi-cloud-arrow-up", "Backups verified", "3-2-1 OK"], ["bi-envelope-check", "Email protection", "DMARC set"]];
    const bars = [38, 62, 44, 80, 56, 90, 70];
    return html`<div className="dash" role="img" aria-label="Sample security report showing a protection score of 94 out of 100 with accounts, network, backups and email checks passed">
      <div className="dash-top"><span className="dash-dots"><i></i><i></i><i></i></span><span className="dash-title">Security report <em>sample</em></span></div>
      <div className="dash-main">
        <div className="ring">
          <svg viewBox="0 0 110 110" width="118" height="118" aria-hidden="true">
            <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9be3b3" /><stop offset="1" stopColor="#3fa863" /></linearGradient></defs>
            <circle cx="55" cy="55" r=${R} className="ring-bg" />
            <circle cx="55" cy="55" r=${R} className="ring-fg" strokeDasharray=${C} strokeDashoffset=${on ? C * (1 - score / 100) : C} transform="rotate(-90 55 55)" />
          </svg>
          <div className="ring-num"><b>${score}</b><small>Protected</small></div>
        </div>
        <ul className="checks">${rows.map((r) => html`<li key=${r[1]}><${Icon} name=${r[0]} /><span>${r[1]}</span><em><${Icon} name="bi-check-circle-fill" /> ${r[2]}</em></li>`)}</ul>
      </div>
      <div className="dash-chart">
        <div className="dash-chart-h"><span>Threats blocked, last 7 days</span><b>+312</b></div>
        <div className="bars" aria-hidden="true">${bars.map((b, i) => html`<i key=${i} style=${{ height: on ? b + "%" : "6%", transitionDelay: i * 70 + "ms" }}></i>`)}</div>
      </div>
      <div className="dash-foot"><span className="pulse"></span> Incident response on standby</div>
    </div>`;
  }

  /* ---------- stats ---------- */
  function Stat({ s, go }) { const n = useCount(s.value, go); return html`<div className="col-6 col-lg-3"><div className="stat"><b>${n}${s.suffix}</b><span>${s.label}</span></div></div>`; }
  function Stats() {
    const ref = useRef(null); const go = useInView(ref);
    return html`<section className="stats" aria-label="Key numbers" ref=${ref}><div className="container"><div className="stats-card"><div className="row g-0">
      ${S.stats.map((s) => html`<${Stat} key=${s.label} s=${s} go=${go} />`)}
    </div></div></div></section>`;
  }

  /* ---------- services ---------- */
  function ServiceCard({ s }) {
    const { u } = usePage();
    return html`<article className="svc">
      <div className="svc-top"><div className="svc-ico"><${Icon} name=${s.icon} /></div><span className="svc-cat">${s.cat}</span></div>
      <h3><a className="svc-link" href=${u("services/" + s.slug + "/")}>${s.title}</a></h3>
      <p>${s.text}</p>
      <ul className="svc-points">${s.points.map((p) => html`<li key=${p}><${Icon} name="bi-check2" /> ${p}</li>`)}</ul>
      <div className="svc-actions">
        <a className="svc-view" href=${u("services/" + s.slug + "/")}>View Workflow and Details <${Icon} name="bi-arrow-right" /></a>
        <a className="svc-wa" href=${waLink(serviceMsg(s))} target="_blank" rel="noopener noreferrer" aria-label=${"Ask about " + s.title + " on WhatsApp (opens in a new tab)"}><${Icon} name="bi-whatsapp" /></a>
      </div>
    </article>`;
  }
  function ServiceGrid({ list }) {
    return html`<div className="row g-4">${list.map((s) => html`<div className="col-md-6 col-lg-4" key=${s.slug}><${ServiceCard} s=${s} /></div>`)}</div>`;
  }
  function CategoryTiles() {
    const { u } = usePage();
    return html`<div className="row g-4">${S.categories.map((c) => {
      const n = S.services.filter((s) => s.cat === c.name).length;
      return html`<div className="col-md-6 col-lg-4" key=${c.slug}><a className="cat reveal" href=${u("services/") + "#" + c.slug}>
        <span className="cat-ico"><${Icon} name=${c.icon} /></span>
        <span className="cat-body"><b>${tc(c.name)}</b><small>${c.text}</small></span>
        <span className="cat-n">${n} ${n === 1 ? "service" : "services"} <${Icon} name="bi-arrow-right" /></span>
      </a></div>`;
    })}</div>`;
  }

  /* ---------- packages ---------- */
  function PackageCards() {
    const { u } = usePage();
    return html`<div className="row g-4 justify-content-center">
      ${S.packages.map((p) => html`<div className="col-md-6 col-lg-4" key=${p.name}>
        <article className=${"pkg reveal" + (p.featured ? " featured" : "")}>
          ${p.featured && html`<span className="pkg-flag">Most Requested</span>`}
          <div className="pkg-ico"><${Icon} name=${p.icon} /></div>
          <h3>${tc(p.name)}</h3><p className="pkg-tag">${p.tag}</p>
          <ul>${p.points.map((x) => html`<li key=${x}><${Icon} name="bi-check-circle-fill" /> ${x}</li>`)}</ul>
          <a className=${"btn w-100 " + (p.featured ? "btn-dark-solid" : "btn-ghost")} href=${waLink(packageMsg(p))} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> ${tc(p.cta)} on WhatsApp</a>
          <a className="pkg-alt" href=${u("contact/")}>Or send us a message</a>
        </article>
      </div>`)}
    </div>`;
  }

  function WhyGrid() {
    return html`<div className="row g-4">${S.why.map((w) => html`<div className="col-md-6 col-lg-4" key=${w.title}><div className="why reveal"><div className="why-ico"><${Icon} name=${w.icon} /></div><h3>${tc(w.title)}</h3><p>${w.text}</p></div></div>`)}</div>`;
  }
  function ProcessSteps() {
    return html`<ol className="steps">${S.process.map((p, i) => html`<li className="step reveal" key=${p.title}><span className="step-n">${i + 1}</span><div className="step-ico"><${Icon} name=${p.icon} /></div><h3>${tc(p.title)}</h3><p>${p.text}</p></li>`)}</ol>`;
  }
  function Cases() {
    return html`<div className="row g-4">${S.cases.map((c) => html`<div className="col-lg-4" key=${c.title}><article className="case reveal">
      <div className="case-top"><${Icon} name=${c.icon} /><span>${c.tag}</span></div><h3>${tc(c.title)}</h3><p>${c.text}</p>
      <div className="case-res"><${Icon} name="bi-graph-up-arrow" /> ${c.result}</div></article></div>`)}</div>`;
  }
  /* moving logo strip for tools and frameworks (real logos where available, icon tiles otherwise) */
  function LogoMarquee({ label, items, reverse }) {
    const copies = Math.max(2, Math.ceil(2600 / (items.length * 185)));
    const tile = (t) => html`<li className="logo-tile" key=${t.name}><span className="logo-ic">${t.slug ? html`<${Brand} slug=${t.slug} />` : html`<${Icon} name=${t.icon} />`}</span><span>${t.name}</span></li>`;
    return html`<div className="logos reveal">
      <p className="logos-label">${label}</p>
      <div className=${"logo-marquee" + (reverse ? " rev" : "")} style=${{ "--n": copies }} tabIndex="0" aria-label=${label + ", scrolling automatically. Hover or focus to pause."}>
        <div className="logo-track">
          ${Array.from({ length: copies }).map((_, k) => html`<ul className="logo-set" key=${k} aria-hidden=${k > 0 ? "true" : undefined}>${items.map(tile)}</ul>`)}
        </div>
      </div>
    </div>`;
  }

  /* ---------- team slider: snappy, swipe / drag / arrows / auto-advance ---------- */
  function TeamSlider() {
    const { a } = usePage();
    const ref = useRef(null); const drag = useRef(null);
    const [cur, setCur] = useState(0), [pages, setPages] = useState(S.team.length), [paused, setPaused] = useState(false);
    const step = () => { const t = ref.current; if (!t) return 0; const c = t.querySelector(".member-wrap"); return c ? c.getBoundingClientRect().width : 0; };
    const measure = () => { const t = ref.current; if (!t) return; const s = step() || 1; setPages(Math.max(1, Math.round((t.scrollWidth - t.clientWidth) / s) + 1)); setCur(Math.round(t.scrollLeft / s)); };
    const goTo = (i) => { const t = ref.current; if (!t) return; t.scrollTo({ left: i * step(), behavior: "smooth" }); };
    const go = (dir) => { const t = ref.current; if (!t) return; const s = step(); const max = t.scrollWidth - t.clientWidth; let n = t.scrollLeft + dir * s; if (n > max + 6) n = 0; if (n < -6) n = max; t.scrollTo({ left: n, behavior: "smooth" }); };
    useEffect(() => {
      measure();
      const t = ref.current; let raf = 0;
      const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
      t.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", measure);
      return () => { t.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); cancelAnimationFrame(raf); };
    }, []);
    useEffect(() => {
      if (paused || reducedMotion()) return;
      const id = setInterval(() => go(1), 3600);
      return () => clearInterval(id);
    }, [paused]);
    const down = (e) => { if (e.pointerType !== "mouse") return; const t = ref.current; drag.current = { x: e.clientX, left: t.scrollLeft, moved: false }; };
    const move = (e) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 4 && !d.moved) { d.moved = true; ref.current.classList.add("dragging"); } if (d.moved) ref.current.scrollLeft = d.left - dx; };
    const up = () => { const d = drag.current; drag.current = null; if (d && d.moved) { const t = ref.current; const s = step() || 1; const i = Math.round(t.scrollLeft / s); t.classList.remove("dragging"); t.scrollTo({ left: i * s, behavior: "smooth" }); } };
    const lk = { linkedin: ["linkedin", "LinkedIn"], github: ["github", "GitHub"], x: ["x", "X"], instagram: ["instagram", "Instagram"] };
    return html`<div className="team" role="region" aria-roledescription="carousel" aria-label="Team members"
        onMouseEnter=${() => setPaused(true)} onMouseLeave=${() => setPaused(false)} onFocus=${() => setPaused(true)} onBlur=${() => setPaused(false)}>
      <div className="team-track" ref=${ref} tabIndex="0" onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerLeave=${up} onPointerCancel=${up}>
        ${S.team.map((m, i) => html`<div className="member-wrap" key=${m.name + i} role="group" aria-roledescription="slide" aria-label=${(i + 1) + " of " + S.team.length}>
          <article className="member">
            <div className="member-pic"><img src=${a("img/team/" + m.photo)} width="480" height="480" loading="lazy" decoding="async" draggable="false" alt=${m.name + ", " + m.role + " at ethiclooptech"} /></div>
            <h3>${m.name}</h3><p className="member-role">${tc(m.role)}</p><p className="member-bio">${m.bio}</p>
            <ul className="member-links" aria-label=${"Links for " + m.name}>
              ${Object.keys(m.links || {}).map((k) => {
                if (k === "email") return html`<li key=${k}><a href=${"mailto:" + m.links.email} aria-label=${"Email " + m.name}><${Icon} name="bi-envelope" /></a></li>`;
                const l = lk[k]; if (!l) return null;
                return html`<li key=${k}><a href=${m.links[k]} target="_blank" rel="noopener noreferrer" aria-label=${m.name + " on " + l[1] + " (opens in a new tab)"}><${Brand} slug=${l[0]} /></a></li>`;
              })}
            </ul>
          </article></div>`)}
      </div>
      <div className="team-nav">
        <button type="button" className="team-btn" aria-label="Previous team member" onClick=${() => go(-1)}><${Icon} name="bi-arrow-left" /></button>
        <div className="team-dots" role="group" aria-label="Choose slide">${Array.from({ length: pages }).map((_, i) => html`<button type="button" key=${i} className=${"dot" + (i === cur ? " on" : "")} aria-label=${"Go to slide " + (i + 1)} aria-current=${i === cur ? "true" : undefined} onClick=${() => goTo(i)}></button>`)}</div>
        <button type="button" className="team-btn" aria-label="Next team member" onClick=${() => go(1)}><${Icon} name="bi-arrow-right" /></button>
      </div>
    </div>`;
  }

  /* ---------- testimonials: continuous marquee ---------- */
  function Testimonials() {
    const card = (t, i, dup) => html`<figure className="tcard" key=${(dup ? "d" : "o") + i} aria-hidden=${dup ? "true" : undefined}>
      <div className="stars" role="img" aria-label="Rated 5 out of 5">${[0, 1, 2, 3, 4].map((n) => html`<${Icon} key=${n} name="bi-star-fill" />`)}</div>
      <blockquote><p>${t.text}</p></blockquote>
      <figcaption><span className="avatar" aria-hidden="true">${t.name.charAt(0)}</span><span><b>${t.name}</b><small>${t.role}</small></span></figcaption></figure>`;
    return html`<div className="marquee" tabIndex="0" aria-label="Client testimonials, scrolling automatically. Hover or focus to pause.">
      <div className="marquee-track">${S.testimonials.map((t, i) => card(t, i, false))}${S.testimonials.map((t, i) => card(t, i, true))}</div></div>`;
  }

  /* ---------- FAQ accordion (groups with tabs, or a single flat list) ---------- */
  function FaqItem({ id, q, a, open, toggle }) {
    return html`<div className=${"faq-item" + (open ? " open" : "")}>
      <h3><button type="button" id=${"fq-" + id} aria-expanded=${open} aria-controls=${"fa-" + id} onClick=${toggle}><span>${q}</span><${Icon} name="bi-plus-lg" /></button></h3>
      <div className="faq-a" id=${"fa-" + id} role="region" aria-labelledby=${"fq-" + id}><div><p>${a}</p></div></div></div>`;
  }
  function FaqList({ items, prefix }) {
    const [open, setOpen] = useState(prefix + "0");
    return html`<div className="faq">${items.map((it, i) => { const id = prefix + i; return html`<${FaqItem} key=${id} id=${id} q=${it[0]} a=${it[1]} open=${open === id} toggle=${() => setOpen(open === id ? "" : id)} />`; })}</div>`;
  }
  function FaqGroups({ groups }) {
    const [cat, setCat] = useState(-1);                 // -1 = All
    const [open, setOpen] = useState("0-0");
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    return html`<div>
      <div className="tabs center reveal" role="group" aria-label="FAQ categories">
        <button type="button" className=${"tab" + (cat === -1 ? " on" : "")} aria-pressed=${cat === -1} onClick=${() => { setCat(-1); setOpen("0-0"); }}>All (${total})</button>
        ${groups.map((g, i) => html`<button type="button" key=${g.cat} className=${"tab" + (cat === i ? " on" : "")} aria-pressed=${cat === i} onClick=${() => { setCat(i); setOpen(i + "-0"); }}>${tc(g.cat)}</button>`)}
      </div>
      ${groups.map((g, gi) => html`<div className="faq" key=${g.cat} hidden=${cat !== -1 && gi !== cat}>
        ${cat === -1 && html`<p className="faq-group">${tc(g.cat)}</p>`}
        ${g.items.map((it, ii) => { const id = gi + "-" + ii; return html`<${FaqItem} key=${id} id=${id} q=${it.q} a=${it.a} open=${open === id} toggle=${() => setOpen(open === id ? "" : id)} />`; })}
      </div>`)}
    </div>`;
  }

  /* ---------- contact form (validation + spam protection) ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function validate(v) {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
    if (v.phone.trim() && !/^[+\d][\d\s()-]{6,18}$/.test(v.phone.trim())) e.phone = "Phone numbers can contain digits, spaces, + ( ) and -.";
    if (!v.service) e.service = "Please choose a service.";
    if (v.message.trim().length < 20) e.message = "Please describe your problem in at least 20 characters.";
    if (!v.agree) e.agree = "Please accept the privacy policy to continue.";
    return e;
  }
  function ContactForm({ preset }) {
    const { u } = usePage();
    const empty = { name: "", email: "", phone: "", service: preset || "", urgency: "Normal", message: "", agree: false, website: "" };
    const [v, setV] = useState(empty); const [err, setErr] = useState({}); const [status, setStatus] = useState("idle"); const [msg, setMsg] = useState("");
    const t0 = useRef(0); const token = useRef(""); const tsBox = useRef(null);
    useEffect(() => {
      t0.current = Date.now();
      const on = (e) => setV((x) => ({ ...x, service: e.detail }));
      window.addEventListener("elt:service", on);
      const key = S.config.turnstileSiteKey;
      if (key && tsBox.current) {
        const draw = () => window.turnstile && window.turnstile.render(tsBox.current, { sitekey: key, theme: "dark", callback: (t) => { token.current = t; } });
        if (window.turnstile) draw(); else { const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true; s.onload = draw; document.head.appendChild(s); }
      }
      return () => window.removeEventListener("elt:service", on);
    }, []);
    const set = (k) => (e) => { const val = e.target.type === "checkbox" ? e.target.checked : e.target.value; setV((x) => ({ ...x, [k]: val })); if (err[k]) setErr((x) => ({ ...x, [k]: undefined })); };
    const text = () => "Hello ethiclooptech, I am " + v.name.trim() + ".\nService: " + v.service + "\nUrgency: " + v.urgency + "\n" + v.message.trim() + "\nContact: " + v.email.trim() + (v.phone.trim() ? " / " + v.phone.trim() : "");
    async function submit(ev) {
      ev.preventDefault(); setMsg("");
      const e = validate(v); setErr(e);
      const first = Object.keys(e)[0];
      if (first) { const el = document.getElementById("f-" + first); if (el) el.focus(); return; }
      if (v.website) { setStatus("done"); return; }                                  // honeypot: bots fill hidden fields
      if (Date.now() - t0.current < 3000) { setMsg("Please review your message for a moment, then send again."); return; }   // too fast = bot
      let last = 0; try { last = Number(localStorage.getItem("elt_last")) || 0; } catch (x) {}
      if (Date.now() - last < 60000) { setMsg("You just sent a request. Please wait a minute before sending another."); return; }
      if (S.config.turnstileSiteKey && !token.current) { setMsg("Please complete the security check."); return; }
      setStatus("sending");
      if (S.config.formEndpoint) {
        try {
          const res = await fetch(S.config.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: v.name.trim().slice(0, 120), email: v.email.trim().slice(0, 160), phone: v.phone.trim().slice(0, 30), service: v.service, urgency: v.urgency, message: v.message.trim().slice(0, 4000), _subject: "ethiclooptech enquiry: " + v.service, "cf-turnstile-response": token.current }) });
          if (!res.ok) throw new Error("bad");
          try { localStorage.setItem("elt_last", String(Date.now())); } catch (x) {}
          setStatus("done"); setV(empty);
        } catch (x) { setStatus("idle"); setMsg("We could not send your request. Please try again or message us on WhatsApp."); }
      } else {
        try { localStorage.setItem("elt_last", String(Date.now())); } catch (x) {}
        window.open(waLink(text()), "_blank", "noopener"); setStatus("done");
      }
    }
    const fld = (id, label, input, hint) => html`<div className="mb-3"><label htmlFor=${"f-" + id} className="form-label">${label}</label>${input}${err[id] && html`<div className="field-err" id=${"e-" + id} role="alert">${err[id]}</div>`}${hint && !err[id] && html`<div className="field-hint">${hint}</div>`}</div>`;
    const ia = (id) => ({ id: "f-" + id, "aria-invalid": err[id] ? "true" : "false", "aria-describedby": err[id] ? "e-" + id : undefined });
    if (status === "done") return html`<div className="form-card done" role="status"><${Icon} name="bi-check-circle-fill" /><h3>Request Received</h3><p>Thank you. We will reply within one working day. For urgent cases message us on WhatsApp right away.</p><a className="btn btn-wa" href=${waLink()} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> Open WhatsApp</a><button type="button" className="btn btn-link" onClick=${() => setStatus("idle")}>Send Another Request</button></div>`;
    return html`<form className="form-card" onSubmit=${submit} noValidate aria-label="Contact form">
      <div className="row"><div className="col-md-6">${fld("name", "Full name", html`<input ...${ia("name")} className="form-control" type="text" autoComplete="name" maxLength="120" value=${v.name} onInput=${set("name")} />`)}</div>
      <div className="col-md-6">${fld("email", "Email", html`<input ...${ia("email")} className="form-control" type="email" autoComplete="email" maxLength="160" value=${v.email} onInput=${set("email")} />`)}</div></div>
      <div className="row"><div className="col-md-6">${fld("phone", "Phone / WhatsApp (optional)", html`<input ...${ia("phone")} className="form-control" type="tel" autoComplete="tel" maxLength="30" value=${v.phone} onInput=${set("phone")} />`)}</div>
      <div className="col-md-6">${fld("urgency", "Urgency", html`<select id="f-urgency" className="form-select" value=${v.urgency} onChange=${set("urgency")}><option>Normal</option><option>Urgent (hacked account, active leak, ransomware)</option></select>`)}</div></div>
      ${fld("service", "Service needed", html`<select ...${ia("service")} className="form-select" value=${v.service} onChange=${set("service")}><option value="">Select a service</option>${S.packages.map((p) => html`<option key=${p.name} value=${p.name}>${p.name} (package)</option>`)}${S.services.map((s) => html`<option key=${s.slug} value=${s.title}>${s.title}</option>`)}<option value="Other / not sure">Other / not sure</option></select>`)}
      ${fld("message", "What happened?", html`<textarea ...${ia("message")} className="form-control" rows="5" maxLength="4000" value=${v.message} onInput=${set("message")}></textarea>`, "Describe the problem. Never include passwords or card numbers here.")}
      <div className="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex="-1" autoComplete="off" value=${v.website} onInput=${set("website")} /></label></div>
      <div className="form-check mb-3">
        <input ...${ia("agree")} className="form-check-input" type="checkbox" checked=${v.agree} onChange=${set("agree")} />
        <label className="form-check-label" htmlFor="f-agree">I have read the <a href=${u("privacy-policy/")} target="_blank" rel="noopener">privacy policy</a> and agree that ethiclooptech may contact me about this request.</label>
        ${err.agree && html`<div className="field-err" id="e-agree" role="alert">${err.agree}</div>`}
      </div>
      ${S.config.turnstileSiteKey && html`<div ref=${tsBox} className="mb-3"></div>`}
      ${msg && html`<div className="form-msg" role="alert">${msg}</div>`}
      <button type="submit" className="btn btn-brand btn-lg w-100" disabled=${status === "sending" || !v.agree}>${status === "sending" ? "Sending..." : "Send Request"}</button>
      ${!v.agree && html`<div className="field-hint mt-2 text-center">Tick the privacy checkbox above to enable sending.</div>`}
      <p className="field-hint mt-3 mb-0">${S.config.formEndpoint ? "Your request is sent securely. We reply within one working day." : "Your request opens in WhatsApp so we can reply quickly."} Protected against spam.</p>
    </form>`;
  }

  function ContactSection({ sr, id = "contact", title = "Get help now", lead = "Describe your problem and we will reply within one working day. Urgent cases are handled first.", preset, tone, kicker = "Contact" }) {
    return html`<${E.Section} id=${id} tone=${tone} kicker=${kicker} title=${title} lead=${lead} sr=${sr}>
      <div className="row g-4 gx-lg-5">
        <div className="col-lg-5">
          <div className="callout reveal">
            <h3>Fastest Way: WhatsApp</h3><p>Message us directly. Emergency cases such as hacked accounts and active leaks are answered 24/7.</p>
            <a className="btn btn-wa" href=${waLink(S.services.find((x) => x.title === preset) ? serviceMsg(S.services.find((x) => x.title === preset)) : undefined)} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> Open WhatsApp Chat</a>
          </div>
          <ul className="info reveal">
            <li><span><${Icon} name="bi-geo-alt" /></span><div><b>Location</b>${S.contact.address}</div></li>
            <li><span><${Icon} name="bi-envelope" /></span><div><b>Email</b><a href=${"mailto:" + S.contact.email}>${S.contact.email}</a></div></li>
            <li><span><${Icon} name="bi-telephone" /></span><div><b>Phone</b><a href=${telLink()}>${S.contact.phone}</a></div></li>
            <li><span><${Icon} name="bi-clock" /></span><div><b>Hours</b>${S.contact.hours}</div></li>
          </ul>
          <ul className="social reveal" aria-label="Follow ethiclooptech">${S.social.map((s) => html`<li key=${s.name}><a href=${s.url} target="_blank" rel="me noopener noreferrer" aria-label=${s.name + " (opens in a new tab)"}><${Brand} slug=${s.slug} /></a></li>`)}</ul>
        </div>
        <div className="col-lg-7"><div className="reveal"><${ContactForm} preset=${preset} /></div></div>
      </div>
    <//>`;
  }

  function CtaBand({ title = "Hacked, leaked or locked out? Do not wait.", text = "The first hours matter most. Tell us what happened and we will start the same day." }) {
    const { u } = usePage();
    return html`<section className="cta-band" aria-label="Call to action"><div className="container"><div className="cta-inner reveal">
      <div><h2>${tc(title)}</h2><p>${text}</p></div>
      <div className="cta-btns"><a className="btn btn-brand btn-lg" href=${u("contact/")}>Request Help</a><a className="btn btn-ghost btn-lg" href=${waLink()} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> WhatsApp</a></div>
    </div></div></section>`;
  }

  Object.assign(E, { Dashboard, Stats, ServiceCard, ServiceGrid, CategoryTiles, PackageCards, WhyGrid, ProcessSteps, Cases, LogoMarquee, TeamSlider, Testimonials, FaqList, FaqGroups, ContactForm, ContactSection, CtaBand });
})();
