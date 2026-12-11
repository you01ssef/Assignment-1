import { mathAnswer } from "./math.js";
const knowledge = [
{
  "id": "lab6",
  "keywords": [
    "lab 6",
    "steganography",
    "steganogrphy",
    "steg",
    "camouflage",
    "hidden message",
    "hide a file",
    "hide information"
  ],
  "text": "Lab 6 covers steganography and Easter eggs. Camouflage, antivirus, email, Word, and Chrome observations are clearly simulated. A separate custom PNG example really embeds and recovers the classroom message; it is not Camouflage and has no encryption or password.",
  "detail": "The simulated scenario reports no download, scan, or email warnings and successful extraction using the classroom example abc123. These are invented outcomes, not actual scans or deliveries. The custom Python PNG demo was verified separately: exact message recovery, clean-cover rejection, and channel changes of at most one. The report links the original assignment, supplied hash files, image, decoder, and ZIP.",
  "page": "lab6-steganography.html"
},
{
  "id": "stego-detection",
  "keywords": [
    "antivirus",
    "anti virus",
    "no warning",
    "no alert",
    "detect steganography",
    "scan the image",
    "email attachment"
  ],
  "text": "Lab 6\u2019s antivirus and email results are simulated. No real scan or email delivery was performed. No warning would not prove that an image contains no hidden data; harmless embedded text is not automatically malware.",
  "detail": "The example image contains only the classroom message. Save the original PNG for extraction; resizing or recompression can destroy this demo\u2019s embedded bits. I cannot scan a file or inspect your endpoint protection.",
  "page": "lab6-steganography.html"
},
{
  "id": "stego-password",
  "keywords": [
    "steganography password",
    "camouflage password",
    "abc123"
  ],
  "text": "abc123 is the handout\u2019s weak classroom password for the simulated Camouflage workflow. The actual downloadable Python PNG example has no password or encryption; abc123 does not unlock it.",
  "detail": "Hiding a message is different from encrypting it. The report does not claim an encryption algorithm for Camouflage. Use the included Python decoder for the custom image.",
  "page": "lab6-steganography.html"
},
{
  "id": "easter-eggs",
  "keywords": [
    "easter egg",
    "easter eggs",
    "east egg",
    "east eggs",
    "rand",
    "lorem",
    "word commands",
    "dinosaur",
    "chrome dino"
  ],
  "text": "Lab 6 discusses Word\u2019s documented sample-text commands: =rand() produces sample text, =rand(10,10) requests 10 paragraphs with the second parameter set to 10, and =lorem(3) requests three pseudo-Latin paragraphs. The report also researches Chrome\u2019s dinosaur Easter egg. These software observations are simulated.",
  "detail": "Type each Word command alone on a paragraph and press Enter; a = rand() is not the standalone syntax. Check Replace text as you type if expansion is disabled. Chrome\u2019s documented chrome://dino page starts the game with Space, but gameplay was not tested here. The report links Microsoft and Google sources.",
  "page": "lab6-steganography.html"
},
{
  "id": "stego-crypto",
  "keywords": [
    "steganography vs encryption",
    "steganography and encryption",
    "steganography vs cryptography",
    "steganography and cryptography"
  ],
  "text": "Steganography hides the presence of information; encryption protects its meaning. They can be combined, but hiding alone does not guarantee confidentiality. Lab 6\u2019s custom PNG demo hides plaintext and has no encryption.",
  "detail": "An image can look normal while carrying a message. The custom demo uses pixel least significant bits and an openly documented decoder. It is educational and makes no claim of resisting analysis.",
  "page": "lab6-steganography.html"
},
  {
    "id": "lab1",
    "keywords": [
      "lab 1",
      "identity and security",
      "network basics",
      "ipconfig",
      "traceroute"
    ],
    "text": "Lab 1 covers IP configuration, ping, traceroute, and ARP. Its observation fields are blank for a student to complete with actual measurements; it is not a completed measured report.",
    "detail": "Open the report, enter your own network observations, then print or save a PDF. Do not treat the blank fields as measured results.",
    "page": "lab1-identity-security.html"
  },
  {
    "id": "lab2",
    "keywords": [
      "lab 2",
      "name resolution",
      "localhost",
      "hosts file",
      "dns cache"
    ],
    "text": "Lab 2 explains loopback addresses, local hosts-file mappings, ping, and the DNS cache. Its example results are simulated.",
    "detail": "A hosts-file entry maps a name locally. The report explains how local mappings and cached name-resolution results affect a lookup; its observations are teaching examples.",
    "page": "lab2-name-resolution.html"
  },
  {
    "id": "lab3",
    "keywords": [
      "lab 3",
      "transport",
      "tcp",
      "udp",
      "icmp",
      "secure file transfer",
      "email security"
    ],
    "text": "Lab 3 follows packets through ARP, ICMP, UDP, and TCP, then discusses secure file transfers and email security. Its example observations are explicitly simulated.",
    "detail": "TCP provides an ordered byte stream with retransmission; UDP sends datagrams without those transport guarantees. The report compares their behavior and labels simulated observations.",
    "page": "lab3-network-transport.html"
  },
  {
    "id": "lab4",
    "keywords": [
      "lab 4",
      "port scanning",
      "nmap",
      "wireshark",
      "vulnerability",
      "vulnerabilities",
      "system audit"
    ],
    "text": "Lab 4 covers Nmap discovery, TCP connect versus SYN scans, Windows vulnerability research, and system audits. Scan and audit results are simulated; public CVE facts have separate sources.",
    "detail": "The fictional discovery finds four hosts and three open TCP services on its gateway. These are not observations of a real network. An open port alone does not establish a vulnerability.",
    "page": "lab4-port-scanning.html"
  },
  {
    "id": "lab5",
    "keywords": [
      "lab 5",
      "password cracking",
      "crack passwords",
      "john the ripper",
      "john",
      "passwd des",
      "passwd md5",
      "dictionary attack",
      "hybrid attack",
      "brute force",
      "wordlist"
    ],
    "text": "Lab 5 is a clearly labeled simulation of John the Ripper password auditing. It illustrates default guessing and wordlist rules using five fictional accounts: 4/5 DES recoveries, 3/5 MD5 recoveries, and 3/5 MD5 wordlist-plus-rules recoveries. No cracking was performed.",
    "detail": "All accounts, times, and file counts are invented. The scenario assumes eight initial files and eleven after an interrupted DES run. DES and MD5 default trials stop at 30 minutes; the wordlist trial finishes at an invented 1 minute 18 seconds. These are not benchmarks. The report answers every handout question and includes a downloadable text version.",
    "page": "lab5-password-cracking.html"
  },
  {
    "id": "reports",
    "keywords": [
      "lab",
      "labs",
      "reports",
      "report",
      "coursework",
      "assignments",
      "lab reports"
    ],
    "text": "The Lab reports library links to Labs 1–6, the phishing detection study, and the DoS/DDoS study. Lab 1 has fields for actual measurements; Labs 2–6 include clearly labeled simulated observations. Ask for a lab number to open its report.",
    "detail": "Choose Lab 6 for steganography and Easter eggs, Lab 5 for password cracking, Lab 4 for port scanning, Lab 3 for transport protocols, Lab 2 for name resolution, or Lab 1 for network basics. The research studies are listed separately.",
    "page": "reports.html"
  },
  {
    "id": "projects",
    "keywords": [
      "project",
      "projects",
      "repositories",
      "github repo",
      "portfolio projects"
    ],
    "text": "The Projects page lists Youssef’s public coursework repositories and links to his GitHub profile for the latest list. The site includes security labs, a phishing classification study, and a DoS/DDoS analysis.",
    "detail": "The repository list is a dated snapshot, not a live GitHub feed. Use the GitHub profile link on the Projects page to check current repositories.",
    "page": "projects.html"
  },
  {
    "id": "phishing",
    "keywords": [
      "phishing",
      "random forest",
      "logistic regression",
      "machine learning",
      "research"
    ],
    "text": "The phishing study compares Logistic Regression and Random Forest on a historical website dataset. It includes evaluation results, charts, limitations, and an executed notebook. It does not certify that a live website is safe.",
    "detail": "The study uses a grouped train/test split and reports precision, recall, F1, ROC-AUC, and errors. Open the study for the saved metrics and dataset provenance.",
    "page": "phishing-study.html"
  },
  {
    "id": "ddos",
    "keywords": [
      "ddos",
      "dos",
      "denial of service",
      "availability",
      "assignment 7"
    ],
    "text": "The DoS/DDoS study analyzes recorded CICIDS2017 traffic, with charts, classification results, and availability implications. It does not generate attack traffic.",
    "detail": "The study separates observed dataset patterns from deployment claims. Its saved JSON records provenance, cleaning counts, split sizes, metrics, and summary statistics.",
    "page": "ddos-study.html"
  },
  {
    "id": "hashing",
    "keywords": [
      "password hashing",
      "password hashes",
      "hashing vs encryption",
      "hashing and encryption",
      "salt",
      "salts",
      "hash",
      "hashes",
      "hashed",
      "hashing"
    ],
    "text": "Password hashing produces a verifier for checking guesses; encryption protects data that needs to be decrypted later. A salt makes precomputed password tables less reusable. Lab 5 explains candidate guessing with clearly simulated results.",
    "detail": "A matching candidate is found by recomputing the target hash with the same salt and parameters. It is not obtained by decrypting the hash. The live notebook uses encryption for notes; the optional backend separately hashes login passwords.",
    "page": "lab5-password-cracking.html"
  }
,
  {
    id: "research-notebook",
    keywords: ["jupyter", "ipynb", "colab", "analysis notebook", "phishing notebook"],
    text: "The Research page links to the executed phishing analysis notebook on this website. Choose Run in Colab to execute it online, then Runtime → Run all. The notebook loads the Kaggle dataset automatically and compares Logistic Regression with Random Forest.",
    page: "phishing-study.html",
  },
  {
    id: "bio",
    keywords: [
      "who is youssef",
      "about youssef",
      "bio",
      "introduce",
      "student",
    ],
    text: "Youssef is an Information Technology senior at Kean University. He’s working toward graduation and enjoys guitar, solo travel, photography, and learning languages.",
    page: "about.html",
  },
  {
    id: "education",
    keywords: [
      "university",
      "kean",
      "college",
      "degree",
      "major",
      "school",
      "graduation",
      "graduate",
      "senior",
    ],
    text: "Youssef is a senior majoring in Information Technology at Kean University. His current academic goal is to finish strong and graduate.",
    page: "about.html",
  },
  {
    id: "hobbies",
    keywords: ["hobbies", "hobby", "free time", "personal interests"],
    text: "Outside IT, Youssef enjoys playing guitar (over six years), solo traveling, digital photography, and learning languages.",
    page: "about.html",
  },
  {
    id: "guitar",
    keywords: ["guitar", "music", "instrument"],
    text: "Youssef has played guitar for over six years and enjoys exploring music and musical instruments.",
    page: "about.html",
  },
  {
    id: "travel",
    keywords: [
      "travel",
      "traveling",
      "travelling",
      "trip",
      "photography",
      "camera",
      "photos",
    ],
    text: "Youssef enjoys solo travel, meeting new people, and photographing landscapes, cityscapes, and candid moments.",
    page: "about.html",
  },
  {
    id: "languages",
    keywords: ["languages", "language", "speak", "multilingual"],
    text: "Youssef speaks about four languages. The portfolio doesn’t list which ones, so I can’t name them accurately.",
    page: "about.html",
  },
  {
    id: "career",
    keywords: [
      "career",
      "job",
      "sysadmin",
      "systems administration",
      "systems administrator",
      "infrastructure",
      "support engineer",
    ],
    text: "Youssef is interested in systems administration, infrastructure operations, and technical support. He likes practical troubleshooting and keeping systems reliable.",
    page: "tech-interests.html",
  },
  {
    id: "skills",
    keywords: [
      "scripting",
      "python",
      "bash",
      "powershell",
      "skills",
      "automate",
      "automation",
    ],
    text: "He wants to improve administrative scripting and automated infrastructure triage: using Python, Bash, or PowerShell to inspect logs and automate routine IT tasks.",
    page: "tech-interests.html",
  },
  {
    id: "tools",
    keywords: [
      "devices",
      "laptop",
      "daily tools",
      "daily tech",
      "cloud",
      "macos",
      "windows",
    ],
    text: "His everyday tools include macOS and Windows computers, smartphones, and Google Drive and iCloud for storing coursework and creative projects.",
    page: "tech-interests.html",
  },
  {
    id: "security",
    keywords: [
      "cybersecurity",
      "cyber security",
      "protect information",
      "security mean",
    ],
    text: "To Youssef, cybersecurity means protecting people and sensitive information. Good habits include strong unique passwords, a second factor, and careful attention to alerts.",
    page: "cybersecurity.html",
  },
  {
    id: "mfa",
    keywords: [
      "2fa",
      "mfa",
      "two factor",
      "two-factor",
      "habit",
      "otp",
      "token demo",
    ],
    text: "Youssef uses two-factor authentication on important accounts. The code widget illustrates the concept only. Neither the browser notebook nor optional password-login backend implements real MFA.",
    page: "cybersecurity.html",
  },
  {
    id: "triage",
    keywords: ["triage", "triaging", "incident", "alerts"],
    text: "Security triage means checking an alert, judging its severity, filtering false alarms, and prioritizing the incidents that need attention first. It’s a topic Youssef wants to learn.",
    page: "cybersecurity.html",
  },
  {
    id: "architecture",
    keywords: [
      "architecture",
      "components",
      "requirements",
      "how does the site work",
      "how does the website work",
      "stack",
    ],
    text: "The live site runs on GitHub Pages: HTML/CSS/JavaScript, browser application logic, and encrypted browser storage. The Architecture page distinguishes this demonstration from the optional Express/SQLite backend in the repository.",
    page: "architecture.html",
  },
  {
    id: "authentication",
    keywords: [
      "authentication",
      "authenticate",
      "login",
      "log in",
      "sign in",
      "signin",
      "password",
      "register",
      "registration",
      "account",
    ],
    text: "The live demo unlocks a notebook using a passphrase-derived encryption key. This is a browser encryption demonstration, not a real server account. The optional Node backend separately implements password login.",
    page: "security-lab.html",
  },
  {
    id: "authorization",
    keywords: [
      "authorization",
      "authorisation",
      "permission",
      "ownership",
      "another user",
      "other users",
      "access control",
    ],
    text: "Browser notebook names separate encrypted notebooks, but client-side UI checks are not server authorization. For real multi-user access control, the optional backend checks each note\u2019s owner on the server.",
    page: "architecture.html",
  },
  {
    id: "encryption",
    keywords: [
      "encryption",
      "encrypted",
      "encrypt",
      "aes",
      "https",
      "tls",
    ],
    text: "The live notebook derives an AES-256-GCM encryption key from your passphrase using PBKDF2 with a random salt. Only encrypted notes are saved in browser storage. The passphrase and unlocked key are not saved. GitHub Pages serves the site over HTTPS.",
    page: "architecture.html",
  },
  {
    id: "sessions",
    keywords: [
      "session",
      "sessions",
      "cookie",
      "cookies",
      "logout",
      "log out",
      "sign out",
      "expire",
      "expiration",
    ],
    text: "The live notebook keeps its unlocked key only in memory. It locks after 15 minutes, on refresh, or when you press Lock. This is a demo session, not a server session cookie.",
    page: "architecture.html",
  },
  {
    id: "validation",
    keywords: [
      "validation",
      "validate",
      "input",
      "xss",
      "sql injection",
      "csrf",
    ],
    text: "The live demo limits notebook names, passphrase lengths, and note lengths. Notes and chat are rendered as text, and math uses a small parser rather than eval. Browser checks are bypassable; the optional backend adds server validation and prepared SQL.",
    page: "architecture.html",
  },
  {
    id: "database",
    keywords: ["database", "sqlite", "storage", "sql"],
    text: "The live notebook uses encrypted browser storage, not a hosted database. Notes stay in this browser and do not sync. Clearing site data removes them. The optional backend still contains SQLite for the full database requirement.",
    page: "architecture.html",
  },
  {
    id: "notes",
    keywords: ["notes", "note", "notebook", "security lab"],
    text: "Open the Security Lab and create a notebook with a name and passphrase. Save up to 50 short notes, then lock it. Return in the same browser and unlock it to see your notes. No server installation is needed. There is no recovery if you forget the passphrase or clear site data.",
    page: "security-lab.html",
  },
  {
    id: "hosting",
    keywords: [
      "github pages",
      "hosting",
      "offline",
      "server",
      "deploy",
      "backend",
    ],
    text: "The live Security Lab, Nova helper, and math calculator work directly on GitHub Pages with no backend setup. Encrypted notes stay in your browser. The original Node/SQLite backend remains optional classroom source code.",
    page: "architecture.html",
  },
  {
    id: "threats",
    keywords: ["threat", "threats", "threat model", "stride"],
    text: "STRIDE covers Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege. The threat model connects each risk to a control or an explicit limitation of this project.",
    page: "threat-model.html",
  },
  {
    id: "navigation",
    keywords: ["pages", "navigation", "links", "menu"],
    text: "You can explore Home, About, Technology, Cybersecurity, Research, Threat Model, Architecture, and the Security Lab. The Research page covers phishing website classification; Secure Input compares vulnerable SQL construction with parameterized queries.",
    page: "architecture.html",
  },
];
const normalize = (text) => text.toLowerCase().normalize("NFKC")
  .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim()
  .replace(/\blab\s*0?([1-6])\b/g, "lab $1")
  .replace(/\blab (one|two|three|four|five|six)\b/g, (_, n) => `lab ${["one","two","three","four","five","six"].indexOf(n)+1}`)
  .replace(/\bauthentification\b/g, "authentication");
