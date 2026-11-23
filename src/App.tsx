import { useState, useEffect } from 'react';
import { FlashcardComponent } from './components/FlashcardComponent';
import type { SubTopic } from './data/topics';

type Tab = 'study' | 'flashcards' | 'questions' | 'plan';
interface Topic { id: string; title: string; unit: number; icon: string; color: string; subTopics: SubTopic[] }

const topics: Topic[] = [
  { id: 'attacks', title: 'Cyber Attacks', unit: 2, icon: '🎯', color: 'from-red-500 to-orange-500', subTopics: [] },
  { id: 'tools', title: 'Tools & Recon', unit: 2, icon: '🛠️', color: 'from-blue-500 to-cyan-500', subTopics: [] },
  { id: 'personal', title: 'Personal Security', unit: 2, icon: '🔒', color: 'from-green-500 to-emerald-500', subTopics: [] },
  { id: 'laws', title: 'Cyber Laws', unit: 3, icon: '⚖️', color: 'from-purple-500 to-indigo-500', subTopics: [] },
  { id: 'domains', title: 'Security Domains', unit: 3, icon: '🌐', color: 'from-teal-500 to-blue-500', subTopics: [] },
];

const flashcardsData = [
  { question: 'What are the 3 components of CIA triad?', answer: 'Confidentiality (only authorized access via encryption), Integrity (data untampered via hashing), Availability (systems accessible via backups)' },
  { question: 'What is AAA model in security?', answer: 'Authentication (verify WHO you are), Authorization (WHAT you can do), Accounting (track WHAT you did)' },
  { question: 'Give real-world examples of CIA triad', answer: 'Confidentiality: Encrypted WhatsApp messages. Integrity: Digital signature on PDF. Availability: Cloud server with auto-scaling' },
  { question: 'Why must ALL three CIA elements hold?', answer: 'If one fails, security is broken. E.g., data encrypted (confidential) but server crashed (not available). All three equally important' },
  { question: 'What is phishing? How does it work?', answer: 'Fraudulent emails pretending to be legitimate companies. Creates urgency and asks you to click fake login links to steal credentials' },
  { question: 'How is spear phishing different?', answer: 'Phishing = generic mass emails. Spear phishing = highly targeted, personalized after researching victim on social media' },
  { question: 'What is smishing?', answer: 'Phishing via SMS/text messages. Example: "Your package delivery failed. Click to reschedule." Contains malicious link' },
  { question: 'What is wishishing and vishing?', answer: 'Wishishing = Voice/Wi-Fi based social engineering. Vishing = Voice phishing via phone calls pretending to be bank support' },
  { question: 'What is pretexting?', answer: 'Creating a fake scenario to manipulate someone into revealing info. Example: Calling IT dept pretending to be new employee' },
  { question: 'What is baiting and tailgating?', answer: 'Baiting = Offering something enticing (free USB, download) that contains malware. Tailgating = Following someone through secure door' },
  { question: 'What is a zero-day attack?', answer: 'Attack exploiting a vulnerability devs don\'t know about — no patch exists. Called "zero-day" because zero days to fix it' },
  { question: 'What is zero-click attack? Example?', answer: 'Attack requiring NO user interaction. Famous example: Pegasus spyware exploited iMessage — infected automatically without touching it' },
  { question: 'What are the 7 phases of attack anatomy?', answer: '1. Reconnaissance 2. Weaponization 3. Delivery 4. Exploitation 5. Installation 6. Command & Control 7. Actions on Targets' },
  { question: 'What is cybercriminal modus operandi?', answer: 'Same as anatomy: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions. Understanding helps defenders anticipate next moves' },
  { question: 'Name 6 types of malware', answer: '1. Virus (needs execution) 2. Worm (self-replicating) 3. Trojan (disguised as legitimate) 4. Spyware (secretly monitors) 5. Ransomware (encrypts files) 6. Rootkit (hides deep in system)' },
  { question: 'What is Ransomware-as-a-Service (RaaS)?', answer: 'Rent ransomware instead of building. Examples: REvil, LockBit. Uses "triple extortion": encrypt files, threaten to leak data, DDoS victim' },
  { question: 'What is Evil Twin attack?', answer: 'Fake WiFi access point with same name as legitimate network. Users connect, attacker intercepts ALL traffic including passwords. Defense: Use VPN' },
  { question: 'What is War Driving?', answer: 'Driving around scanning for WiFi networks. Maps which networks are open or weakly secured' },
  { question: 'What is KRACK attack?', answer: 'Key Reinstallation Attack against WPA2. Exploits vulnerability in 4-way handshake. Fix: Update router firmware' },
  { question: 'What does Nmap do?', answer: 'Network Mapper: discovers hosts, scans open ports, detects running services, guesses OS. Key features: SYN scan, OS detection, NSE scripts' },
  { question: 'What is Wireshark?', answer: 'Packet analyzer that captures and inspects every packet flowing through a network interface. Use to debug, detect malicious traffic, analyze attacks' },
  { question: 'What does VirusTotal do?', answer: 'Scans files/URLs against 70+ antivirus engines simultaneously. Also provides behavior analysis and community comments' },
  { question: 'What is Whois lookup used for?', answer: 'Looks up domain registration: owner, registration date, registrar, nameservers. Used in investigations to trace phishing domains' },
  { question: 'What are 5 essential mobile security measures?', answer: '1. Strong PIN or biometric (not pattern) 2. Only official app stores 3. Review permissions 4. Enable Find My Device 5. Keep updated' },
  { question: 'What is the 3-2-1 backup rule?', answer: '3 copies of data, stored on 2 different media types, with 1 copy offsite (cloud). Protects against theft, fire, ransomware' },
  { question: 'CERT-In incident reporting guidelines?', answer: '1. Report within 6 hours 2. Maintain logs for 180 days 3. Notify CERT-In within 24 hours 4. Assign incident IDs 5. Post-incident reports' },
  { question: 'What is SIM swapping attack?', answer: 'Attacker tricks carrier into transferring your number to their SIM. Then receives your OTPs. Protection: Set SIM card PIN' },
  { question: 'What is IT Act 2000?', answer: 'India\'s primary cyber law giving legal recognition to e-commerce. Amended 2008 after Mumbai attacks. Created cybercrime framework' },
  { question: 'IT Act Section 66? Punishment?', answer: 'Computer-related offences — hacking, unauthorized access, data theft. Punishment: Up to 3 years + fine' },
  { question: 'What happened to IT Act Section 66A?', answer: 'Struck down by Supreme Court in Shreya Singhal case (2015) — violated Article 19(1)(a) freedom of speech. Vague and overly broad' },
  { question: 'IT Act Section 66F?', answer: 'Cyber terrorism — most serious offence. Hacking to endanger sovereignty/national security. Punishment: Up to LIFE IMPRISONMENT' },
  { question: 'What is DPDPA 2023? Data Fiduciary?', answer: 'Digital Personal Data Protection Act 2023. Data Fiduciary = entity that decides WHY and HOW to collect data. Must get valid consent' },
  { question: 'DPDPA Data Principal and rights?', answer: 'Data Principal = the individual (YOU). Rights: access, correction, erasure, nomination. Breach notification within 72 hours' },
  { question: 'RBI Zero Liability in digital payments?', answer: 'If unauthorized transaction due to bank\'s failure, BANK bears the loss. Customer not liable. Bank must investigate and reverse' },
  { question: 'What is a SOC?', answer: 'Security Operations Centre — centralized unit monitoring, detecting, analyzing cybersecurity incidents 24/7. Uses SIEM tools' },
  { question: '4 SOC components?', answer: '1. Network Security 2. Incident Response 3. Threat Intelligence 4. Endpoint Detection & Response (EDR)' },
  { question: 'What is SIEM?', answer: 'Security Information & Event Management. Collects logs from ALL systems, correlates events, detects anomalies. Examples: Splunk, ELK Stack' },
  { question: 'NIST Incident Response lifecycle?', answer: '5 phases: 1) Detection & Analysis 2) Containment 3) Eradication 4) Recovery 5) Lessons Learned' },
  { question: 'DevSecOps vs DevOps?', answer: 'DevSecOps = DevOps + Security throughout pipeline. "Shift left" = security from day 1. Traditional DevOps lacks security scans' },
  { question: 'DevSecOps tools?', answer: 'SAST (code scanning), DAST (running app testing), SCA (library checking), CI/CD gates (block deployment if security fails)' },
  { question: 'What is VAPT?', answer: 'Vulnerability Assessment (automated scanning) + Penetration Testing (ethical hacking). Steps: Recon → Scanning → Exploitation → Post-exploitation → Report' },
  { question: 'Blockchain and security applications?', answer: 'Decentralized immutable ledger. Applications: finance, smart contracts, supply chain, digital identity. Security: tamper-proof, no single point of failure' },
  { question: 'Blockchain vulnerabilities?', answer: '1. 51% Attack 2. Smart Contract bugs 3. Wallet theft 4. Mining centralization 5. Phishing targeting crypto' },
  { question: 'What is malware analysis?', answer: 'Static analysis = examine WITHOUT running (safe). Dynamic analysis = run in sandbox (real behavior). Important for creating antivirus signatures' },
  { question: 'How is AI used in cybersecurity?', answer: 'Threat detection, automated response, phishing detection, behavioral analysis, vulnerability prediction. BUT AI also powers attacks: deepfakes, automated hacking' },
  { question: '51% attack on blockchain?', answer: 'Controlling majority of mining hash rate. Can reverse transactions, prevent confirmations. Very hard on Bitcoin, easier on smaller coins' },
  { question: 'Budapest Convention?', answer: 'First international treaty on cybercrime. Framework for harmonizing laws, rapid evidence collection, international cooperation' },
  { question: 'Critical infrastructure security?', answer: 'Protecting power grids, water, transport, banking, healthcare. Uses SCADA/ICS security, NIST CSF, continuous monitoring, air-gapped backups' },
  { question: 'White Hat vs Black Hat vs Grey Hat?', answer: 'White Hat: Ethical hacker (security pro). Black Hat: Malicious hacker (criminal). Grey Hat: No permission but doesn\'t harm — still illegal' },
];

