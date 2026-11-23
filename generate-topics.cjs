const fs = require('fs');

const topicsData = {
  attacks: [
    {
      id: 'cia-aaa',
      title: 'CIA & AAA Models',
      explanation: 'The CIA triad is the foundation of all cybersecurity. **Confidentiality** means only authorized people can access data — achieved through encryption and access controls. Think of it like a bank vault: only tellers with the right key can access your money. **Integrity** means data hasn\'t been tampered with — like checking a seal on a medicine bottle. **Availability** means systems work when needed — like ATMs being operational 24/7. The AAA model handles access: **Authentication** verifies WHO you are (password, fingerprint). **Authorization** defines WHAT you can do (can view but not delete). **Accounting** tracks WHAT you did (logs of every action).',
      keyPoints: ['Confidentiality = encryption, access controls', 'Integrity = hashing, digital signatures', 'Availability = backups, redundancy', 'Authentication = passwords, biometrics, 2FA', 'Authorization = RBAC, ACLs, least privilege', 'Accounting = logging, audit trails'],
      examples: ['Confidentiality: Encrypted email', 'Integrity: SHA-256 hash verification', 'Availability: Cloud auto-scaling'],
      diagram: 'CIA TRIAD: Confidentiality (top), Integrity (bottom-left), Availability (bottom-right). All three must hold for security.',
      image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=600&h=400&fit=crop'
    },
    {
      id: 'threat-vulnerability-attack',
      title: 'Threat vs Vulnerability vs Attack',
      explanation: 'These three terms are often confused. A **Threat** is any potential danger — like a burglar. It could be a hacker, malware, or natural disaster. A **Vulnerability** is a weakness in defenses — like an unlocked window. In tech: unpatched software, weak passwords. An **Attack Vector** is HOW the threat exploits the vulnerability — the path through the unlocked window. **Risk = Threat × Vulnerability × Impact**. The **Attack Surface** is the total sum of all vulnerabilities an attacker can reach. **Threat Actors** include hacktivists, cybercriminals, nation-states, and insiders.',
      keyPoints: ['Threat = potential danger (hacker, malware, disaster)', 'Vulnerability = weakness (unpatched software, weak password)', 'Attack Vector = method to exploit (email, network, USB)', 'Risk = Threat × Vulnerability × Impact', 'Attack Surface = all reachable vulnerabilities', 'Threat Actor = person/group conducting attack'],
      examples: ['Threat: Ransomware gang', 'Vulnerability: Unpatched Windows server', 'Vector: Phishing email link'],
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop'
    },
    {
      id: 'social-engineering',
      title: 'Social Engineering & Phishing',
      explanation: 'Social engineering manipulates people instead of computers. Instead of hacking a system, hackers hack the human — the weakest link. **Phishing** = fraudulent emails pretending to be from legitimate companies (banks, Google). They create urgency and ask you to click fake login links. **Spear Phishing** = targeted phishing researched specifically for you — knowing your name, company, recent activities. **Smishing** = phishing via SMS texts. **Wishishing** = voice calls or Wi-Fi tricks. **Pretexting** = creating fake scenarios. **Baiting** = offering something enticing with malware. **Tailgating** = following someone into restricted areas.',
      keyPoints: ['Phishing = fraudulent emails', 'Spear Phishing = targeted, personalized', 'Smishing = via SMS/text', 'Wishishing = voice/Wi-Fi based', 'Pretexting = fake scenario', 'Baiting = enticing offers with malware', 'Tailgating = physical access following'],
      examples: ['Phishing: "Account will be closed" fake bank email', 'Spear Phishing: Fake CEO asking for wire transfer', 'Smishing: "Package delivery failed" SMS', 'Baiting: Free USB in parking lot with malware'],
      image: 'https://images.unsplash.com/photo-1563986768609-322da1357df6?w=600&h=400&fit=crop'
    },
    {
      id: 'malware-advanced',
      title: 'Malware, Ransomware & Advanced Attacks',
      explanation: '**Malware** (malicious software) includes viruses, worms, trojans, spyware, ransomware, and rootkits. **Ransomware** encrypts files and demands payment. Modern ransomware operates as RaaS (Ransomware-as-a-Service) — criminals rent REvil or LockBit without coding. They use "triple extortion": encrypt files, threaten to leak data, and DDoS the victim. A **Zero-Day** attack exploits unknown vulnerabilities — no patch exists. Called "zero-day" because developers had zero days to fix it. **Zero-Click** is even worse: the exploit works without ANY user interaction. Pegasus spyware uses zero-click exploits via iMessage.',
      keyPoints: ['Malware = virus, worm, trojan, spyware, ransomware', 'Ransomware = encrypts files, demands payment (RaaS model)', 'Zero-Day = unknown vulnerability exploit (no patch)', 'Zero-Click = no user interaction needed', 'Ponzi Scheme = fraud: pays with new investors\' money', 'Cybercriminal MO: Recon → Weaponize → Deliver → Exploit → Install → C2'],
      examples: ['WannaCry (2017) affected 200K+ computers', 'Pegasus spyware via iMessage zero-click', 'LockBit 3.0: triple extortion attack', 'EternalBlue: Zero-Day used in WannaCry'],
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop'
    },
    {
      id: 'wireless-attacks',
      title: 'Wireless Attacks',
      explanation: 'Wireless networks are inherently vulnerable because data travels through air — anyone nearby can intercept it. **Evil Twin** = fake WiFi with same name as legitimate one. Users connect, attacker intercepts ALL traffic. **War Driving** = driving around scanning for WiFi networks. **Rogue AP** = unauthorized access point on your network. **Deauth Attack** = fake disconnect signals forcing reconnection. **WEP Cracking** = breaking old broken encryption. **KRACK** attacks WPA2. Bluetooth: **Bluesnarfing** (steal data), **Bluejacking** (spam messages), **Bluesmack** (crash device).',
      keyPoints: ['Evil Twin = fake WiFi AP, intercepts traffic', 'War Driving = scanning networks while driving', 'Rogue AP = unauthorized access point', 'Deauth = forces reconnection to attacker', 'WEP Cracking = breaking old encryption', 'KRACK = WPA2 handshake exploit'],
      examples: ['Evil Twin: Fake "CoffeeShop_Free" stealing credentials', 'War Driving: Finding open networks in parking lots', 'Deauth: Disconnecting victim to capture handshake'],
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop'
    },
    {
      id: 'tools-recon',
      title: 'Network Reconnaissance & Sniffing Tools',
      explanation: 'These tools are used by both attackers and defenders. **Nmap** (Network Mapper) is the #1 network scanning tool — discovers hosts, open ports, running services, and OS. **Wireshark** captures and analyzes network packets in real-time — like a wiretap for computers. **tcpdump** is the command-line version (Linux/Mac). **VirusTotal** scans files/URLs with 70+ antivirus engines. **Whois** looks up domain registration info. **IP Tracing/Location** maps IP addresses to geographic locations and ISPs.',
      keyPoints: ['Nmap = port scanning, OS detection', 'Wireshark = packet capture and analysis', 'tcpdump = CLI packet analyzer', 'VirusTotal = 70+ AV engine scanning', 'Whois = domain registration lookup', 'IP Tracing = geolocation mapping'],
      examples: ['Nmap: nmap -sV target.com', 'Wireshark: Capturing HTTP traffic', 'VirusTotal: Scanning suspicious PDF', 'Whois: Looking up phishing domain'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'
    },
    {
      id: 'mobile-security',
      title: 'Mobile Phone Security',
      explanation: 'Your phone is a computer that stores bank details, messages, and location data. **Set a strong lock** using biometrics or long PIN — avoid pattern locks (predictable). **Review app permissions** — does a flashlight need your contacts? **Only install from official stores** — sideloaded APKs are #1 malware source. **Enable Find My Device** for remote wipe. **Keep updated** for security patches. **Use app locks** for banking apps. **Disable auto-connect** for WiFi/Bluetooth. **Encrypt storage** so stolen phones can\'t be read.',
      keyPoints: ['Strong PIN/biometric lock (avoid patterns)', 'Review app permissions carefully', 'Only official app stores (Play Store, App Store)', 'Enable Find My Device', 'Keep OS/apps updated', 'Use app locks for sensitive apps', 'Disable auto WiFi/Bluetooth connect', 'Encrypt device storage', 'Enable SIM card PIN'],
      examples: ['Revoke camera permission for flashlight app', 'Enable Face ID for banking app', 'Never sideload APK files'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop'
    },
    {
      id: 'pc-security',
      title: 'PC/Laptop Security',
      explanation: 'Multi-layered defense is essential. **BIOS/UEFI password** prevents boot-from-USB attacks. **Multi-level passwords**: BIOS, OS, user account, screen saver. **Firewall** blocks unauthorized connections. **Wireless**: WPA3 encryption, change default router password, disable WPS. **Drive encryption**: BitLocker (Windows), FileVault (Mac), VeraCrypt. **Anti-virus**: Windows Defender is excellent now, add Malwarebytes for extra protection. **Data backup**: 3-2-1 rule (3 copies, 2 media, 1 offsite). **Patches/updates**: most breaches exploit known vulnerabilities. **Disable autorun** for USB drives.',
      keyPoints: ['Multi-level: BIOS, OS, user passwords', 'Firewall: block unauthorized connections', 'Wireless: WPA3, change router password', 'Drive encryption: BitLocker, FileVault', 'Anti-virus: Defender + Malwarebytes', 'Backup: 3-2-1 rule', 'Patches: enable automatic updates', 'Disable USB autorun'],
      examples: ['BitLocker encrypts entire drive', 'Windows Firewall blocks unauthorized access', '3-2-1 backup on external drive + cloud'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd453c0bdb?w=600&h=400&fit=crop'
    },
    {
      id: 'cyber-hygiene',
      title: 'Cyber Hygiene & Digital Transactions',
      explanation: 'Cyber hygiene = small daily habits preventing big problems. **Do\'s**: strong unique passwords, enable 2FA, verify URLs, check HTTPS, backup data. **Don\'ts**: reuse passwords, ignore updates, click suspicious links, use public WiFi for banking, share OTPs. **UPI**: verify beneficiary name before confirming. **ATM**: check for skimmers, cover PIN. **E-Banking**: use official apps only. **Cards**: enable transaction alerts. **Privacy policies**: watch for "we share data with third parties." **Social media**: private accounts, limit personal info. **CERT-In**: report incidents within 6 hours, maintain logs for 180 days.',
      keyPoints: ['Do\'s: strong passwords, 2FA, verify URLs, HTTPS', 'Don\'ts: reuse passwords, click unknown links, ignore updates', 'UPI: verify beneficiary name before confirming', 'ATM: check for skimmers, cover PIN pad', 'E-Banking: official apps, never share credentials', 'Cards: transaction alerts, virtual cards', 'Privacy: check data sharing clauses', 'Social media: private, limit personal info', 'CERT-In: report within 6 hours'],
      examples: ['UPI: Always verify beneficiary name', 'ATM: Check skimming devices', 'Privacy: "We share data" = red flag'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
    },
    {
      id: 'it-act-2000',
      title: 'Indian IT Act 2000 & Amendments',
      explanation: 'IT Act 2000 is India\'s primary cyber law. Amended in 2008 after Mumbai attacks. **Sec 43**: Damage to computer systems (up to 1 crore). **Sec 43A**: Compensation for data protection failure. **Sec 66**: Hacking (up to 3 years). **Sec 66A**: STRUCK DOWN by Supreme Court (Shreya Singhal case, 2015). **Sec 66B**: Receiving stolen resources (up to 1 year). **Sec 66C**: Identity theft (up to 3 years). **Sec 66D**: Cheating by personation (up to 3 years). **Sec 66E**: Privacy violation (up to 3 years). **Sec 66F**: Cyber terrorism (up to life imprisonment). **Sec 67**: Obscene material (up to 5 years). **Sec 67A**: Sexually explicit material (up to 7 years). **Sec 79**: Safe harbor for intermediaries.',
      keyPoints: ['IT Act 2000 = primary cyber law', 'Sec 43 = computer damage (up to 1 crore)', 'Sec 66 = hacking (up to 3 years)', 'Sec 66A = STRUCK DOWN (2015)', 'Sec 66C = identity theft', 'Sec 66D = cheating by personation', 'Sec 66E = privacy violation', 'Sec 66F = cyber terrorism (life imprisonment)', 'Sec 67 = obscene material', 'Sec 79 = safe harbor for intermediaries'],
      examples: ['Sec 66: Hacker defaces website', 'Sec 66C: Using someone\'s Aadhaar', 'Sec 66F: Hacking defense systems', 'Sec 79: Google safe harbor'],
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop'
    },
    {
      id: 'other-laws',
      title: 'National Cyber Policy, RBI & DPDPA',
      explanation: '**National Cyber Security Policy 2013** = protect infrastructure, develop workforce. **RBI Guidelines**: Zero Liability for customers in unauthorized transactions — bank pays, not customer. Applies to UPI, debit/credit cards. **DPDPA 2023**: India\'s comprehensive data protection law. **Data Fiduciary** = entity collecting data. **Data Principal** = individual (you). Requires explicit consent, gives rights to access/correct/delete data, mandates breach notification within 72 hours. **Budapest Convention** = international cybercrime cooperation treaty.',
      keyPoints: ['Cyber Policy 2013 = protect infrastructure', 'RBI Zero Liability = bank pays for unauthorized transactions', 'DPDPA 2023 = data protection law', 'Data Fiduciary = entity collecting data', 'Data Principal = data subject', 'Breach notification within 72 hours', 'Rights: access, correct, erase, nominate'],
      examples: ['DPDPA: Delete data on request', 'RBI: Bank liable for unauthorized UPI', 'Budapest: International evidence sharing'],
      image: 'https://images.unsplash.com/photo-1521791055366-0d5538721453?w=600&h=400&fit=crop'
    },
    {
      id: 'soc',
      title: 'Security Operations Centre (SOC)',
      explanation: 'A SOC is the centralized "mission control" for cybersecurity — analysts monitoring systems 24/7, detecting threats, and responding to incidents. Four key components: **Network Security** monitors traffic, firewalls, IDS/IPS for anomalies. **Incident Response** follows NIST framework: Detection → Containment → Eradication → Recovery → Lessons Learned. **Threat Intelligence** gathers info about attackers, their tactics and tools. **EDR** (Endpoint Detection & Response) monitors all devices and can auto-isolate infected ones. Modern SOCs use **SIEM** tools that aggregate logs and detect anomalies.',
      keyPoints: ['SOC = central security monitoring unit', 'Network Security = monitor traffic, firewalls', 'Incident Response = detect, contain, eradicate, recover', 'Threat Intelligence = gather attacker info', 'EDR = endpoint monitoring and response', 'SIEM = log aggregation and analysis'],
      examples: ['SOC detects unusual foreign login', 'SIEM alerts on failed logins', 'EDR auto-isolates infected laptop'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    {
      id: 'advanced-topics',
      title: 'Blockchain, DevSecOps, AI & VAPT',
      explanation: '**Blockchain**: Decentralized immutable ledger. Applications: finance, smart contracts, supply chain. Vulnerabilities: 51% attack, smart contract bugs. **DevSecOps**: Security integrated into DevOps pipeline ("shift left"). Tools: SAST, DAST, SCA in CI/CD. **VAPT**: Vulnerability Assessment (automated scanning) + Penetration Testing (ethical hacking). **AI in Security**: ML detects anomalies, automates response. Also powers deepfakes and automated attacks. **Malware Analysis**: Static (no execution) vs Dynamic (sandbox). Creates signatures and IOC lists.',
      keyPoints: ['Blockchain = immutable ledger (finance, supply chain)', 'DevSecOps = security in DevOps (shift-left)', 'VAPT = scan + ethical hacking', 'AI = ML detection + automated response', 'Malware Analysis = static vs dynamic'],
      examples: ['Bitcoin: immutable transactions', 'DevSecOps: Security scan in GitHub Actions', 'VAPT: Pen test finds SQL injection'],
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop'
    }
  ]
};

fs.writeFileSync('src/data/topics.json', JSON.stringify(topicsData, null, 2));
console.log('Generated', topicsData.attacks.length, 'subtopics with detailed explanations and images');