const byId = (id) => knowledge.find((item) => item.id === id);
const followups = {
  sessions: "For example, refreshing the page clears the unlocked key. Unlock again in the same browser with the passphrase to read saved notes. The 15-minute window is a browser demo, not a server cookie.",
  encryption: "Each save uses a fresh IV with AES-GCM. The browser stores ciphertext, a salt, and an IV; the unlocked key stays in memory. A compromised browser can still read an unlocked notebook.",
  authentication: "Creating a notebook does not create a server account. Unlocking derives a key from the passphrase and attempts to decrypt that notebook. The optional backend has a separate login system.",
  authorization: "For example, changing a note ID must not let Alice read Bob’s note. The optional backend checks note ownership in SQL; hiding a button in the browser is not an access control boundary.",
  notes: "Create a notebook, save a practice note, and press Lock. Use the same name and passphrase in the same browser to return. Clearing browser data removes the saved notebook; there is no forgotten-passphrase recovery.",
};
export function answerQuestion(question, previousTopic = null) {
  const input = String(question ?? "").slice(0, 400);
  const normalized = normalize(input);
  if (!normalized) return {text: "Ask about a lab number, Youssef’s portfolio, or a security concept. You can also try 15% of 240."};
  const math = mathAnswer(input);
  if (math) return math;
  if (/^(who are you|whats your name|what is your name|your name|what can you do|help|nova)$/.test(normalized))
    return {text: "I’m Nova, the portfolio guide. I can find Labs 1–6, explain the site’s security, answer questions about Youssef, and calculate arithmetic. I use local rules and curated answers, not a generative AI service. Try ‘Lab 6’, ‘phishing study’, or ‘15% of 240’."};
  if (/^(hi|hello|hey|good morning|good evening)$/.test(normalized))
    return {text: "Hello! I’m Nova. Ask for Lab 6, browse the lab reports, explore Youssef’s projects, or try a calculation."};
  if (/^(thanks|thank you|thank you so much|great|cool)$/.test(normalized))
    return {text: "You’re welcome! Ask about another lab, project, or security concept."};
  const topic = byId(previousTopic);
  if (/^(tell me more|more|explain more|how does it work|why|give me an example|what were the results|show results|are (these|those|the results|they) real|is (it|this|that) real|where can i read (it|more)|open it|show me)$/.test(normalized)) {
    if (topic) return {...topic, text: topic.detail || followups[topic.id] || `The ${topic.id} topic is covered on the linked page. I don’t have additional verified details beyond my previous answer.`};
    return {text: "Which topic do you mean? Try ‘Lab 6’, ‘encryption’, or ‘phishing study’."};
  }
  const labNumbers = [...normalized.matchAll(/\blab ([1-6])\b/g)].map(m => m[1]);
  if (new Set(labNumbers).size > 1) return {...byId('reports'),text: "You mentioned more than one lab. Open the reports library below, or ask for one lab number at a time."};
  if (labNumbers.length) {
    const lab = byId(`lab${labNumbers[0]}`);
    if (lab.id === 'lab6') {
      if (/\b(password|abc123)\b/.test(normalized)) return byId('stego-password');
      if (/\b(antivirus|warning|scan|email)\b/.test(normalized)) return byId('stego-detection');
      if (/\b(rand|lorem|word|easter|dinosaur)\b/.test(normalized)) return byId('easter-eggs');
    }
    return /\b(results|real|simulated|times|counts|files)\b/.test(normalized) ? {...lab,text: lab.detail} : lab;
  }
  if (/\blab \d+\b/.test(normalized)) return {...byId('reports'),text: "I have reports for Labs 1–6. I can’t verify a report for that lab number. The library also lists the separate Assignment 7 DoS/DDoS study."};
  if (normalized.includes("authentication") && /authori[sz]ation/.test(normalized))
    return {id:"authorization",page:"architecture.html",text:"Authentication verifies who you are; authorization checks what you can do. The optional backend enforces both with password login and note ownership checks. The live browser notebook demonstrates unlocking only."};
  if (/\b(security lab|encrypted notebook|open the lab)\b/.test(normalized)) return byId('notes');
  if (topic && ['lab6','stego-detection','stego-password','easter-eggs','stego-crypto'].includes(topic.id)) {
    if (/^(what (is|was) (the )?password|password)$/.test(normalized)) return byId('stego-password');
    if (/^(how (do i|to) (extract|decode)( it| the message)?|extract it|decode it)$/.test(normalized))
      return {...byId('lab6'),text: 'Download hidden-message.png and stego_demo.py from the report. Run python3 stego_demo.py hidden-message.png in their folder. This custom PNG has no password or encryption and is not a Camouflage file.'};
  }
  const ranked = knowledge.map(item => {
    const matches = item.keywords.map(normalize).filter(k => ` ${normalized} `.includes(` ${k} `));
    // Prefer the most specific phrase; duplicate synonyms must not inflate a match.
    const score = matches.length ? Math.max(...matches.map(k => k.split(" ").length * 4)) + Math.min(matches.length - 1, 2) : 0;
    return {...item, score};
  }).filter(item => item.score > 0).sort((a,b) => b.score - a.score);
  if (!ranked.length) return {text:"I don’t have a reliable answer to that in this portfolio. Try a lab number, ‘phishing study’, ‘Youssef’s projects’, or ‘authentication vs authorization’. I can’t browse the web or check your computer."};
  return ranked[0];
}
if (typeof document !== "undefined") {
  if (!document.getElementById("chat-launcher")) {
    const template = document.createElement("template");
    template.innerHTML = "    <button\n      class=\"chat-launcher\"\n      id=\"chat-launcher\"\n      aria-expanded=\"false\"\n      aria-controls=\"chat-window\"\n    >\n      <span aria-hidden=\"true\">✳</span> Ask Nova\n    </button>\n    <section\n      id=\"chat-window\"\n      class=\"chat-window\"\n      aria-label=\"Nova · Portfolio helper\"\n      hidden\n    >\n      <div class=\"chat-header\">\n        <div>\n          <strong>Nova · Portfolio helper</strong\n          ><small>Labs 1–6 · Website guide · Math</small>\n        </div>\n        <button id=\"chat-reset\" aria-label=\"Clear conversation\">↺</button\n        ><button id=\"chat-close\" aria-label=\"Close assistant\">×</button>\n      </div>\n      <div class=\"chat-suggestions\">\n        <button data-question=\"Lab 5\">Lab 5</button\n        ><button data-question=\"Show lab reports\">\n          All labs</button\n        ><button data-question=\"15% of 240\">Try math</button>\n      </div>\n      <div\n        id=\"chat-messages\"\n        class=\"chat-messages\"\n        role=\"log\"\n        aria-live=\"polite\"\n        aria-relevant=\"additions\"\n      ></div>\n      <form id=\"chat-form\" class=\"chat-form\">\n        <label class=\"sr-only\" for=\"chat-input\">Your question</label\n        ><input\n          id=\"chat-input\"\n          maxlength=\"400\"\n          placeholder=\"Ask about the site or try 12 × 8…\"\n          autocomplete=\"off\"\n          required\n        /><button aria-label=\"Send question\">↑</button>\n      </form>\n      <p class=\"chat-footnote\">\n        Local helper, not generative AI. Voice availability depends on your browser.\n      </p>\n    </section>\n";
    document.body.append(template.content.cloneNode(true));
  }
  const $ = (id) => document.getElementById(id);
  const windowEl = $("chat-window"),
    launcher = $("chat-launcher"),
    messages = $("chat-messages");
  // A non-modal panel: Escape closes it; Tab may continue to the page.
  windowEl.setAttribute("role", "region");
  const suggestions = document.querySelector(".chat-suggestions");
  suggestions.replaceChildren();
  for (const [question, label] of [["Lab 6", "Lab 6"], ["Show lab reports", "All labs"], ["What are Youssef’s projects?", "Projects"], ["15% of 240", "Try math"]]) {
    const button = document.createElement("button");
    button.type = "button"; button.dataset.question = question; button.textContent = label;
    suggestions.append(button);
  }
  let previousTopic = null;
  const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  function stopSpeech() { if(speechSupported) speechSynthesis.cancel(); document.querySelectorAll('.read-aloud').forEach(b=>{b.textContent='Read aloud';b.setAttribute('aria-pressed','false');}); }
  function addMessage(text, user = false, page = null) {
    const item = document.createElement("div");
    item.className = `chat-message${user ? " user" : ""}`;
    item.textContent = text;
    if (page) {
      const link = document.createElement("a");
      link.href = new URL(`../../${page}`, import.meta.url).href;
      link.textContent = `Read ${page.replace(/\.html$/, "").replace(/-/g, " ")} →`;
      item.append(link);
    }
    if (!user) {
      const read = document.createElement('button'); read.className = 'read-aloud'; read.textContent = speechSupported ? 'Read aloud' : 'Voice unavailable'; read.disabled = !speechSupported; read.setAttribute('aria-pressed','false');
      read.addEventListener('click', () => {
        const playing = read.getAttribute('aria-pressed') === 'true'; stopSpeech(); if(playing)return;
        const utterance = new SpeechSynthesisUtterance(text); utterance.lang = 'en-US'; utterance.rate = 1;
        const voices = speechSynthesis.getVoices(); const voice = voices.find(v=>v.localService && v.lang.startsWith('en')); if(voice) utterance.voice=voice;
        read.textContent = 'Stop reading'; read.setAttribute('aria-pressed','true');
        utterance.onend = () => {read.textContent='Read aloud';read.setAttribute('aria-pressed','false');};
        utterance.onerror = () => {read.textContent='Voice unavailable — retry';read.setAttribute('aria-pressed','false');};
        speechSynthesis.speak(utterance);
      }); item.append(read);
    }
    messages.append(item);
    while (messages.children.length > 40) messages.firstElementChild.remove();
    messages.scrollTop = messages.scrollHeight;
  }
  window.addEventListener("pagehide", stopSpeech);
  function reset() {
    stopSpeech();
    previousTopic = null;
    messages.replaceChildren();
    addMessage(
      "Hi, I’m Nova ✳ Ask for Labs 1–6, explore Youssef’s projects, or try “15% of 240”. After a topic, ask “tell me more”. My answers use local rules and curated site content, not generative AI. Chats stay on this page; optional browser voices may use an online service.",
    );
  }
  function open(value) {
    if(!value) stopSpeech();
    windowEl.hidden = !value;
    launcher.setAttribute("aria-expanded", String(value));
    (value ? $("chat-input") : launcher).focus();
  }
  function send(question) {
    const value = question.trim().slice(0, 400);
    if (!value) return;
    addMessage(value, true);
    const answer = answerQuestion(value, previousTopic);
    // Unknown questions clear stale context; social replies and math preserve it.
    if (answer.id && answer.id !== "math") previousTopic = answer.id;
    else if (!answer.id && !/^(hi|hello|hey|thanks|thank you|great|cool)[!.?]*$/i.test(value)) previousTopic = null;
    addMessage(answer.text, false, answer.page);
    $("chat-input").value = "";
    $("chat-input").focus();
  }
  launcher.addEventListener("click", () => open(windowEl.hidden));
  $("chat-close").addEventListener("click", () => open(false));
  $("chat-reset").addEventListener("click", () => {
    reset();
    $("chat-input").focus();
  });
  $("chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    send($("chat-input").value);
  });
  document
    .querySelectorAll("[data-question]")
    .forEach((button) =>
      button.addEventListener("click", () => send(button.dataset.question)),
    );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !windowEl.hidden) open(false);
  });
  reset();
}
