export interface SubTopic {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
  examples?: string[];
  diagram?: string;
  flashcards?: { question: string; answer: string }[];
  comparisons?: { title: string; rows: Array<{ label: string; values: readonly string[] }> }[];
}

export interface Topic {
  id: string;
  title: string;
  unit: number;
  icon: string;
  color: string;
  subTopics: SubTopic[];
}

export const topics: Topic[] = [
  {
    id: "attacks-taxonomy",
    title: "Cyber Attacks Taxonomy",
    unit: 2,
    icon: "🎯",
    color: "from-red-500 to-orange-500",
    subTopics: [
      {
        id: "cia-aaa",
        title: "CIA & AAA Models",
        content: "The foundation of all security concepts. CIA ensures data protection. AAA ensures access control.",
        keyPoints: [
          "Confidentiality: Only authorized users can access data (encryption, access controls)",
          "Integrity: Data is accurate and untampered (hashing, digital signatures)",
          "Availability: Systems/data accessible when needed (backups, redundancy, DDoS protection)",
          "Authentication: Verifying identity (passwords, biometrics, 2FA)",
          "Authorization: Granting permissions (RBAC, ACLs, least privilege)",
          "Accounting: Tracking actions (logging, audit trails, monitoring)"
        ],
        examples: ["Confidentiality: Encrypted email", "Integrity: SHA-256 hash verification", "Availability: Cloud auto-scaling"],
        diagram: "CIA TRIAD: Triangle with Confidentiality (top), Integrity (bottom-left), Availability (bottom-right). All three must hold for security."
      },
      {
        id: "threat-vulnerability-attack",
        title: "Threat, Vulnerability & Attack Vector",
        content: "Understanding the difference between these three fundamental concepts.",
        keyPoints: [
          "Threat: Any potential danger that can exploit a vulnerability (hacker, malware, natural disaster)",
          "Vulnerability: A weakness in system that can be exploited (unpatched software, weak password, misconfiguration)",
          "Attack Vector: The method/path used to exploit a vulnerability (email, network, physical, USB)",
          "Risk = Threat × Vulnerability × Impact",
          "Attack Surface: Total sum of all vulnerabilities an attacker can reach",
          "Threat Actor: Person/group conducting the attack (hacktivist, cybercriminal, nation-state, insider)"
        ],
        examples: ["Threat: Ransomware gang", "Vulnerability: Unpatched Windows server", "Vector: Phishing email link"]
      },
      {
        id: "social-engineering",
        title: "Social Engineering & Phishing Attacks",
        content: "Human-focused attacks that exploit psychological manipulation rather than technical exploits.",
        keyPoints: [
          "Phishing: Fraudulent emails pretending to be legitimate (banks, Google, Amazon) to steal credentials",
          "Spear Phishing: Targeted phishing — personalized to specific individual/organization",
          "Smishing: Phishing via SMS/text messages",
          "Wishishing: Voice calls tricking users into calling premium/fake numbers or enabling Wi-Fi calling",
          "Vishing: Voice phishing via phone calls",
          "Pretexting: Creating fake scenario to get info (pretending to be IT support)",
          "Baiting: Offering something enticing (free USB, download) that contains malware",
          "Tailgating/Piggybacking: Following someone into restricted area",
          "Quid Pro Quo: Offering something in exchange for info",
          "Watering Hole: Compromising websites the target visits"
        ],
        examples: ["Phishing: 'Your account will be closed' email from fake bank", "Spear Phishing: CEO email asking for wire transfer", "Smishing: 'Package delivery failed' SMS link", "Baiting: 'Free movie' USB found in parking lot"],
        comparisons: [
          {
            title: "Phishing Types Comparison",
            rows: [
              { label: "Medium", values: ["Email", "Email", "SMS/Text", "Voice Call", "Website"] },
              { label: "Target", values: ["Anyone", "Specific person/org", "Mobile users", "Phone users", "Visitors"] },
              { label: "Personalized", values: ["No", "Yes (high)", "Low", "Medium", "No"] },
              { label: "Goal", values: ["Credentials", "Sensitive data", "OTP/Info", "Money/Calls", "Malware/Info"] },
              { label: "Detection", values: ["Spam filters", "URL analysis", "Link checking", "Number verification", "SSL check"] }
            ]
          }
        ]
      },
      {
        id: "malware-ransomware",
        title: "Malware, Ransomware & Advanced Attacks",
        content: "Different types of malicious software and advanced attack techniques.",
        keyPoints: [
          "Malware: Umbrella term for malicious software (virus, worm, trojan, spyware, ransomware, rootkit, adware)",
          "Ransomware: Encrypts files, demands payment (Ransomware-as-a-Service: REvil, Conti, LockBit)",
          "Zero-Day: Exploit for unknown vulnerability — no patch exists yet",
          "Zero-Click: Exploit that requires NO user interaction (target clicks nothing)",
          "Ponzi Scheme: Fraudulent investment scheme — pays old investors with new money",
          "Cybercriminal Modus Operandi: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions on Targets"
        ],
        examples: ["Malware: WannaCry (2017) — affected 200K+ computers", "Zero-Day: NSA EternalBlue exploit used in WannaCry", "Zero-Click: Pegasus spyware via iMessage", "RaaS: LockBit 3.0 — triple extortion"],
        diagram: "ANATOMY OF AN ATTACK: 1. Reconnaissance (info gathering) → 2. Weaponization (create exploit) → 3. Delivery (email, USB, web) → 4. Exploitation (trigger vulnerability) → 5. Installation (malware planted) → 6. C2 (command & control connection) → 7. Actions (data theft, encryption, damage)"
      },
      {
        id: "wireless-attacks",
        title: "Wireless Attacks",
        content: "Attacks targeting wireless networks and devices.",
        keyPoints: [
          "Evil Twin: Fake WiFi AP with same name as legitimate one",
          "War Driving: Driving around scanning for vulnerable wireless networks",
          "Rogue AP: Unauthorized access point connected to network",
          "War Chalking: Marking locations with WiFi vulnerabilities",
          "Deauth Attack: Disconnecting users from WiFi to force reconnection",
          "WEP Cracking: Breaking outdated wireless encryption",
          "KRACK: Key Reinstallation Attack on WPA2",
          "Bluetooth Attacks: Bluesnarfing, Bluejacking, Bluesmack"
        ],
        examples: ["Evil Twin: 'CoffeeShop_Free' fake AP stealing credentials", "War Driving: Finding open networks in parking lots", "Deauth: Disconnecting victim to capture handshake"]
      }
    ]
  },
  {
    id: "tools-recon",
    title: "Reconnaissance & Sniffing Tools",
    unit: 2,
    icon: "🛠️",
    color: "from-blue-500 to-cyan-500",
    subTopics: [
      {
        id: "network-tools",
        title: "Network Tools & Techniques",
        content: "Essential tools used for network reconnaissance, packet sniffing, and vulnerability assessment.",
        keyPoints: [
          "Nmap (Network Mapper): Port scanning, OS detection, service enumeration, script scanning — most used recon tool",
          "Wireshark: Packet analyzer — captures and inspects network traffic in real-time",
          "tcpdump: Command-line packet analyzer — Linux/Unix networking debugging",
          "VirusTotal: Online service — scans files/URLs with 70+ antivirus engines",
          "Whois: Query database for domain registration info (owner, registrar, dates)",
          "IP Tracing: Finding geographical location and ISP of an IP address",
          "IP Location: Geolocation mapping of IP addresses"
        ],
        comparisons: [
          {
            title: "Tools Comparison",
            rows: [
              { label: "Type", values: ["Network Scanner", "Packet Sniffer", "CLI Sniffer", "Virus Scanner", "WHOIS Lookup", "IP Locator"] },
              { label: "Tool", values: ["Nmap", "Wireshark", "tcpdump", "VirusTotal", "whois command", "IP2Location"] },
              { label: "Use Case", values: ["Find open ports & hosts", "Analyze traffic", "Quick packet capture", "Scan files/URLs", "Domain info", "Find IP location"] },
              { label: "Platform", values: ["Windows/Linux/Mac", "Windows/Linux/Mac", "Linux/Mac only", "Web-based", "Linux/Mac", "Web/API"] },
              { label: "Output", values: ["Port list, OS, services", "Packet details", "Packet summary", "Scan results", "Registration data", "Geolocation"] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "personal-security",
    title: "Personal Security Measures",
    unit: 2,
    icon: "🔒",
    color: "from-green-500 to-emerald-500",
    subTopics: [
      {
        id: "mobile-security",
        title: "Mobile Phone Security",
        content: "Protecting smartphones from malware, unauthorized access, and data theft.",
        keyPoints: [
          "Set strong PIN/biometric lock (fingerprint, face recognition)",
          "Review app permissions — revoke unnecessary access (camera, microphone, contacts)",
          "Only install genuine apps from official stores (Play Store, App Store)",
          "Enable Find My Device / Locate My Phone",
          "Keep OS and apps updated regularly",
          "Use app lock for sensitive apps (banking, messages)",
          "Disable automatic Wi-Fi/Bluetooth connection",
          "Enable SIM card PIN",
          "Encrypt device storage",
          "Use secure browsing (HTTPS-only mode)"
        ],
        examples: ["Revoke camera permission for flashlight app", "Enable Face ID for banking app", "Install only from Play Store, not APK files"]
      },
      {
        id: "pc-laptop-security",
        title: "PC/Laptop Security",
        content: "Multi-layered security for personal computers.",
        keyPoints: [
          "Multi-level passwords (OS login, BIOS/UEFI password, user account password)",
          "Firewall: Windows Firewall + third-party firewall — block unauthorized connections",
          "Wireless security: WPA3 encryption, disable WPS, change default router password",
          "Drive encryption: BitLocker (Windows), FileVault (Mac), VeraCrypt (cross-platform)",
          "Anti-virus: Windows Defender (built-in) + Malwarebytes (supplementary)",
          "Data backup: 3-2-1 rule (3 copies, 2 media types, 1 offsite)",
          "Patches & updates: Enable automatic updates for OS and software",
          "Disable autorun for USB devices",
          "Use secure browser extensions (uBlock, Privacy Badger)",
          "Regular security audits and log reviews"
        ],
        diagram: "PC SECURITY LAYERS: Physical (BIOS lock) → OS (password, firewall) → Application (AV, updates) → Data (encryption, backup) → Network (WPA3, router security)"
      },
      {
        id: "cyber-hygiene",
        title: "Cyber Hygiene & Digital Transactions",
        content: "Daily practices for staying safe online and secure financial transactions.",
        keyPoints: [
          "Do's: Use strong unique passwords, enable 2FA, verify URLs, check HTTPS, read privacy policies, backup data",
          "Don'ts: Click unknown links, reuse passwords, ignore updates, share OTPs, connect to public WiFi for banking",
          "Secure transactions: UPI (verify payee name), Wallet (use trusted apps), ATM (cover PIN, check skimmers)",
          "E-Banking: Use official apps, verify HTTPS, never share login via email/phone",
          "Credit/Debit Cards: CVV protection, enable transaction alerts, use virtual cards",
          "Reading privacy policies: Check data collection, sharing, retention, rights",
          "Social media protection: Private accounts, limit personal info, review app permissions",
          "CERT-In Guidelines: Report incidents within 6 hours, maintain logs for 180 days, notify within 24 hours"
        ],
        examples: ["UPI: Always verify beneficiary name before confirming", "ATM: Check for skimming devices around card slot", "Privacy Policy: Look for 'We share data with third parties' — red flag"],
        comparisons: [
          {
            title: "Cyber Hygiene Do's vs Don'ts",
            rows: [
              { label: "Category", values: ["Do's ✅", "Don'ts ❌"] },
              { label: "Passwords", values: ["Use unique 12+ char passwords", "Reuse passwords across sites"] },
              { label: "Updates", values: ["Enable automatic updates", "Ignore security patches"] },
              { label: "Links", values: ["Verify URL before clicking", "Click suspicious links"] },
              { label: "WiFi", values: ["Use VPN on public WiFi", "Do banking on public WiFi"] },
              { label: "Attachments", values: ["Scan before opening", "Open unknown attachments"] },
              { label: "2FA", values: ["Enable on all accounts", "Skip 2FA setup"] },
              { label: "Backup", values: ["Regular backups (3-2-1 rule)", "No backup strategy"] },
              { label: "OTP", values: ["Never share OTP", "Share OTP with 'support'"] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "cyber-laws",
    title: "Cyber Laws & Regulations",
    unit: 3,
    icon: "⚖️",
    color: "from-purple-500 to-indigo-500",
    subTopics: [
      {
        id: "it-act-2000",
        title: "Indian IT Act 2000 & Amendments",
        content: "The primary cyber law in India. IT Act 2000 with 2008 amendments is the legal backbone.",
        keyPoints: [
          "IT Act 2000: First law to give legal recognition to electronic commerce and digital signatures",
          "IT Act 2008 Amendment: Added more cyber crimes, created CERT-In, data protection provisions",
          "Section 43: Penalty for damage to computer systems (up to 1 crore rupees)",
          "Section 43A: Compensation for failure to protect personal data",
          "Section 66: Computer-related offences (hacking — up to 3 years + fine)",
          "Section 66A: Struck down by Supreme Court (Shreya Singhal case, 2015) — was for offensive messages",
          "Section 66B: Punishment for receiving stolen computer resource (up to 1 year)",
          "Section 66C: Identity theft (up to 3 years)",
          "Section 66D: Cheating by personation using computer resource (up to 3 years)",
          "Section 66E: Violation of privacy (up to 3 years)",
          "Section 66F: Cyber terrorism (up to life imprisonment)",
          "Section 67: Publishing obscene material (up to 5 years)",
          "Section 67A: Publishing sexually explicit material (up to 7 years)",
          "Section 68: Power to issue directions",
          "Section 69: Power to intercept/monitor",
          "Section 79: Safe harbor for intermediaries (conditions: no initiation, no selection, expeditious removal)"
        ],
        examples: ["Sec 66: Hacker defaces website — 3 years jail", "Sec 66C: Someone uses your Aadhaar to open bank account", "Sec 66F: Hacking defense systems — life imprisonment", "Sec 79: Google safe harbor if they remove content quickly"]
      },
      {
        id: "other-laws",
        title: "National Cyber Policy, RBI & DPDPA",
        content: "Supporting regulations and recent cyber laws in India.",
        keyPoints: [
          "National Cyber Security Policy 2013: Create DSC, protect critical infrastructure, develop cybersecurity workforce",
          "RBI Guidelines (Digital Payments): Customer protection in unauthorized transactions, zero liability for customer if bank at fault",
          "DPDPA 2023 (Digital Personal Data Protection Act): Major data protection law — Data Fiduciary (who decides purpose), Data Principal (data subject), Consent Manager, Data Protection Board",
          "DPDPA Key Provisions: Purpose limitation, data minimization, consent withdrawal, right to erasure, breach notification within 72 hours",
          "UN Convention: Budapest Convention — international cooperation on cybercrime, evidence sharing"
        ],
        examples: ["DPDPA: Company must delete your data if you request", "RBI: Bank liable if unauthorized UPI transaction", "Budapest: Countries share cybercrime evidence"]
      }
    ]
  },
  {
    id: "cyber-domains",
    title: "Domains of Cyber Security",
    unit: 3,
    icon: "🌐",
    color: "from-teal-500 to-blue-500",
    subTopics: [
      {
        id: "soc",
        title: "Security Operations Centre (SOC)",
        content: "The central unit that deals with security incidents. SOC is the brain of organizational security.",
        keyPoints: [
          "SOC: Centralized department that uses technology and processes to detect, analyze, respond to cybersecurity threats",
          "Component 1 — Network Security: Monitors network traffic, firewalls, IDS/IPS, detects anomalies",
          "Component 2 — Incident Response: Process for handling security breaches (detection → containment → eradication → recovery → lessons learned)",
          "Component 3 — Threat Intelligence: Gathering and analyzing info about threats (actors, TTPs, IOCs)",
          "Component 4 — Endpoint Detection & Response (EDR): Monitors endpoints (laptops, servers, mobile) for threats and responds automatically",
          "SOC Tier 1: Analysts handle initial alerts and triage",
          "SOC Tier 2: Senior analysts investigate complex incidents",
          "SOC Tier 3: Threat hunters and malware analysts",
          "SIEM: Security Information & Event Management — central log aggregation tool used by SOC"
        ],
        diagram: "SOC ARCHITECTURE: Data Sources → SIEM → SOC Analysts (T1 → T2 → T3) → Incident Response + Threat Intel + EDR → Dashboard + Reporting"
      },
      {
        id: "advanced-topics",
        title: "Blockchain, DevSecOps, AI & VAPT",
        content: "Modern security domains and emerging technologies.",
        keyPoints: [
          "Blockchain Security: Decentralized ledger — immutable, transparent. Applications: secure transactions, smart contracts, supply chain tracking. Vulnerabilities: 51% attack, smart contract bugs, wallet theft",
          "Malware Analysis: Studying malware to understand its behavior. Static analysis (no execution) vs Dynamic analysis (sandbox execution). Importance: Create signatures, understand IOCs, improve defenses",
          "VAPT (Vulnerability Assessment + Penetration Testing): VA = automated scanning for known vulnerabilities. PT = ethical hacking to exploit weaknesses. Process: Recon → Scan → Exploit → Report",
          "Security Compliance: Following standards/frameworks (ISO 27001, NIST, PCI DSS, GDPR). Role: Ensures organizations meet security requirements, regular audits, certification",
          "Critical Infrastructure Security: Protecting power grids, water, transport, banking, healthcare. SCADA/ICS security. NIST CSF framework",
          "DevSecOps: Integrating security into DevOps pipeline. Shift-left security (security early in development). Tools: SAST, DAST, SCA, CI/CD security gates",
          "AI in Security: Threat detection with ML, behavioral analysis, automated response, phishing detection, anomaly detection. AI-powered attacks too — deepfakes, automated hacking",
          "Recent Advancements: Zero Trust Architecture, Quantum-safe cryptography, AI-driven threat hunting, Bug bounty programs, Security automation"
        ],
        examples: ["Blockchain: Bitcoin transactions immutable", "VAPT: Pen tester finds SQL injection in web app", "DevSecOps: Security scan in GitHub Actions pipeline", "AI Security: ML detects anomalous login patterns"]
      }
    ]
  }
];

export const flashcardsData = [
  { question: "What are the 3 components of CIA triad?", answer: "Confidentiality (data only accessible to authorized), Integrity (data is accurate/untampered), Availability (systems accessible when needed)" },
  { question: "What is AAA model?", answer: "Authentication (verify identity), Authorization (grant permissions), Accounting (track actions)" },
  { question: "What is the difference between phishing and spear phishing?", answer: "Phishing = generic emails to many people. Spear Phishing = targeted, personalized emails to specific individuals/orgs" },
  { question: "What is smishing?", answer: "Phishing via SMS/text messages. E.g., 'Package delivery failed' with malicious link" },
  { question: "What is wishishing?", answer: "Voice phishing via phone calls tricking users into calling premium/fake numbers or enabling Wi-Fi calling" },
  { question: "What is zero-day attack?", answer: "Attack exploiting a vulnerability that developers don't know about yet — no patch exists. Named because developer has 0 days to fix" },
  { question: "What is zero-click attack?", answer: "Attack requiring NO user interaction. Target doesn't need to click anything. E.g., Pegasus spyware via iMessage" },
  { question: "What are the 7 phases of attack anatomy?", answer: "1. Reconnaissance 2. Weaponization 3. Delivery 4. Exploitation 5. Installation 6. Command & Control 7. Actions on Targets" },
  { question: "What is nmap used for?", answer: "Network scanning — finds open ports, running services, OS detection, vulnerability scanning" },
  { question: "What is Wireshark used for?", answer: "Packet analysis — captures and inspects network traffic in real-time to diagnose issues or detect attacks" },
  { question: "What is the 3-2-1 backup rule?", answer: "3 copies of data, 2 different storage media, 1 copy offsite (cloud)" },
  { question: "What is WPA3?", answer: "Latest WiFi security protocol. Stronger encryption than WPA2, protects against brute-force attacks" },
  { question: "What is CERT-In?", answer: "Indian Computer Emergency Response Team. National nodal agency for cybersecurity incidents. Reports within 6 hours, logs for 180 days" },
  { question: "What is IT Act Section 66?", answer: "Computer-related offences — hacking punishable with up to 3 years imprisonment + fine" },
  { question: "What happened to IT Act Section 66A?", answer: "Struck down by Supreme Court in Shreya Singhal case (2015) — violates Article 19(1)(a) freedom of speech" },
  { question: "What is DPDPA 2023?", answer: "Digital Personal Data Protection Act — gives individuals rights over their data, requires consent, mandates breach notification within 72 hours" },
  { question: "What are the 4 SOC components?", answer: "Network Security, Incident Response, Threat Intelligence, Endpoint Detection & Response (EDR)" },
  { question: "What is DevSecOps?", answer: "Integrating security into DevOps pipeline. 'Shift-left' — security from early development. Tools: SAST, DAST, CI/CD gates" },
  { question: "What is VAPT?", answer: "Vulnerability Assessment (automated scanning) + Penetration Testing (ethical hacking). Process: Recon → Scan → Exploit → Report" },
  { question: "What is blockchain security?", answer: "Decentralized immutable ledger. Applications: secure transactions, smart contracts. Vulnerabilities: 51% attack, smart contract bugs" },
  { question: "What is malware analysis?", answer: "Studying malware behavior. Static analysis (no execution) vs Dynamic analysis (sandbox). Creates signatures and IOC lists" },
  { question: "What is an Evil Twin attack?", answer: "Fake WiFi access point with same name as legitimate one. Users connect thinking it's real, attacker intercepts all traffic" },
  { question: "What is war driving?", answer: "Driving around scanning for vulnerable wireless networks. Maps open/weakly-secured WiFi locations" },
  { question: "What is social engineering pretexting?", answer: "Creating a fake scenario/story to manipulate someone into revealing info. E.g., pretending to be IT support calling user" },
  { question: "What is the difference between threat and vulnerability?", answer: "Threat = potential danger that can cause harm. Vulnerability = weakness that can be exploited. Threat exploits vulnerability." },
  { question: "What are CERT-In guidelines?", answer: "Report incidents within 6 hours, maintain logs for 180 days, notify within 24 hours, assign incident IDs, post incident reports" },
  { question: "What is zero-trust architecture?", answer: "Never trust, always verify. Every access request is authenticated and authorized regardless of location. No implicit trust inside network" },
  { question: "What is SIEM?", answer: "Security Information & Event Management. Central tool that aggregates logs from all systems, detects threats, generates alerts" },
  { question: "What is the difference between VA and PT?", answer: "Vulnerability Assessment = automated scanning to find known vulnerabilities. Penetration Testing = manual ethical hacking to exploit weaknesses" },
  { question: "What is RBI's stance on unauthorized transactions?", answer: "Zero liability for customers — if unauthorized transaction occurs due to bank's failure, bank bears the loss. Customer not liable." }
];

export const practiceQuestions = [
  { marks: 10, question: "Explain the CIA triad and AAA model with examples." },
  { marks: 10, question: "Describe the anatomy of a cyber attack with a diagram." },
  { marks: 10, question: "Compare and contrast different types of phishing attacks." },
  { marks: 5, question: "What are zero-day and zero-click attacks? Give examples." },
  { marks: 10, question: "Explain various wireless attacks and their prevention." },
  { marks: 10, question: "Describe mobile phone security measures for safeguarding individual data." },
  { marks: 5, question: "What are CERT-In guidelines? Why are they important?" },
  { marks: 10, question: "Explain the key provisions of IT Act 2000 with amendments." },
  { marks: 10, question: "Discuss the Digital Personal Data Protection Act (DPDPA) 2023." },
  { marks: 5, question: "What is a SOC? What are its components?" },
  { marks: 10, question: "Explain DevSecOps and its significance in modern development." },
  { marks: 10, question: "Describe the role of AI in cybersecurity." },
  { marks: 5, question: "What is VAPT? How is it different from security auditing?" },
  { marks: 10, question: "Explain blockchain and its security applications." },
  { marks: 10, question: "Describe personal computer security with multiple layers." },
  { marks: 5, question: "What is malware analysis and why is it important?" },
  { marks: 10, question: "Compare nmap, Wireshark, tcpdump and their use cases." },
  { marks: 5, question: "What are the key points of National Cyber Security Policy 2013?" },
  { marks: 10, question: "Discuss cyber hygiene with do's and don'ts of the internet." },
  { marks: 10, question: "Explain critical infrastructure security and its challenges." }
];