const practiceQuestions = [
  { marks: 10, question: 'Explain the CIA triad and AAA model with examples.' },
  { marks: 10, question: 'Describe the anatomy of a cyber attack with a diagram.' },
  { marks: 10, question: 'Compare and contrast different types of phishing attacks.' },
  { marks: 5, question: 'What are zero-day and zero-click attacks? Give examples.' },
  { marks: 10, question: 'Explain various wireless attacks and their prevention.' },
  { marks: 10, question: 'Describe mobile phone security measures.' },
  { marks: 5, question: 'What are CERT-In guidelines?' },
  { marks: 10, question: 'Explain IT Act 2000 key sections with punishments.' },
  { marks: 10, question: 'Discuss DPDPA 2023 and its key provisions.' },
  { marks: 5, question: 'What is SOC and its components?' },
  { marks: 10, question: 'Explain DevSecOps and its significance.' },
  { marks: 10, question: 'Describe AI in cybersecurity.' },
  { marks: 5, question: 'What is VAPT?' },
  { marks: 10, question: 'Explain blockchain and security applications.' },
  { marks: 10, question: 'Describe PC security with multiple layers.' },
  { marks: 10, question: 'Compare nmap, Wireshark, tcpdump.' },
  { marks: 10, question: 'Discuss cyber hygiene with do\'s and don\'ts.' },
];

