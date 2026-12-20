/* Services, part 1 of 2: Takedown & Privacy, Recovery, Audits & Hardening.
   Each service becomes its own page at /services/<slug>/ .
   Fields: slug, cat, icon, title, text (card), points (card), summary, audience, mode, time,
           steps [[title, text]], needs [], gets [], faqs [[q, a]], limits */
window.SITE_SERVICES_1 = [
  { slug: "dmca-takedown-leak-removal", cat: "Takedown & Privacy", icon: "bi-file-earmark-x", title: "DMCA Takedown & Leak Removal",
    text: "Leaked private photos, videos or copyrighted content removed from hosts, social platforms and cloud storage through formal legal notices.",
    points: ["DMCA notices to hosts and platforms", "Follow-up until removal is confirmed", "Evidence capture and case log"],
    summary: "If your private photos, videos or copyrighted work were posted without permission, we trace where it is hosted, build the case and send formal takedown notices until it is removed.",
    audience: ["People whose private content was leaked or shared without consent", "Creators and businesses whose work is copied or resold", "Brands facing impersonation or pirated material"],
    mode: "Remote", time: "First notices within 24 hours. Removals typically take 2 to 14 days.",
    steps: [
      ["Confidential intake", "We listen privately, confirm what was leaked and agree on the outcome you want. You never have to describe anything you are uncomfortable sharing."],
      ["Evidence capture", "We record every URL, screenshot and timestamp into an evidence log without downloading or storing the content itself."],
      ["Ownership check", "We confirm that you own the content or the rights to it, because a valid DMCA notice depends on this."],
      ["Host and platform tracing", "For each link we find the hosting provider, CDN, platform and search engines involved."],
      ["Notices and escalation", "We send formal DMCA and abuse notices to every responsible party, and escalate to registrars or payment providers when a site ignores them."],
      ["Verification and monitoring", "We confirm each removal, request search de-indexing and watch for re-uploads for 30 days."]
    ],
    needs: ["The links (URLs) where the content appears", "Proof that you own the content or the rights to it (original files or a short statement for personal content)", "Your legal name and a contact email for the notices", "Any related messages or threats, as screenshots"],
    gets: ["Evidence log of every link", "Copies of all notices sent", "Removal confirmations", "30 days of re-upload monitoring"],
    faqs: [
      ["Can you remove content from every website?", "We can pursue every site that accepts legal notices, which includes most platforms and hosts. Sites that ignore notices are harder, so we escalate to their hosting company, registrar and search engines instead."],
      ["Will you look at or keep my private files?", "No. We work from links and screenshots. We do not download or store explicit material, and anything you share with us is deleted when the case closes."],
      ["What if I am being blackmailed?", "We help you preserve evidence, stop contact safely, report to the authorities and remove what was posted. Please do not pay blackmailers before talking to us."]
    ],
    limits: "Removal depends on third parties. We cannot force a site to comply or delete copies that others already downloaded." },

  { slug: "google-deindexing-search-removal", cat: "Takedown & Privacy", icon: "bi-search", title: "Google De-indexing & Search Removal",
    text: "Remove personal information, leaked links and private images from Google results and cached pages.",
    points: ["Removal requests to Google", "Cache and snippet clearing", "Re-appearance monitoring"],
    summary: "We remove harmful or private results from Google Search, including cached copies and outdated snippets, so your name no longer leads people to data you did not want public.",
    audience: ["People with personal data or leaked images appearing in search", "Businesses with outdated or false pages ranking for their name", "Anyone whose phone number, address or ID appears online"],
    mode: "Remote", time: "Requests filed within 24 hours. Google decisions usually take days to a few weeks.",
    steps: [
      ["Search audit", "We search your name, business, phone numbers and usernames and list every result you want gone."],
      ["Classify each result", "We check which results qualify under Google's policies: personal information, non-consensual explicit imagery, legal removals or outdated content."],
      ["File official requests", "We submit each request through Google's own removal tools with the right evidence and wording."],
      ["Work on the source", "When the page itself must go, we contact the site owner or host so the result does not return."],
      ["Track and appeal", "We follow every decision and appeal the rejected requests where there is a valid case."],
      ["Cache refresh and monitoring", "We refresh cached versions and monitor your name for 30 days to catch new results."]
    ],
    needs: ["The links or search terms that show the result", "Screenshots of the results", "Your name and contact email", "A short explanation of why the result should be removed"],
    gets: ["List of every request filed", "Status report with Google's decisions", "Appeals where possible", "30 days of monitoring"],
    faqs: [
      ["Will the page disappear from the internet?", "No. De-indexing removes it from Google Search only. If the page itself must be deleted, we also contact the website owner and host."],
      ["How long does Google take?", "It varies from a few days to a few weeks depending on the request type and how complete the evidence is."],
      ["Can you remove news articles?", "Rarely. News content is protected in many cases. We assess each item honestly and tell you the realistic chance before you pay."]
    ],
    limits: "Google makes the final decision on every request. We cannot guarantee approval." },

  { slug: "digital-footprint-osint-privacy-audit", cat: "Takedown & Privacy", icon: "bi-person-bounding-box", title: "Digital Footprint & OSINT Privacy Audit",
    text: "We map your public attack surface, check breach databases for exposed credentials and opt you out of data broker sites.",
    points: ["Public data and breach exposure report", "Data broker opt-outs", "Personal privacy action plan"],
    summary: "We look at yourself or your business the way an attacker would: what is public, what has leaked and what could be used against you. Then we reduce it.",
    audience: ["Executives, creators and public-facing professionals", "Small businesses worried about social engineering", "Anyone who wants to reduce their online exposure"],
    mode: "Remote", time: "3 to 7 days",
    steps: [
      ["Scope and consent", "We audit only you or your own business, confirmed in writing. We never investigate other people."],
      ["Public data collection", "We review search results, social profiles, public records, domains and images using open sources."],
      ["Breach exposure check", "We check whether your emails, phone numbers and passwords appear in known data breaches."],
      ["Data broker mapping", "We find the people-search and data broker sites that list you."],
      ["Risk rating and report", "You get a plain report: what is exposed, how it could be abused and how serious it is."],
      ["Clean-up and opt-outs", "We submit opt-outs, help lock down profiles and give you a personal privacy plan."]
    ],
    needs: ["Names, usernames, emails and phone numbers that belong to you or your business", "Written confirmation that the audit is about you or your own company", "A list of your main social and business accounts"],
    gets: ["Exposure report with risk ratings", "Opt-out requests submitted", "Personal privacy action plan", "Re-check after 30 days"],
    faqs: [
      ["Do you investigate other people?", "No. We refuse requests to profile, track or locate another person. The audit is only for you or an organization you are authorized to represent."],
      ["Where does the breach data come from?", "From legal breach-notification sources. We never buy or trade stolen data."],
      ["Can you delete my data from every broker site?", "We submit opt-outs to the ones we can find. New brokers appear often, so we include a re-check."]
    ],
    limits: "Information already copied by others cannot be fully erased. We reduce exposure and future risk." },

  { slug: "dark-web-breach-monitoring", cat: "Takedown & Privacy", icon: "bi-incognito", title: "Dark Web & Breach Monitoring",
    text: "Ongoing monitoring for your email, domain and business credentials appearing in leaks, with alerts and response steps.",
    points: ["Credential leak alerts", "Domain and brand monitoring", "Monthly summary report"],
    summary: "We watch breach databases and leak sources for your emails, domains and brand, and tell you quickly with clear steps to take when something appears.",
    audience: ["Businesses with staff email accounts", "Online sellers and agencies holding client data", "Individuals who want early warning"],
    mode: "Remote, ongoing", time: "Setup in 1 to 2 days, then monthly",
    steps: [
      ["Choose what to monitor", "We list your emails, domains, usernames and brand names to watch."],
      ["Verify ownership", "For domains we confirm ownership with a simple DNS or email check."],
      ["Baseline scan", "We scan known breaches to see what has already leaked."],
      ["Alert setup", "We configure alerts so new exposures reach you quickly."],
      ["Triage every alert", "We separate real exposure from noise and rate how urgent each one is."],
      ["Response and monthly report", "For each exposure we give exact steps: reset, enable MFA, notify, and a monthly summary of what changed."]
    ],
    needs: ["Emails, domains and usernames to monitor", "Proof you own the domains", "A contact (and a backup contact) for alerts"],
    gets: ["Baseline exposure report", "Timely alerts", "Step-by-step response for each alert", "Monthly summary"],
    faqs: [
      ["Do you buy stolen data?", "Never. We use legal breach-notification and monitoring sources only."],
      ["What happens if I appear in a breach?", "We tell you exactly what leaked, change what must be changed, enable MFA and check for misuse."],
      ["Can you remove my data from the dark web?", "Usually not. The practical fix is to make leaked credentials useless by changing them and adding MFA."]
    ],
    limits: "Monitoring finds known exposures. It cannot see every private criminal forum." },

  { slug: "data-recovery", cat: "Recovery", icon: "bi-hdd-stack", title: "Logical Data Recovery",
    text: "Recover deleted files, formatted USB and hard drives, corrupted SD cards and lost partitions.",
    points: ["TestDisk, PhotoRec and R-Studio", "Partition table repair", "Safe read-only imaging first"],
    summary: "Accidentally deleted, formatted or corrupted? We recover files from hard drives, USB sticks, SD cards and partitions using read-only methods so the original is never made worse.",
    audience: ["People who deleted or formatted a drive by mistake", "Photographers and creators with corrupted SD cards", "Offices with partition or file system errors"],
    mode: "Remote guidance or drop-off", time: "Same day to 3 days, depending on size",
    steps: [
      ["Free assessment", "You describe what happened and we tell you what is realistic. Please stop using the device straight away."],
      ["Read-only imaging", "We copy the entire drive to a safe image so all recovery work happens on the copy."],
      ["Scan and recover", "We use TestDisk, PhotoRec and R-Studio to rebuild partitions and recover files, with original names where possible."],
      ["Verify and preview", "We check that files open correctly and show you a list and previews before delivery."],
      ["Delivery", "Recovered files are delivered on your drive or a secure link, sorted into folders."],
      ["Secure cleanup", "We securely delete our working copies and give you tips so it does not happen again."]
    ],
    needs: ["The device, or its make, model and size", "What happened and when", "The most important file types or folders", "A destination drive with enough free space"],
    gets: ["Recovered files sorted into folders", "Report of what was and was not recovered", "Prevention advice", "Secure deletion of working copies"],
    faqs: [
      ["Should I keep using the drive?", "No. Every new write can overwrite the data you want back. Unplug it and contact us."],
      ["Can you fix a physically damaged drive?", "We handle logical problems. If a drive clicks, is not detected or was dropped, we refer you to a clean-room lab so you do not lose it."],
      ["Can overwritten files be recovered?", "Rarely. If the space was reused the data is usually gone, which is why we assess before you pay."]
    ],
    limits: "Results depend on how much was overwritten. We charge only for the agreed scope." },

  { slug: "hacked-account-recovery", cat: "Recovery", icon: "bi-person-lock", title: "Hacked Account Recovery",
    text: "Guided recovery of phished or locked Facebook, Instagram, LinkedIn and Google accounts through official workflows and identity proof.",
    points: ["Official recovery process", "Identity proof preparation", "Post-recovery cleanup and hardening"],
    summary: "We guide you through the platform's official recovery process, prepare the identity proof it needs and secure the account once it is back. We never hack accounts back.",
    audience: ["People locked out of Facebook, Instagram, LinkedIn or Google", "Brands and pages whose admin access was stolen", "Creators whose accounts were phished"],
    mode: "Remote", time: "Start same day. Platform decisions take 1 to 14 days.",
    steps: [
      ["Prove ownership", "We collect what shows the account is yours: original email, phone, usernames, old passwords and past devices."],
      ["Secure what you still control", "We lock down your email, phone number and any linked accounts so the attacker cannot spread."],
      ["Run the official recovery", "We guide you step by step through the platform's own recovery flow without shortcuts."],
      ["Prepare identity verification", "We help you prepare the ID, selfie video or business documents the platform requires."],
      ["Remove the attacker", "Once in, we sign out all sessions, remove unknown recovery methods and apps and undo changes."],
      ["Harden and monitor", "We enable MFA, set alerts and give you a checklist so it cannot happen again."]
    ],
    needs: ["The username or profile link of the account", "The original email and phone number", "A device or location you used before", "Government ID if the platform requests it", "Screenshots of the hacking messages"],
    gets: ["Access restored if the platform approves", "Hardened account with MFA", "Written security checklist", "Safety plan for your other accounts"],
    faqs: [
      ["Will you hack the account back?", "No. That would be illegal and usually fails. We use only official recovery channels and proper evidence."],
      ["How long does it take?", "We start the same day, but platforms decide timing. Simple cases take a day or two and verification cases up to two weeks."],
      ["I lost my phone number and email. Is it hopeless?", "Not always. Identity verification can still work. We tell you the realistic chance after the first review."]
    ],
    limits: "The platform makes the final decision. We cannot override it or guarantee recovery." },

  { slug: "digital-forensics-incident-response", cat: "Recovery", icon: "bi-clipboard2-pulse", title: "Digital Forensics & Incident Response",
    text: "When something has already happened: we preserve evidence, find how the attacker got in, contain the damage and report clearly.",
    points: ["Evidence preservation", "Timeline and root-cause report", "Containment and recovery plan"],
    summary: "After a breach, hack or insider incident we contain the damage, preserve evidence, work out exactly what happened and give you a clear report and recovery plan.",
    audience: ["Businesses that were hacked or suspect a breach", "Companies facing employee misuse of systems", "Anyone needing evidence for authorities or insurers"],
    mode: "Remote or on-site", time: "Containment within hours. Full report in 3 to 10 days.",
    steps: [
      ["Triage and containment", "We stop the damage first: isolate affected systems and block attacker access without destroying evidence."],
      ["Evidence preservation", "We create forensic images and collect logs with a documented chain of custody."],
      ["Analysis", "We examine systems, accounts and logs to see what the attacker did and when."],
      ["Root cause and scope", "We identify how they got in and what data or accounts were touched."],
      ["Eradicate and recover", "We remove the attacker, fix the weakness and restore clean systems."],
      ["Report and lessons", "You get a timeline, root-cause report and a prioritized plan to prevent a repeat."]
    ],
    needs: ["Authorization to examine the affected systems", "A timeline of what you noticed", "Access to logs, email and cloud admin consoles", "A list of the most critical systems and data"],
    gets: ["Incident timeline", "Root-cause report", "Remediation plan", "Evidence package usable by authorities or insurers"],
    faqs: [
      ["Should I switch the computer off?", "Disconnect it from the network but do not wipe or reinstall it. Call us first so evidence is kept."],
      ["Can you identify the attacker?", "We can often identify the method, tools and entry point. Naming a specific person is rarely reliable and we will not claim it without proof."],
      ["Will you work with the police?", "Yes. We can provide a report and evidence package for the authorities and your insurer."]
    ],
    limits: "Some evidence may already be lost. We tell you early what can still be proven." },

  { slug: "account-hardening-security-audit", cat: "Audits & Hardening", icon: "bi-shield-lock", title: "Account Hardening & Security Audits",
    text: "Protect high-profile accounts and business pages with MFA, session controls and removal of risky third-party apps.",
    points: ["MFA and 2FA setup", "Session and device review", "Third-party app revocation"],
    summary: "We review each of your important accounts for weak points and lock them down with MFA, passkeys, clean sessions and the removal of risky apps and recovery methods.",
    audience: ["Creators, executives and business page owners", "Teams sharing social or admin accounts", "Anyone who was hacked before"],
    mode: "Remote", time: "1 to 3 days",
    steps: [
      ["Account inventory", "We list every important account: email, social, banking, cloud and business pages."],
      ["Risk review", "For each one we check recovery options, active sessions, connected apps and login history."],
      ["Enable MFA and passkeys", "We set up app-based MFA or passkeys and avoid weak SMS codes where possible."],
      ["Clean access", "We remove old devices, suspicious sessions and third-party apps that no longer need access."],
      ["Recovery safety net", "We set secure recovery options and store backup codes properly."],
      ["Walkthrough and checklist", "You get a before and after summary and a short checklist to keep it secure."]
    ],
    needs: ["A list of your key accounts", "A screen share or call while you sign in (we never need your passwords)", "Your phone for authenticator setup"],
    gets: ["Hardening report with before and after", "MFA on critical accounts", "Clean list of devices and apps", "Personal security checklist"],
    faqs: [
      ["Do you need my passwords?", "No. You sign in yourself while we guide you. We never ask you to send passwords."],
      ["Is SMS two-factor enough?", "It is better than nothing but weaker. We prefer authenticator apps, passkeys or security keys."],
      ["How often should accounts be audited?", "Once a year, and after any hack, device loss or staff change."]
    ],
    limits: "Security improves risk but cannot make an account unhackable." },

  { slug: "website-vulnerability-assessment", cat: "Audits & Hardening", icon: "bi-globe2", title: "Website Vulnerability Assessment",
    text: "Small business and WordPress sites scanned and fixed for misconfigurations, default credentials, exposed admin panels and outdated plugins.",
    points: ["Scan with manual verification", "Plugin, theme and core patching", "Hardening and WAF guidance"],
    summary: "We scan your website for known weaknesses, confirm them by hand, then fix them: outdated plugins, exposed admin pages, default logins and risky settings.",
    audience: ["Small business and WordPress site owners", "Online stores holding customer data", "Agencies handing sites over to clients"],
    mode: "Remote", time: "2 to 5 days",
    steps: [
      ["Scope and authorization", "We confirm you own the site and agree what may be tested and when."],
      ["Discovery", "We identify the platform, plugins, themes, server and any exposed files or admin pages."],
      ["Scan and manual verification", "We run safe automated scans, then verify each finding by hand to remove false alarms."],
      ["Backup and fix", "After a full backup we patch plugins and core, remove risky files, fix misconfigurations and change weak credentials."],
      ["Hardening", "We harden login, headers, file permissions and backups, and advise on a web application firewall."],
      ["Re-test and report", "We re-test every fix and deliver a report ranked by severity."]
    ],
    needs: ["The website address(es)", "Confirmation that you own or manage the site", "Admin or hosting access for fixes (or your developer's contact)", "A recent backup if you have one"],
    gets: ["Findings ranked by severity", "Fixes applied where access allows", "Hardening checklist", "Re-test result"],
    faqs: [
      ["Will scanning slow down or break my site?", "We use safe, non-intrusive scans at quiet times and take a backup first."],
      ["Do you only work on WordPress?", "WordPress is common, but we assess any website, custom or CMS-based."],
      ["Do you fix problems or only report them?", "Both. With access we fix them, otherwise we give your developer exact instructions."]
    ],
    limits: "A clean report means no known issues were found, not that the site can never be attacked." },

  { slug: "penetration-testing", cat: "Audits & Hardening", icon: "bi-bug", title: "Penetration Testing (Web & Network)",
    text: "Authorized and scoped attack simulation of your website, apps or network to find weaknesses before real attackers do.",
    points: ["Written scope and authorization", "Findings rated by severity", "Re-test after fixes"],
    summary: "With your written permission we attack your website, app or network the way a real criminal would, safely and under control, and show you exactly how to close each gap.",
    audience: ["Businesses launching a website, app or portal", "Companies that must satisfy client security requirements", "Organizations that want proof their defences work"],
    mode: "Remote or on-site", time: "1 to 3 weeks depending on scope",
    steps: [
      ["Scoping and rules of engagement", "We agree targets, testing windows and limits in a signed authorization before any test begins."],
      ["Reconnaissance", "We map your public footprint, technologies and entry points."],
      ["Vulnerability analysis", "We look for weaknesses in configuration, authentication, logic and software versions."],
      ["Controlled exploitation", "We safely prove which issues can really be abused, without damaging data or services."],
      ["Cleanup", "We remove any test accounts or artifacts we created."],
      ["Report, debrief and re-test", "You get an executive summary and a technical report with evidence, then we re-test after fixes."]
    ],
    needs: ["Signed written authorization from the system owner", "List of domains, IP ranges or apps in scope", "Test accounts for each user role (for web apps)", "Agreed testing window and an emergency contact"],
    gets: ["Executive summary", "Technical report with proof and severity ratings", "Step-by-step remediation guidance", "Free re-test of fixed issues"],
    faqs: [
      ["Will the test disrupt my business?", "We avoid denial-of-service and destructive tests, work in agreed windows and stop immediately if anything looks unstable."],
      ["Is it legal?", "Yes, with written authorization from the owner. We never test anything without it."],
      ["What is the difference from a vulnerability assessment?", "An assessment finds and ranks weaknesses. A penetration test also proves which ones can be exploited and how far an attacker could get."]
    ],
    limits: "A test shows security at one point in time. New code or changes need new testing." },

  { slug: "email-security-spf-dkim-dmarc", cat: "Audits & Hardening", icon: "bi-envelope-check", title: "Email Security (SPF, DKIM, DMARC)",
    text: "Stop spoofing and phishing in your company's name with proper email authentication and secure mail settings.",
    points: ["SPF, DKIM and DMARC setup", "Anti-spoofing policy", "Mailbox rules and forwarding audit"],
    summary: "We configure SPF, DKIM and DMARC so criminals cannot send fake emails as your company, and your real emails reliably reach inboxes.",
    audience: ["Companies whose emails land in spam", "Brands being impersonated in phishing emails", "Businesses sending newsletters or invoices"],
    mode: "Remote", time: "1 to 3 days, DMARC enforcement over 2 to 6 weeks",
    steps: [
      ["Audit the current setup", "We check your DNS records, mail provider settings and how your domain is currently protected."],
      ["Inventory every sender", "We find all services that send mail for you: Google or Microsoft, CRM, newsletter, invoicing and website forms."],
      ["Publish SPF and DKIM", "We configure these records for each legitimate sender."],
      ["Start DMARC in monitor mode", "We add DMARC with reporting only, so nothing is blocked while we watch."],
      ["Review reports and fix", "We analyze reports, fix missed senders and remove abuse."],
      ["Enforce", "When reports are clean we move to quarantine and then reject, and test delivery."]
    ],
    needs: ["Access to your domain DNS (registrar or Cloudflare)", "Admin access to your email provider", "A list of services that send email for you"],
    gets: ["Correct SPF, DKIM and DMARC records", "DMARC report review", "Enforcement roadmap", "Delivery test results"],
    faqs: [
      ["Will my real emails go to spam?", "We start in monitor mode and tighten step by step, so legitimate mail is not blocked."],
      ["Do I really need DMARC?", "Yes. Large providers now expect it for bulk senders, and it stops others spoofing your domain."],
      ["Do you also set up email security tools?", "Yes. We review mailbox rules, forwarding, MFA and spam protection while we are in there."]
    ],
    limits: "Email authentication reduces spoofing but cannot stop every phishing attack." },

  { slug: "cloud-saas-security-review", cat: "Audits & Hardening", icon: "bi-cloud-check", title: "Cloud & SaaS Security Review",
    text: "Review of Google Workspace, Microsoft 365 or AWS for risky sharing, weak access and misconfigurations.",
    points: ["Permissions and sharing audit", "Admin account protection", "Secure configuration checklist"],
    summary: "We review your Google Workspace, Microsoft 365 or cloud account for risky sharing, weak admin protection and unsafe settings, then help you fix them.",
    audience: ["Companies on Google Workspace or Microsoft 365", "Teams storing client files in shared drives", "Startups using AWS or other cloud platforms"],
    mode: "Remote", time: "3 to 7 days",
    steps: [
      ["Scope and read-only access", "We agree what to review and use read-only admin access or screen sharing wherever possible."],
      ["Identity review", "We check admins, former staff, shared accounts and MFA coverage."],
      ["Sharing and permissions", "We find files and folders shared publicly or with the wrong people."],
      ["Configuration baseline", "We compare settings with best practice for logging, retention, mail and device access."],
      ["Findings report", "You get issues ranked by risk with clear fixes."],
      ["Fix and verify", "We apply or guide the fixes with you and confirm they worked."]
    ],
    needs: ["Read-only admin access or a screen-share session", "A list of the cloud apps you use", "Names of the current administrators"],
    gets: ["Findings report", "Fixed settings", "Access review table", "Secure configuration checklist"],
    faqs: [
      ["Do you need full admin access?", "Usually read-only is enough for the review. We ask for more only when you want us to apply fixes."],
      ["Do you review AWS or Azure too?", "Yes, at a basic configuration level for small deployments."],
      ["Will staff notice anything?", "Reviews are non-disruptive. Changes are agreed with you first."]
    ],
    limits: "We review configuration and access. We do not audit the cloud provider itself." }
];
