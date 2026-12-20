/* =====================================================================
   ethiclooptech: core site settings.  EDIT THIS FILE for your details.
   Items marked [DUMMY] are sample data: replace them with your real data.
   Public identifiers only: never put passwords, secret keys or API
   secrets in any file. Everything here is visible to every visitor.
   After editing run:  node tools/prerender.js
   ===================================================================== */
window.SITE = {
  url: "https://ethiclooptech.github.io",          // your final website address (no trailing slash)
  updated: "December 13, 2026",                  // date shown on the legal pages
  lang: "en",

  brand: {
    name: "ethiclooptech",
    legalName: "ethiclooptech",                  // [DUMMY] registered company name if different
    tagline: "Cyber security and digital recovery agency",
    description: "ethiclooptech is a cyber security agency offering data recovery, hacked account recovery, DMCA takedowns, Google de-indexing, malware cleanup, security audits, network hardening and staff training for individuals and small businesses."
  },

  /* ---- integrations: these are PUBLIC ids by design (safe on a static site) ---- */
  config: {
    formEndpoint: "https://formspree.io/f/xoewkqev",            // Formspree form URL, e.g. "https://formspree.io/f/xxxxxxxx" (see README)
    turnstileSiteKey: "",        // Cloudflare Turnstile SITE key (public). Leave empty to disable.
    gaId: "",                    // Google Analytics 4 id, e.g. "G-XXXXXXXXXX". Loads only after consent.
    googleVerification: "Dx4VRs3xtVoP5DFOJgyQsTabvOAUQ-O2ibXq7qDkbbY",      // Google Search Console HTML-tag token (content value only)
    bingVerification: "",        // Bing Webmaster token (optional)
    twitterHandle: ""            // e.g. "@ethiclooptech" (optional)
  },

  contact: {
    email: "ethiclooptech@gmail.com",
    phone: "+92 322 8943722",
    whatsapp: "923228943722",                    // country code + number, no + or spaces
    whatsappMessage: "Hello ethiclooptech, I found your website and I need help with cyber security. Could you please advise me on the best next step?",
    address: "Lahore, Punjab, Pakistan",
    hours: "Mon to Sat, 10:00 to 20:00 (PKT). Urgent cases 24/7.",
    country: "PK", city: "Lahore", region: "Punjab"
  },

  /* main menu. "Services" automatically gets a dropdown of categories */
  nav: [
    { key: "home", label: "Home", path: "" },
    { key: "about", label: "About", path: "about/" },
    { key: "services", label: "Services", path: "services/", menu: true },
    { key: "packages", label: "Packages", path: "packages/" },
    { key: "faq", label: "FAQ", path: "faq/" },
    { key: "contact", label: "Contact", path: "contact/" }
  ],

  hero: {
    eyebrow: "Cyber security agency",
    title: "Cyber security you can trust. Recovery when it matters.",
    text: "We recover lost data and hacked accounts, remove leaked content, clean infected devices and harden networks for individuals, creators and small businesses. Legal, confidential and explained in plain language."
  },

  stats: [                                        // [DUMMY] replace with your real numbers
    { value: 10, suffix: "+", label: "Cases handled" },
    { value: 98,  suffix: "%", label: "Client satisfaction" },
    { value: 24,  suffix: "",  label: "Security services" },
    { value: 24,  suffix: "h", label: "Max response time" }
  ],

  categories: [
    { name: "Takedown & Privacy", slug: "takedown-privacy", icon: "bi-eye-slash", text: "Remove leaks, clean search results and control your public data." },
    { name: "Recovery", slug: "recovery", icon: "bi-life-preserver", text: "Get back data, accounts and control after an incident." },
    { name: "Audits & Hardening", slug: "audits-hardening", icon: "bi-shield-lock", text: "Find weaknesses and fix them before attackers do." },
    { name: "Malware & Devices", slug: "malware-devices", icon: "bi-virus", text: "Clean infected computers and phones and lock them down." },
    { name: "Networks & Backup", slug: "networks-backup", icon: "bi-router", text: "Secure Wi-Fi, cameras and remote access, and never lose data again." },
    { name: "Training & Advisory", slug: "training-advisory", icon: "bi-mortarboard", text: "Train people, write policies and get clear security guidance." }
  ],

  /* Your social profiles. Check every link and change it if the real username is different.
     These links are also sent to search engines (sameAs), so make sure each one is your real account. */
  social: [
    { name: "Instagram", slug: "instagram", url: "https://www.instagram.com/ethiclooptech" },
    { name: "Facebook", slug: "facebook", url: "https://www.facebook.com/ethiclooptech" },
    { name: "LinkedIn", slug: "linkedin", url: "https://www.linkedin.com/company/ethiclooptech" },
    { name: "X", slug: "x", url: "https://x.com/ethiclooptech" },
    { name: "YouTube", slug: "youtube", url: "https://www.youtube.com/ethiclooptech" },
    { name: "TikTok", slug: "tiktok", url: "https://www.tiktok.com/ethiclooptech" },
    { name: "GitHub", slug: "github", url: "https://github.com/ethiclooptech" },
    { name: "Telegram", slug: "telegram", url: "https://t.me/ethiclooptech" }
  ]
};