const studyPlan = [
  { time: 'Now — 2 hrs', focus: 'Unit 2 — Cyber Attacks Taxonomy', detail: 'Read each attack type, understand differences, draw anatomy diagram', color: 'from-red-500 to-orange-500' },
  { time: '2 — 4 hrs', focus: 'Unit 2 — Personal Security', detail: 'Mobile + PC security, cyber hygiene, digital transactions', color: 'from-blue-500 to-cyan-500' },
  { time: '4 — 5 hrs', focus: 'Break + Unit 2 Revision', detail: 'Flashcards for attacks, tools, CERT-In, personal security', color: 'from-yellow-500 to-amber-500' },
  { time: '5 — 7 hrs', focus: 'Unit 3 — Cyber Laws', detail: 'IT Act sections, DPDPA, RBI guidelines — HIGH WEIGHTAGE', color: 'from-purple-500 to-indigo-500' },
  { time: '7 — 9 hrs', focus: 'Unit 3 — Security Domains', detail: 'SOC, DevSecOps, Blockchain, AI, VAPT, Malware Analysis', color: 'from-green-500 to-emerald-500' },
  { time: '9 — 10 hrs', focus: 'Full Revision', detail: 'All topics rapid-fire recall. Use flashcards.', color: 'from-pink-500 to-rose-500' },
  { time: 'Exam Morning', focus: 'Final Polish', detail: 'CIA/AAA, IT Act sections, CERT-In, tools, top 10', color: 'from-teal-500 to-blue-500' },
];

