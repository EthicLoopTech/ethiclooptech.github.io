/* Services, part 2 of 2: Malware & Devices, Networks & Backup, Training & Advisory. */
window.SITE_SERVICES_2 = [
  { slug: "mobile-spyware-inspection", cat: "Malware & Devices", icon: "bi-phone-vibrate", title: "Mobile Stalkerware & Spyware Inspection",
    text: "Android and iOS devices checked for unauthorized background apps, hidden spyware, unverified APKs and malicious permissions.",
    points: ["Permission and app review", "Spyware indicators check", "Device clean-up and lock-down"],
    summary: "We inspect your own Android or iPhone for hidden monitoring apps, risky permissions and signs of compromise, then clean and lock the device down safely.",
    audience: ["People who think someone is monitoring their phone", "Professionals handling sensitive client data", "Anyone who installed an unverified APK"],
    mode: "Remote guidance or in person", time: "1 to 2 days",
    steps: [
      ["Confirm ownership and consent", "We inspect only your own device or one you are authorized to manage."],
      ["Safe communication plan", "If someone may be watching your phone, we agree a safe channel before discussing details."],
      ["Inspect apps and permissions", "We review installed apps, device administrators, accessibility access, profiles and unusual background activity."],
      ["Check linked accounts", "We review Google, Apple, WhatsApp and social sign-ins for unknown devices."],
      ["Remove and secure", "We remove what is found, reset risky settings and guide a clean reset if needed, then change passwords from a clean device."],
      ["Verify and advise", "We re-check the device and give you a plan to stay protected and spot future attempts."]
    ],
    needs: ["Your own phone with its screen lock code", "A safe way to contact you", "Your Apple or Google account handled by you during the session", "A short description of what made you suspicious"],
    gets: ["Findings report", "Cleaned and hardened device", "Steps to secure your accounts", "Personal safety advice"],
    faqs: [
      ["Will you check my partner's or employee's phone?", "No. We only inspect devices you own or are authorized to manage, and we refuse covert monitoring requests."],
      ["Will a factory reset remove spyware?", "Usually, but not always, and it can destroy evidence. We advise on the safest order of steps."],
      ["Will the other person know I am checking?", "We plan communication so that you do not alert anyone, and we can help with safety planning if you feel at risk."]
    ],
    limits: "Advanced commercial spyware can be hard to detect. We tell you honestly what the inspection can and cannot prove." },

  { slug: "ransomware-malware-cleanup", cat: "Malware & Devices", icon: "bi-virus", title: "Ransomware & Malware Cleanup",
    text: "Remove malware, adware and browser hijackers from Windows and Linux systems and configure safe restore points.",
    points: ["Infection removal and verification", "Browser and startup cleanup", "Restore point configuration"],
    summary: "We identify what infected your computer, remove it completely, recover what can be recovered and harden the system so it does not come back.",
    audience: ["Users with pop-ups, hijacked browsers or slow, strange computers", "Businesses hit by ransomware", "Anyone who ran a suspicious file or crack"],
    mode: "Remote or on-site", time: "Same day to 3 days",
    steps: [
      ["Isolate", "Disconnect the device from the network and stop it spreading. We guide you if you are not sure how."],
      ["Identify the infection", "We determine the malware type, how it persists and what it touched."],
      ["Protect your data", "We copy what is safe and check for available decryption tools if files were encrypted."],
      ["Remove and clean", "We remove malware, hijackers, malicious extensions, scheduled tasks and startup entries."],
      ["Patch and harden", "We update the system, close the entry point and set up protection and safe settings."],
      ["Verify and restore points", "We re-scan, confirm it is clean and create restore points and backup advice."]
    ],
    needs: ["The affected device", "A description of the symptoms and when they began", "A screenshot of any ransom note", "Information on your existing backups"],
    gets: ["Verified clean system", "Written summary of the infection", "Hardened settings", "Restore points and backup advice"],
    faqs: [
      ["Should I pay the ransom?", "We advise against it. Payment does not guarantee files back and funds criminals. We first look for legitimate recovery options."],
      ["Can encrypted files be decrypted?", "Sometimes, depending on the ransomware family. We check known decryptors and your backups first."],
      ["Do I need to reinstall Windows?", "Not always. When cleanup cannot be trusted we recommend a clean install and help you do it safely."]
    ],
    limits: "Files encrypted by strong ransomware without backups may not be recoverable." },

  { slug: "endpoint-protection-setup", cat: "Malware & Devices", icon: "bi-laptop", title: "Endpoint Protection Setup",
    text: "Antivirus or EDR, disk encryption, automatic updates and secure baselines for staff laptops and workstations.",
    points: ["Endpoint protection rollout", "Disk encryption", "Update and patch policy"],
    summary: "We set up reliable protection on every staff computer: security software, disk encryption, updates and secure defaults, managed consistently.",
    audience: ["Small offices with several laptops and PCs", "Teams working from home", "Businesses without an IT department"],
    mode: "Remote or on-site", time: "2 to 5 days depending on devices",
    steps: [
      ["Device inventory", "We list every computer, operating system and who uses it."],
      ["Choose the protection stack", "We recommend built-in tools or a managed endpoint product that fits your size and budget."],
      ["Baseline configuration", "We define secure defaults: firewall, screen lock, admin rights and removable media rules."],
      ["Roll out", "We install and configure protection on each device with minimal disruption."],
      ["Encryption and updates", "We enable disk encryption, store recovery keys safely and set automatic updates."],
      ["Monitor and hand over", "We verify every device reports in and give you a short admin guide."]
    ],
    needs: ["A list of devices and their users", "Administrator access to each device", "Your preference or budget for security software", "A suitable time window for each device"],
    gets: ["Protected, encrypted devices", "Safely stored recovery keys", "Update and patch policy", "Short admin guide"],
    faqs: [
      ["Is Windows built-in protection enough?", "For many small offices it is a good base when configured properly. We tell you honestly when a paid product is worth it."],
      ["Will encryption slow down computers?", "On modern hardware the difference is hardly noticeable."],
      ["What if an employee leaves?", "We include steps to lock or wipe their device and remove access."]
    ],
    limits: "Endpoint protection lowers risk but works best together with training and backups." },

  { slug: "wifi-network-hardening", cat: "Networks & Backup", icon: "bi-router", title: "Wi-Fi & Network Hardening",
    text: "Router security defaults updated, guest networks created, open ports checked and rogue devices blocked at home and small offices.",
    points: ["Router and firmware hardening", "Guest and IoT separation", "Open port and device review"],
    summary: "We secure your router and Wi-Fi, separate guests and smart devices, close exposed ports and block unknown devices, with a clear map of what is on your network.",
    audience: ["Homes and offices with unknown devices on Wi-Fi", "Businesses with shared guest Wi-Fi", "Anyone still using the default router password"],
    mode: "On-site (Lahore) or remote guidance", time: "Half a day to 2 days",
    steps: [
      ["Walkthrough and device inventory", "We list every device connected and identify unknown ones."],
      ["Router lock-down", "We update firmware, change admin credentials and disable risky features such as WPS and remote admin."],
      ["Wi-Fi security", "We set strong encryption and a secure passphrase, and rename the network sensibly."],
      ["Separate networks", "We create a guest network and isolate smart TVs, cameras and IoT devices."],
      ["Exposure check", "We scan for open ports and services reachable from the internet and close them."],
      ["Document and test", "We test everything, give you a simple network map and show you how to spot new unknown devices."]
    ],
    needs: ["Admin login for the router (or your ISP details)", "A list of the devices you know", "Access to the premises, or a call for remote guidance", "A short period of downtime"],
    gets: ["Hardened router and Wi-Fi", "Guest and IoT network", "Device list and simple network map", "Instructions to keep it secure"],
    faqs: [
      ["Will my internet go down?", "Only briefly while settings change. We agree the best time with you."],
      ["Do I need a new router?", "Not always. If your router cannot be secured we recommend a suitable one."],
      ["Can you remove someone using my Wi-Fi?", "Yes. We change credentials, remove unknown devices and enable protections so they cannot reconnect."]
    ],
    limits: "Your internet provider may control some router settings we cannot change." },

  { slug: "cctv-iot-camera-security", cat: "Networks & Backup", icon: "bi-camera-video", title: "CCTV & IoT Camera Security",
    text: "IP cameras and NVRs secured against default passwords, exposed ports and remote takeover, built on real installation experience.",
    points: ["Camera and NVR hardening", "Safe remote-viewing setup", "Network segmentation for cameras"],
    summary: "Our founder installs and troubleshoots CCTV for real clients, so we know how cameras get hacked. We harden your cameras and NVR and set up safe remote viewing.",
    audience: ["Offices, shops and homes with IP cameras", "Businesses using Dahua, Hikvision or similar NVRs", "Owners who want to watch cameras remotely and safely"],
    mode: "On-site (Lahore) or remote", time: "Half a day to 2 days",
    steps: [
      ["Survey", "We list cameras, NVR, switches, ports and how the system is reached from outside."],
      ["Credentials and firmware", "We replace default passwords, create proper user roles and update firmware."],
      ["Close exposure", "We disable P2P and UPnP where unsafe and remove direct port forwarding to cameras."],
      ["Network separation", "We place cameras on their own network so they cannot reach your computers."],
      ["Safe remote viewing", "We set up remote access through VPN or a secure app instead of open ports."],
      ["Test and handover", "We test recording and playback, store credentials securely and hand over documentation."]
    ],
    needs: ["Camera and NVR brand and models", "Current admin access (or we can guide a reset)", "Router and network details", "On-site access, or a remote session"],
    gets: ["Hardened cameras and NVR", "Secure remote viewing", "Network diagram", "Secure credential sheet"],
    faqs: [
      ["Can hackers really watch my cameras?", "Yes, when default passwords and open ports are left in place. That is exactly what we close."],
      ["Do you also install or repair cameras?", "Yes. Our founder works in CCTV and networking installation and can handle new installs and fault fixing too."],
      ["Is remote viewing safe?", "It is safe when set up through VPN or a properly secured app, not through open ports."]
    ],
    limits: "Very old cameras that cannot be updated may need replacement." },

  { slug: "automated-backup-3-2-1", cat: "Networks & Backup", icon: "bi-cloud-arrow-up", title: "Automated 3-2-1 Backup Setup",
    text: "Local (NAS or external drive) plus encrypted cloud backups that run automatically and are tested.",
    points: ["3-2-1 backup design", "Encrypted automated jobs", "Restore testing"],
    summary: "We design and set up backups that run by themselves: three copies, on two kinds of storage, with one offsite and encrypted, and we test that restoring really works.",
    audience: ["Small businesses with important files", "Creators with photos, videos and projects", "Anyone who has already lost data once"],
    mode: "Remote or on-site", time: "1 to 3 days",
    steps: [
      ["Identify what matters", "We list the data, devices and how much downtime or loss you can accept."],
      ["Design the 3-2-1 plan", "Three copies of the data, on two different media, with one copy offsite."],
      ["Choose tools", "We select reliable backup software, local storage such as a NAS or external drive, and an encrypted cloud target within your budget."],
      ["Configure and automate", "We set schedules, versioning, encryption and alert emails so backups run without you."],
      ["Test a real restore", "We restore files and a full system to prove that the backup works."],
      ["Document and monitor", "We give you a one-page restore guide and checks to confirm backups keep running."]
    ],
    needs: ["List of computers, servers and folders to protect", "Estimated amount of data", "Budget range for storage", "A cloud account (or we help create one)"],
    gets: ["Automated local and cloud backups", "Encryption set up", "Proof of a successful restore", "One-page restore guide"],
    faqs: [
      ["What does 3-2-1 mean?", "Keep 3 copies of your data, on 2 different types of storage, with 1 copy stored offsite."],
      ["Is Google Drive or Dropbox enough?", "No. Sync services copy mistakes and ransomware too. A proper backup keeps older versions you can go back to."],
      ["How often should backups run?", "Daily for most businesses, and more often for critical data."]
    ],
    limits: "Backups only protect what is included. We agree the list of data with you first." },

  { slug: "vpn-secure-remote-access", cat: "Networks & Backup", icon: "bi-diagram-3", title: "VPN & Secure Remote Access",
    text: "Safe remote access for owners and staff with VPN, strong authentication and least-privilege access.",
    points: ["VPN deployment", "Remote desktop lock-down", "Access policy and logging"],
    summary: "We give you and your staff safe access to office systems from anywhere, using VPN, strong authentication and limited permissions instead of risky open remote desktop.",
    audience: ["Businesses with staff working from home", "Owners who need to reach office systems or cameras remotely", "Offices with open remote desktop ports"],
    mode: "Remote or on-site", time: "1 to 4 days",
    steps: [
      ["Needs assessment", "We decide who needs access to what, from where."],
      ["Choose the approach", "We pick the right option: router or firewall VPN, WireGuard server or a managed zero-trust service."],
      ["Deploy", "We set up and configure the VPN and close any open remote desktop ports."],
      ["Authentication and least privilege", "We add MFA and limit each user to the systems they need."],
      ["Test with users", "We test from real devices and fix connection problems."],
      ["Logging and handover", "We enable logs, write simple user guides and hand over admin instructions."]
    ],
    needs: ["List of people and what they must access", "Admin access to the router, firewall or server", "Your domain or public IP details", "A test device for each user type"],
    gets: ["Working VPN", "Setup guides for each user", "Access policy", "Connection logging"],
    faqs: [
      ["Should I use a commercial VPN or my own?", "Commercial VPNs hide browsing. A business VPN gives staff access to your office network. They solve different problems."],
      ["Is remote desktop safe?", "Not when exposed directly to the internet. We put it behind VPN with MFA."],
      ["Will VPN slow things down?", "Slightly, but properly configured VPNs are fast enough for daily work."]
    ],
    limits: "Remote access is only as secure as the devices connecting. We recommend endpoint protection alongside." },

  { slug: "phishing-awareness-training", cat: "Training & Advisory", icon: "bi-mortarboard", title: "Phishing Awareness Training & SOPs",
    text: "Training for small offices on social engineering, fake invoice emails and password hygiene, plus written procedures staff can follow.",
    points: ["Live or online sessions", "Phishing simulation (optional)", "Ready-to-use SOP documents"],
    summary: "We teach your team to spot phishing, fake invoices and social engineering in practical sessions, and give them simple written procedures to follow.",
    audience: ["Offices where staff handle email and payments", "Schools, clinics and NGOs", "Teams that already had a phishing incident"],
    mode: "On-site (Lahore) or online", time: "One session of 60 to 90 minutes, plus follow-up",
    steps: [
      ["Discovery", "We talk to you about how your team works, what tools they use and what attacks you have seen."],
      ["Tailor the content", "We prepare real examples that match your industry: invoices, delivery notices, bank alerts and fake bosses."],
      ["Deliver the session", "A live, practical session in English or Urdu with examples and discussion."],
      ["Optional phishing simulation", "With your approval we send safe test emails and measure who reports or clicks."],
      ["Provide procedures", "We write short SOPs: how to verify payments, report suspicious emails and handle passwords."],
      ["Follow-up quiz and refresher", "A short quiz and refresher so the lessons last."]
    ],
    needs: ["Number of staff and their roles", "Preferred date and language (English or Urdu)", "A room or online meeting link", "Optional: examples of suspicious emails you received"],
    gets: ["Training session", "One-page cheat sheet", "Written SOP documents", "Quiz and attendance results"],
    faqs: [
      ["Can the training be in Urdu?", "Yes. We deliver in English, Urdu or a mix, whichever your team understands best."],
      ["Is a phishing simulation safe?", "Yes. We only run it with your written approval, and results are used for learning, not for blaming staff."],
      ["How often should we repeat it?", "A short refresher every 6 to 12 months, and always for new employees."]
    ],
    limits: "Training reduces risk but cannot remove it. It works best together with technical protections." },

  { slug: "password-manager-identity-setup", cat: "Training & Advisory", icon: "bi-key", title: "Password Manager & Identity Setup",
    text: "Move you or your team to a password manager with unique passwords, passkeys and secure recovery options.",
    points: ["Password manager rollout", "Passkeys and MFA", "Emergency access planning"],
    summary: "We replace reused and written-down passwords with a password manager, unique strong passwords, MFA and passkeys, and set up a safe emergency plan.",
    audience: ["Individuals reusing the same passwords", "Teams sharing logins over chat", "Owners who want secure shared access"],
    mode: "Remote", time: "1 to 2 days",
    steps: [
      ["Review current habits", "We look at how passwords are stored and shared today."],
      ["Choose and set up", "We set up a trusted password manager that fits you or your team."],
      ["Migrate and clean up", "We import passwords, find reused or weak ones and replace the most important first."],
      ["MFA and passkeys", "We turn on MFA or passkeys on your critical accounts."],
      ["Emergency access", "We set a recovery and emergency access plan so you or your family are never locked out."],
      ["Short training", "A short walkthrough so everyone uses it correctly."]
    ],
    needs: ["A list of your main accounts", "Your devices (phone and computer)", "For teams: the admin of business accounts", "Time for a short screen-share session"],
    gets: ["Configured password vault", "Strong unique passwords on critical accounts", "Emergency access plan", "Quick-start guide"],
    faqs: [
      ["Is a password manager safe?", "Yes. A good one stores everything encrypted and is far safer than reuse or notebooks."],
      ["What if I forget the master password?", "That is why we set up a secure recovery and emergency plan during setup."],
      ["Can a team share passwords safely?", "Yes, through shared vaults with permissions, not through chat."]
    ],
    limits: "A password manager is only as strong as the master password and MFA protecting it." },

  { slug: "security-policy-compliance-advisory", cat: "Training & Advisory", icon: "bi-clipboard2-check", title: "Security Policy & Compliance Advisory",
    text: "Practical security policies, risk assessment and guidance for small companies that must meet client or regulatory expectations.",
    points: ["Risk assessment", "Policy templates", "Prioritized roadmap"],
    summary: "We assess the risks to your business and write practical security policies and a roadmap that you can follow and show to clients, without drowning in paperwork.",
    audience: ["Small companies asked for security answers by clients", "Startups preparing for audits", "Owners who want clear rules for staff"],
    mode: "Remote or on-site", time: "1 to 3 weeks",
    steps: [
      ["Business discovery", "We learn how your company works, what data you hold and who handles it."],
      ["Risk assessment", "We identify what could go wrong, how likely it is and how serious it would be."],
      ["Gap analysis", "We compare what you do today with a relevant framework such as CIS Controls or ISO 27001 guidance."],
      ["Draft policies", "We write short, plain policies: access, passwords, devices, incidents, backups and vendors."],
      ["Roadmap", "We prioritize actions by impact and cost, in a 3 to 12 month plan."],
      ["Review and handover", "We walk through the documents with you and answer client security questionnaires if needed."]
    ],
    needs: ["Company size and structure", "List of main systems and services you use", "Any client or regulatory requirements", "Existing policies, if any"],
    gets: ["Risk register", "Tailored security policies", "Prioritized roadmap", "Support for client questionnaires"],
    faqs: [
      ["Does this make us certified?", "No. We prepare you and give you the documents and controls. Certification comes from an accredited auditor."],
      ["Is this legal advice?", "No. We give security guidance. For legal requirements please consult a lawyer."],
      ["Are policies realistic for a small team?", "Yes. We keep them short and practical so people actually follow them."]
    ],
    limits: "Policies only work when applied. We include a roadmap to help you apply them." },

  { slug: "family-child-online-safety", cat: "Training & Advisory", icon: "bi-people", title: "Family & Child Online Safety",
    text: "Parental controls, safe browsing, scam awareness and cyberbullying guidance for families.",
    points: ["Device and app controls", "Scam and grooming awareness", "Family security plan"],
    summary: "We help parents set up safe devices, privacy settings and healthy rules, and teach children and parents how to recognize scams, bullying and unsafe contact.",
    audience: ["Parents of children and teenagers online", "Families affected by cyberbullying or scams", "Schools and tutors wanting guidance for parents"],
    mode: "Remote or at home (Lahore)", time: "1 session of 1 to 2 hours, plus follow-up",
    steps: [
      ["Family conversation", "We learn the ages, devices, apps and concerns in your family."],
      ["Device and account review", "We check privacy settings, location sharing, app permissions and who can contact your child."],
      ["Set up controls", "We configure parental controls and safe search on phones, tablets, consoles and the router."],
      ["Teach awareness", "Age-appropriate sessions on scams, strangers, bullying and sharing images or information."],
      ["Family safety plan", "A simple family agreement about screen time, rules and what to do if something goes wrong."],
      ["Check-in", "A follow-up call after a few weeks to adjust."]
    ],
    needs: ["Ages of the children", "The devices and apps they use", "A parent or guardian present", "Any incidents or worries you have"],
    gets: ["Configured controls and privacy settings", "Family agreement template", "Guide to reporting and blocking", "Follow-up check-in"],
    faqs: [
      ["Do you spy on children?", "No. We focus on open, age-appropriate controls and conversations, not secret surveillance."],
      ["What age is this for?", "From young children to teenagers. We adapt the advice to each age."],
      ["What if my child is already being bullied or blackmailed?", "Contact us right away. We help preserve evidence, block contact, report to platforms and authorities and support the family."]
    ],
    limits: "No tool replaces open conversation with your child. We help you start it." },

  { slug: "cybercrime-reporting-guidance", cat: "Training & Advisory", icon: "bi-flag", title: "Cybercrime Reporting Guidance",
    text: "Help organizing evidence and reporting blackmail, harassment and fraud to the right authorities and platforms.",
    points: ["Evidence packaging", "Correct reporting channels", "Next-step guidance"],
    summary: "If you are a victim of online fraud, harassment or blackmail, we help you stay safe, preserve evidence properly and report it to the right authority and platform.",
    audience: ["Victims of online fraud, scams or blackmail", "People harassed or impersonated online", "Businesses hit by payment or invoice fraud"],
    mode: "Remote", time: "1 to 3 days",
    steps: [
      ["Listen and triage", "We understand what happened, make sure you are safe and decide what is most urgent."],
      ["Preserve evidence", "We show you how to capture messages, links, profiles and payment records properly, without altering them."],
      ["Build a timeline", "We organize events into a clear timeline an investigator can follow."],
      ["Choose the right channels", "We identify the correct cybercrime unit, bank, platform and any other body to contact."],
      ["Prepare the report package", "We prepare a clear report and an evidence pack, ready to submit."],
      ["Support the follow-up", "We help with platform reports, account protection and what to expect next."]
    ],
    needs: ["Screenshots, links and chat logs", "Payment receipts or transaction details", "Your ID details for the report (you submit them yourself)", "Dates and a short description of what happened"],
    gets: ["Organized evidence pack (PDF)", "Clear timeline", "Report instructions and wording", "Platform report support"],
    faqs: [
      ["Are you police or lawyers?", "No. We help you prepare and understand the process. Investigations and legal advice come from the authorities and a qualified lawyer."],
      ["Should I pay a blackmailer?", "Generally no. Payment rarely ends it. Preserve evidence and contact us and the authorities first."],
      ["Which authority do I report to?", "That depends on the country and type of crime. We point you to the right national cybercrime unit and platform channels."]
    ],
    limits: "We cannot promise an investigation outcome. We make your report as strong and clear as possible." }
];
