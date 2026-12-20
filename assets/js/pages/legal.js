/* Legal pages (privacy, terms, cookies) and the 404 page. */
(function () {
  "use strict";
  const E = window.ELT;
  const { html, S, Icon, usePage, waLink, React } = E;
  const N = () => S.brand.name, EM = () => S.contact.email;
  const LEGAL = {
    privacy: () => ({ title: "Privacy Policy", intro: N() + " (\"we\", \"us\") respects your privacy. This policy explains what personal information we collect through this website and our services, why we collect it and the choices you have.", secs: [
      { h: "1. Who we are", p: [N() + " is a cyber security and digital recovery agency based in " + S.contact.address + ". You can reach us at " + EM() + "."] },
      { h: "2. Information we collect", ul: ["Information you give us: name, email, phone number, the service you need and the details you describe in the contact form, WhatsApp or email.", "Case materials: files, screenshots, account details or devices you choose to share so that we can perform the service.", "Technical information: with your consent only, anonymous usage statistics (pages viewed, device type, approximate region) collected by analytics.", "Preference data: your cookie choice and a short anti-spam timer stored in your browser."] },
      { h: "3. How we use your information", ul: ["To respond to your enquiry and prepare a quote.", "To deliver the services you request and communicate about your case.", "To protect this website against spam and abuse.", "To understand how the website is used and improve it (analytics, only with consent).", "To meet legal obligations."] },
      { h: "4. Legal bases", p: ["Where data protection law requires a legal basis, we rely on your consent (analytics, optional marketing), performance of a contract or steps you request before a contract (quotes and services), our legitimate interests in running and securing the business, and legal obligations."] },
      { h: "5. Who we share information with", p: ["We never sell your personal information. We share it only with service providers that help us operate, and only as needed:"], ul: ["Form handling: the provider that receives contact form submissions.", "Analytics: Google Analytics, only if you accept analytics cookies.", "Spam protection: Cloudflare Turnstile, if enabled.", "Hosting: GitHub Pages or our hosting provider.", "Messaging: WhatsApp (Meta) or email providers when you contact us through them.", "Authorities or platforms when required by law, or when you ask us to report an incident on your behalf."] },
      { h: "6. Cookies and similar technologies", p: ["See our Cookie Policy for details and to change your choice at any time."] },
      { h: "7. How long we keep information", ul: ["Website enquiries: up to 12 months after our last contact.", "Case files: for the period agreed in your quote, then securely deleted, normally within 90 days of the case closing, unless the law requires longer.", "Analytics: according to the analytics provider's retention settings."] },
      { h: "8. Security", p: ["We use access controls, encrypted storage for sensitive case files and the principle of least privilege. No method of transmission or storage is completely secure, so please never send passwords, full card numbers or ID numbers through the website form."] },
      { h: "9. Your rights", p: ["Depending on where you live, you may have the right to access, correct, delete or export your personal information, to object to or restrict certain processing, and to withdraw consent at any time. To exercise a right, email " + EM() + ". We will respond within a reasonable time and may need to verify your identity."] },
      { h: "10. International transfers", p: ["Some of our service providers process data outside your country. Where required, we use appropriate safeguards for such transfers."] },
      { h: "11. Children", p: ["Our website and services are not directed at children under 18, and we do not knowingly collect their information through the website. Parents may contact us for help with a child's online safety."] },
      { h: "12. Third-party links", p: ["This website links to social networks and other sites. We are not responsible for their privacy practices."] },
      { h: "13. Changes to this policy", p: ["We may update this policy from time to time. The date at the top shows when it was last changed."] },
      { h: "14. Contact", p: ["Questions or requests: " + EM() + " or " + S.contact.phone + "."] }
    ] }),
    terms: () => ({ title: "Terms and Conditions", intro: "These terms govern your use of the " + N() + " website and the services we provide. By using the website or engaging us, you agree to them.", secs: [
      { h: "1. Our services", p: ["We provide cyber security and digital recovery services including data recovery, account recovery assistance, content takedown requests, security audits, device and network hardening, backup setup and training. The scope, price and timeline of each engagement are set out in a written quote or agreement."] },
      { h: "2. Authorization and lawful use", p: ["We only work on devices, accounts, networks, websites and data that you own or are explicitly authorized to manage. You confirm that you have that authority. We will refuse any request to access, track, monitor, impersonate or harm another person or organization, and we may end an engagement immediately if we believe a request is unlawful."] },
      { h: "3. Quotes, payment and scope", ul: ["Work begins after you accept a quote and any agreed deposit is received.", "Changes to scope may change the price and timeline and will be agreed before work continues.", "Payment terms, accepted methods and any refund conditions are stated in your quote."] },
      { h: "4. Your responsibilities", ul: ["Provide accurate information and timely access to what we need.", "Keep your own backups where possible and tell us about critical data before we start.", "Do not send passwords, card numbers or ID numbers through the contact form."] },
      { h: "5. No guarantee of outcome", p: ["Many outcomes depend on third parties such as social platforms, search engines, hosting providers and the condition of storage devices. We apply professional skill and care but cannot guarantee that an account will be restored, content will be removed everywhere or every file will be recovered."] },
      { h: "6. Confidentiality", p: ["We keep your information confidential and use it only for your case. We will sign a non-disclosure agreement on request. We may disclose information if required by law or to protect against serious harm."] },
      { h: "7. Intellectual property", p: ["The content, design and branding of this website belong to " + N() + ". Reports and deliverables we create for you may be used by you for your own purposes once payment is complete. We retain ownership of our tools, methods and templates."] },
      { h: "8. Data risk and limitation of liability", p: ["Recovery, cleanup and testing activities carry inherent risk. To the maximum extent permitted by law, " + N() + " is not liable for indirect or consequential loss, loss of profit or loss of data that existed before our engagement, and our total liability for any claim is limited to the fees you paid for the service concerned."] },
      { h: "9. Acceptable use of this website", p: ["Do not attempt to attack, scan, overload or gain unauthorized access to this website. If you find a vulnerability, please report it responsibly to " + EM() + " (see our security contact details at /.well-known/security.txt)."] },
      { h: "10. Third-party services", p: ["Some services rely on third-party platforms and tools. Their terms apply in addition to these terms and we are not responsible for their actions."] },
      { h: "11. Cancellation and termination", p: ["Either party may end an engagement with written notice. You will pay for work completed up to that point. We may suspend or end work if you breach these terms."] },
      { h: "12. Governing law", p: ["These terms are governed by the laws of Pakistan, and the courts of Lahore have jurisdiction, unless mandatory consumer law in your country says otherwise."] },
      { h: "13. Changes", p: ["We may update these terms. Continued use of the website or services after an update means you accept the new terms."] },
      { h: "14. Contact", p: ["Questions about these terms: " + EM() + "."] }
    ] }),
    cookies: () => ({ title: "Cookie Policy", intro: "This policy explains how " + N() + " uses cookies and similar browser storage on this website and how you can control them.", secs: [
      { h: "1. What are cookies?", p: ["Cookies and similar technologies such as local storage are small pieces of data stored in your browser. They help websites work, remember choices and measure usage."] },
      { h: "2. What we use", table: [
        ["elt_consent_v1", "Local storage", "Essential", "Remembers your cookie choice", "Until you change it"],
        ["elt_seen", "Session storage", "Essential", "Shows the short loading screen once per visit", "Browser session"],
        ["elt_last", "Local storage", "Essential", "Basic spam protection on the contact form", "Until cleared"],
        ["elt_theme", "Local storage", "Essential", "Remembers your light or dark theme choice", "Until you change it"],
        ["_ga, _ga_*", "Cookie (Google Analytics)", "Analytics", "Anonymous statistics on site usage. Loaded only if you accept analytics.", "Up to 2 years"],
        ["Cloudflare Turnstile", "Cookie / token", "Security", "Spam and bot protection on the form, if enabled", "Session"]
      ] },
      { h: "3. Managing your choice", p: ["You can accept, reject or customize non-essential storage using the cookie banner. You can change your mind at any time with the button below, and you can also clear cookies in your browser settings."], action: true },
      { h: "4. Third parties", p: ["Google Analytics is operated by Google. We configure it to anonymize IP addresses and we do not use it for advertising. See Google's own policies for how they handle data."] },
      { h: "5. Updates", p: ["We may update this policy when our use of cookies changes. The date at the top shows the latest version."] },
      { h: "6. Contact", p: ["Questions: " + EM() + "."] }
    ] })
  };

  
  function Legal({ kind }) {
    const { u } = usePage();
    const d = LEGAL[kind]();
    return html`<${React.Fragment}>
      <${E.PageHero} kicker="Legal" title=${d.title} text=${"Last updated: " + S.updated} crumbs=${[{ label: "Home", path: "" }, { label: d.title }]} />
      <div className="container container-narrow legal-body">
        <p className="legal-intro">${d.intro}</p>
        <nav className="legal-toc" aria-label="On this page"><b>On This Page</b><ol>${d.secs.map((s, i) => html`<li key=${i}><a href=${"#s" + (i + 1)}>${s.h.replace(/^\d+\.\s*/, "")}</a></li>`)}</ol></nav>
        ${d.secs.map((s, i) => html`<section id=${"s" + (i + 1)} key=${i}>
          <h2>${E.tc(s.h)}</h2>
          ${(s.p || []).map((t, k) => html`<p key=${k}>${t}</p>`)}
          ${s.ul && html`<ul>${s.ul.map((t, k) => html`<li key=${k}>${t}</li>`)}</ul>`}
          ${s.table && html`<div className="table-responsive"><table className="table legal-table"><thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Category</th><th scope="col">Purpose</th><th scope="col">Duration</th></tr></thead><tbody>${s.table.map((r, k) => html`<tr key=${k}>${r.map((c, j) => html`<td key=${j}>${c}</td>`)}</tr>`)}</tbody></table></div>`}
          ${s.action && html`<button type="button" className="btn btn-brand" onClick=${() => window.dispatchEvent(new Event("elt:cookies"))}>Open Cookie Settings</button>`}
        </section>`)}
        <p className="legal-links"><a href=${u("privacy-policy/")}>Privacy Policy</a> · <a href=${u("terms-and-conditions/")}>Terms and Conditions</a> · <a href=${u("cookie-policy/")}>Cookie Policy</a></p>
      </div>
    <//>`;
  }

  function NotFound() {
    const { u } = usePage();
    const links = [["bi-grid", "Our Services", u("services/")], ["bi-patch-question", "FAQ", u("faq/")], ["bi-chat-dots", "Contact Us", u("contact/")]];
    return html`<section className="nf" aria-labelledby="nf-title">
      <div className="container text-center">
        <div className="nf-art" role="img" aria-label="404"><span>4</span>
          <svg viewBox="0 0 120 60" width="150" height="75" aria-hidden="true"><path className="nf-loop" pathLength="100" d="M60 30 C75 6, 110 6, 110 30 C110 54, 75 54, 60 30 C45 6, 10 6, 10 30 C10 54, 45 54, 60 30 Z"></path></svg><span>4</span></div>
        <h1 id="nf-title">This Page Is Stuck in the Loop</h1>
        <p className="nf-text">The page you are looking for does not exist, was moved or the link is incorrect. Let us get you back on track.</p>
        <div className="nf-cta"><a className="btn btn-brand btn-lg" href=${u("")}>Back to Homepage</a><a className="btn btn-ghost btn-lg" href=${waLink()} target="_blank" rel="noopener noreferrer"><${Icon} name="bi-whatsapp" /> Report a Broken Link</a></div>
        <ul className="nf-links">${links.map((l) => html`<li key=${l[1]}><a href=${l[2]}><${Icon} name=${l[0]} /> ${l[1]}</a></li>`)}</ul>
      </div></section>`;
  }
  E.Legal = Legal; E.NotFound = NotFound;
})();