const heroImages = [
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80',
  'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=1920&q=80',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80',
  'https://images.unsplash.com/photo-1626262995754-83a887f34888?w=1920&q=80',
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('study');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedSubTopic, setSelectedSubTopic] = useState<string | null>(null);
  const [completedTopics] = useState<Set<string>>(() => {
    const s = localStorage.getItem('cs-completed');
    return s ? new Set(JSON.parse(s)) : new Set();
  });
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState<boolean[]>(practiceQuestions.map(() => false));
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => { localStorage.setItem('cs-completed', JSON.stringify([...completedTopics])); }, [completedTopics]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero(h => (h + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (activeTab === 'flashcards') {
        if (e.key === 'ArrowRight') setCurrentFlashcard(i => (i + 1) % flashcardsData.length);
        else if (e.key === 'ArrowLeft') setCurrentFlashcard(i => (i - 1 + flashcardsData.length) % flashcardsData.length);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [activeTab]);

  const totalSubTopics = 48; // Approximate flashcard count as proxy
  const progress = Math.round((completedTopics.size / totalSubTopics) * 100);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-mesh z-0">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 pulse-glow">
                <span className="text-lg">🔒</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-950" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">Cyber Security Study</h1>
              <p className="text-xs text-gray-500">CTBT-ESC-301 • NFSU Tripura</p>
            </div>
          </div>

          {/* Progress */}
          <div className="hidden sm:flex items-center gap-3 glass-panel rounded-xl px-4 py-2">
            <div className="text-right">
              <p className="text-xs text-gray-400">Progress</p>
              <p className="text-sm font-bold text-indigo-400">{progress}%</p>
            </div>
            <div className="w-28 h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner (only on study tab when no topic selected) */}
      {activeTab === 'study' && !selectedTopic && (
        <div className="relative h-[400px] overflow-hidden z-10">
          <div className="absolute inset-0 flex items-center justify-center">
            {heroImages.map((img, i) => (
              <div key={i} className={`absolute inset-0 transition-opacity duration-2000 ${i === currentHero ? 'opacity-100' : 'opacity-0'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/30 via-gray-950/60 to-gray-950" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/30 via-transparent to-purple-950/30" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-panel rounded-full text-sm text-gray-300 mb-4 fade-in-up">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Exam Ready Mode
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 fade-in-up bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Master Cyber Security
            </h2>
            <p className="text-gray-400 max-w-xl text-lg fade-in-up">
              13 topics • 48 flashcards • Practice questions • Study plan
            </p>
            <div className="flex items-center gap-4 mt-6 fade-in-up">
              <button onClick={() => setActiveTab('flashcards')} className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:scale-105">
                Start Flashcards →
              </button>
              <button onClick={() => setActiveTab('plan')} className="px-6 py-3 rounded-xl glass-panel hover:bg-white/10 transition-all font-semibold">
                Study Plan
              </button>
            </div>
          </div>

          {/* Image indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {heroImages.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentHero ? 'w-8 bg-white' : 'w-1.5 bg-white/30'}`} />
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <nav className="glass-header sticky top-[69px] z-40">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 overflow-x-auto py-2">
          {([['study', '📖', 'Study Notes'], ['flashcards', '🃏', 'Flashcards'], ['questions', '✍️', 'Practice'], ['plan', '📅', 'Study Plan']] as [Tab, string, string][]).map(([id, icon, label]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === id ? 'bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30' : 'glass-panel-hover text-gray-400 hover:text-white'}`}>
              <span>{icon}</span>{label}
            </button>
          ))}
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* STUDY TAB */}
        {activeTab === 'study' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-[136px] space-y-4">
                <div className="glass-panel rounded-2xl p-5">
                  <div className="text-center">
                    <div className="text-3xl mb-2 float">📊</div>
                    <p className="text-3xl font-bold gradient-text">{progress}%</p>
                    <p className="text-xs text-gray-500 mt-1">{completedTopics.size} of {totalSubTopics} topics</p>
                  </div>
                </div>

                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-1">Units 2 & 3</h2>
                <div className="space-y-2 stagger">
                  {topics.map(topic => {
                    const done = true; // placeholder
                    return (
                      <div key={topic.id}>
                        <button onClick={() => { setSelectedTopic(topic.id); setSelectedSubTopic(null); }}
                          className={`w-full text-left p-3 rounded-xl transition-all ${selectedTopic === topic.id ? `bg-gradient-to-r ${topic.color} text-white shadow-lg pulse-glow` : 'glass-card glass-panel-hover text-gray-300'}`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2"><span className="text-lg">{topic.icon}</span><span className="font-medium text-sm">{topic.title}</span></div>
                            {done && <span className="text-xs">✅</span>}
                          </div>
                        </button>
                        {selectedTopic === topic.id && (
                          <div className="ml-4 space-y-1 pt-1 slide-in-right">
                            <p className="text-xs text-gray-500 p-2 italic">Load data from topics.json for full content</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-8 xl:col-span-9">
              {!selectedSubTopic ? (
                <div className="flex flex-col items-center justify-center min-h-[50vh] text-center fade-in">
                  <div className="text-6xl mb-6 float">📚</div>
                  <h2 className="text-2xl font-bold mb-3">Select a topic to begin</h2>
                  <p className="text-gray-500 max-w-md mb-6">Choose from the sidebar or pick a topic below.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
                    {topics.map(topic => (
                      <button key={topic.id} onClick={() => setSelectedTopic(topic.id)}
                        className="p-4 rounded-xl glass-panel glass-panel-hover transition-all hover:scale-105 group flex flex-col items-center gap-2 min-h-[100px] justify-center">
                        <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">{topic.icon}</span>
                        <p className="font-medium text-sm">{topic.title}</p>
                        <p className="text-xs text-gray-500">Unit {topic.unit}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="fade-in space-y-6">
                  <div className="glass-panel rounded-2xl p-6 text-center">
                    <p className="text-gray-400">Select a sub-topic from the sidebar for detailed notes</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* FLASHCARDS TAB */}
        {activeTab === 'flashcards' && (
          <div className="pt-4">
            <div className="text-center mb-6 fade-in-up">
              <h2 className="text-2xl font-bold mb-1">🃏 Flashcard Mode</h2>
              <p className="text-gray-500">{flashcardsData.length} cards • Click to flip • Arrow keys to navigate</p>
            </div>
            <FlashcardComponent
              card={flashcardsData[currentFlashcard]}
              index={currentFlashcard}
              total={flashcardsData.length}
              onNext={() => setCurrentFlashcard(i => (i + 1) % flashcardsData.length)}
              onPrev={() => setCurrentFlashcard(i => (i - 1 + flashcardsData.length) % flashcardsData.length)}
            />
          </div>
        )}

        {/* QUESTIONS TAB */}
        {activeTab === 'questions' && (
          <div className="max-w-3xl mx-auto pt-4">
            <div className="text-center mb-8 fade-in-up">
              <h2 className="text-2xl font-bold mb-2">✍️ Practice Questions</h2>
              <p className="text-gray-500">Test yourself with exam-style questions</p>
            </div>
            <div className="space-y-3 stagger">
              {practiceQuestions.map((q, i) => (
                <div key={i} className="glass-panel rounded-xl p-5 transition-all hover:border-indigo-500/30">
                  <div className="flex items-start gap-4">
                    <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${q.marks === 10 ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {q.marks}M
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-200 mb-2">{q.question}</p>
                      <button onClick={() => setShowAnswer(prev => prev.map((v, j) => j === i ? !v : v))}
                        className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                        {showAnswer[i] ? 'Hide hint' : 'Show hint →'}
                      </button>
                      {showAnswer[i] && (
                        <p className="mt-2 text-xs text-gray-500 glass-panel p-2 rounded-lg">{q.marks === 10 ? 'Write 4-6 points with intro, body, diagram if applicable, conclusion.' : 'Write 3-4 key points with a brief example.'}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PLAN TAB */}
        {activeTab === 'plan' && (
          <div className="max-w-3xl mx-auto pt-4">
            <div className="text-center mb-8 fade-in-up">
              <h2 className="text-2xl font-bold mb-2">📅 Study Plan</h2>
              <p className="text-gray-500">Follow this schedule to cover Units 2 & 3 effectively</p>
            </div>
            <div className="space-y-3 stagger">
              {studyPlan.map((slot, i) => (
                <div key={i} className="glass-panel rounded-xl overflow-hidden transition-all hover:border-indigo-500/30">
                  <div className={`h-1 bg-gradient-to-r ${slot.color}`} />
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-gray-500 glass-panel px-2 py-1 rounded">{slot.time}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${slot.color} bg-opacity-20 text-white font-medium`}>Session {i + 1}</span>
                    </div>
                    <h3 className="font-bold mb-1">{slot.focus}</h3>
                    <p className="text-sm text-gray-400">{slot.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Top 10 */}
            <div className="mt-8 glass-panel rounded-2xl p-6" style={{ background: 'rgba(245, 158, 11, 0.06)', borderColor: 'rgba(245, 158, 11, 0.15)' }}>
              <h3 className="text-lg font-bold text-amber-400 mb-4 flex items-center gap-2">🔴 Top 10 Must-Know</h3>
              <ol className="space-y-3">
                {['CIA Triad + AAA model', 'Phishing vs Spear vs Smishing', 'Zero-day vs Zero-click attacks', 'Anatomy of attack (7 phases)', 'Tools: nmap, Wireshark, VirusTotal', 'CERT-In guidelines (6 points)', 'IT Act 2000 key sections', 'DPDPA 2023 — Fiduciary, Principal, Rights', 'SOC 4 components', 'DevSecOps significance vs DevOps'].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    <span className="text-amber-200/80">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 border-t border-white/5 mt-12 py-6 text-center text-sm text-gray-600">
        <p>Essentials of Cyber Security • CTBT-ESC-301 • NFSU Tripura • Good luck! 🚀</p>
      </footer>
    </div>
  );
}
