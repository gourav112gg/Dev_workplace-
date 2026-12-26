const EXPERIENCES = [
  {
    abbr: "RN",
    color: "sky",
    org: "ReadyNest Corp.",
    role: "Summer Intern – Full-Stack & Data Analytics",
    date: "Jun 2026 – Jul 2026",
    location: "Mohali, Punjab (Hybrid)",
    bullets: [
      "Part of a six-person team that built VendorOS, owning the Super Admin Portal, security layer, PRD, TRD, and landing pages.",
      "Hardened the platform with JWT auth, RBAC, AES-256-GCM encryption, and Razorpay webhook signature verification.",
      "Root-caused and fixed a production auth outage triggered by an unplanned Firestore-to-MongoDB migration."
    ]
  },
  {
    abbr: "CZ",
    color: "purple",
    org: "CodeZen Community",
    role: "Marketing Team Lead (promoted from Content Lead)",
    date: "Aug 2026 – Present",
    location: "Sahibzada Ajit Singh Nagar, Punjab (Hybrid)",
    bullets: [
      "Promoted to lead the marketing team; own brand strategy, content calendar, and graphic design.",
      "Drove reach and community engagement across events and social channels."
    ]
  },
  {
    abbr: "CZ",
    color: "emerald",
    org: "CodeZen Community",
    role: "Technical Team Member – Web Development",
    date: "Feb 2026 – Present",
    location: "India",
    bullets: [
      "Contribute to the community web platform and Codezen-Ecosystem (TypeScript) codebase alongside the core tech team."
    ]
  },
  {
    abbr: "WZ",
    color: "amber",
    org: "Wiztron CGC Jhanjeri",
    role: "Coordinator (Marketing & Project Management)",
    date: "Aug 2025 – Aug 2026",
    location: "India (Hybrid)",
    bullets: [
      "Coordinated campus tech events and marketing campaigns, managing timelines, volunteers, and deliverables."
    ]
  },
  {
    abbr: "JS",
    color: "teal",
    org: "JEEsociety (Freelance, Remote)",
    role: "Content Development Intern",
    date: "Sep 2025 – Jan 2026",
    location: "Punjab, India",
    bullets: [
      "Produced research-backed educational content and documentation using Canva and structured writing workflows."
    ]
  }
];

const SKILL_GROUPS = [
  { title: "Languages", cls: "c1", items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL", "HTML/CSS"] },
  { title: "Frontend", cls: "c2", items: ["React", "Next.js", "Vite", "Leaflet", "Expo / React Native"] },
  { title: "Backend & Data", cls: "c3", items: ["Node.js", "Express", "MongoDB", "Firebase", "Supabase", "MySQL", "REST APIs", "JWT", "RBAC"] },
  { title: "AI / ML", cls: "c4", items: ["Vision Transformers", "Grad-CAM", "LLM / Gemini API", "Agentic Workflows", "NumPy", "Pandas"] },
  { title: "Tools & Cloud", cls: "", items: ["Git", "GitHub Actions", "Vercel", "Render", "Netlify", "Power BI", "Figma", "Canva"] }
];

const PROJECTS = [
  {
    title: "VendorOS",
    category: "AI Operations SaaS",
    year: "2026",
    grad: "linear-gradient(135deg, #0c4a6e, #0f172a)",
    desc: "AI-powered operations platform for small manufacturers with payments, secure multi-role access, and Gemini features.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Gemini"],
    brief: "Owned the Super Admin Portal and security layer while contributing the PRD, TRD, and landing pages at ReadyNest Corp.",
    features: [
      "JWT auth paired with granular Role-Based Access Control (RBAC).",
      "AES-256-GCM encryption for sensitive operational records.",
      "Razorpay webhook signature verification & Gemini-assisted ops."
    ],
    challenge: "Resolved a live production authentication outage caused by an unplanned Firestore-to-MongoDB migration via phased debugging."
  },
  {
    title: "OppMap BI",
    category: "Geospatial Analytics",
    year: "2026",
    grad: "linear-gradient(135deg, #064e3b, #0f172a)",
    desc: "Full-stack competitive-intelligence dashboard with an interactive Leaflet map of Bathinda F&B businesses.",
    tags: ["TypeScript", "React", "Leaflet", "Vercel"],
    brief: "Surfaces digital-presence gaps and local market expansion opportunities across Bathinda food & beverage businesses.",
    features: [
      "Interactive Leaflet map with layered category filtering.",
      "Digital-presence gap scoring across local listings.",
      "Deployed responsively on Vercel."
    ],
    challenge: "Kept dense corridor markers fast and legible with zoom-aware clustering and clean filter controls."
  },
  {
    title: "Forewise / BI-Intel",
    category: "Business Intelligence",
    year: "2026",
    grad: "linear-gradient(135deg, #4c1d95, #0f172a)",
    desc: "Predictive-analytics BI dashboard documenting the methodological limit requiring two time-separated snapshots.",
    tags: ["TypeScript", "Analytics", "React"],
    brief: "Delivers decision-ready BI visuals while refusing to fabricate unsupported single-snapshot forecasts.",
    features: [
      "KPI breakdown & comparative snapshot diagnostics.",
      "Explicit methodological guardrails for honest analytics."
    ],
    challenge: "Communicated statistical uncertainty clearly right inside the dashboard UX."
  },
  {
    title: "SatQuery AI",
    category: "Vision-Language AI",
    year: "2026",
    grad: "linear-gradient(135deg, #78350f, #0f172a)",
    desc: "Agentic vision-language assistant answering plain-English questions about satellite imagery (SIH 2026).",
    tags: ["VLM", "Agentic AI", "Python"],
    brief: "Smart India Hackathon (SIH) 2026 entry built as team Ravikishan_Phantoms.",
    features: [
      "Plain-English Q&A over earth-observation satellite imagery.",
      "Agentic multi-step query decomposition."
    ],
    challenge: "Maintained spatial grounding across high-resolution scenes using tiled inspection."
  },
  {
    title: "NeuroScan",
    category: "Medical Vision AI",
    year: "2026",
    grad: "linear-gradient(135deg, #881337, #0f172a)",
    desc: "Brain-cancer detection built on a pretrained Hiera Vision Transformer with Grad-CAM explainability.",
    tags: ["Python", "Hiera ViT", "Grad-CAM"],
    brief: "Built for a showcase event to make deep medical predictions visually interpretable.",
    features: [
      "Pretrained Hiera Vision Transformer inference.",
      "Grad-CAM saliency overlays highlighting key regions."
    ],
    challenge: "Paired raw predictions with intuitive heatmap overlays for non-technical reviewers."
  },
  {
    title: "AirQR",
    category: "Offline-First P2P",
    year: "2026",
    grad: "linear-gradient(135deg, #134e4a, #0f172a)",
    desc: "Fully offline peer-to-peer file transfer using fountain-coded animated QR codes.",
    tags: ["Vite", "React", "TypeScript", "BC-UR", "Capacitor"],
    brief: "Zero Wi-Fi, Bluetooth, or cloud dependency — recovers reliably even when camera frames drop.",
    features: [
      "BC-UR fountain coding for dropped-frame resilience.",
      "Cross-platform mobile packaging via Capacitor."
    ],
    challenge: "Handled glare and missed frames by reconstructing payloads from any sufficient frame subset."
  }
];

const ACHIEVEMENTS = [
  { title: "Smart India Hackathon (SIH) 2026", sub: "Participant · Team Ravikishan_Phantoms (SatQuery AI)", date: "2026" },
  { title: "NCC “A” Certificate", sub: "National Cadet Corps (India)", date: "2023" },
  { title: "Full-Stack & Data Analytics Internship", sub: "ReadyNest Corp. · Built VendorOS", date: "Jul 2026" },
  { title: "Promoted to Marketing Team Lead", sub: "CodeZen Community", date: "Aug 2026" }
];

const NOTES = [
  { num: "01.", title: "Shipping VendorOS: RBAC, AES-256-GCM & Live Migration Recovery", date: "2026-07-28" },
  { num: "02.", title: "AirQR: Offline P2P File Transfer with Fountain-Coded QR Streams", date: "2026-05-14" },
  { num: "03.", title: "Why Forewise Refuses to Fake Forecasts", date: "2026-04-02" }
];

const SOCIALS = [
  { name: "LinkedIn", handle: "@gourav-garg-418926304", href: "https://www.linkedin.com/in/gourav-garg-418926304" },
  { name: "GitHub", handle: "@gourav112gg", href: "https://github.com/gourav112gg" },
  { name: "Instagram", handle: "@var_gouravx", href: "https://www.instagram.com/var_gouravx" },
  { name: "X / Twitter", handle: "@ntgourav", href: "https://x.com/ntgourav" },
  { name: "Discord", handle: "510432 (tap to copy)", copy: "510432" },
  { name: "Spotify", handle: "@Gourav Garg", href: "https://open.spotify.com/user/31kl3vddq2meigbwzefkzii5ou2y" },
  { name: "Email", handle: "garggourav647@gmail.com", href: "mailto:garggourav647@gmail.com" }
];

// Render Experience Accordions
const expList = document.getElementById("experience-list");
EXPERIENCES.forEach((item, i) => {
  const card = document.createElement("div");
  card.className = "exp-card";
  card.innerHTML = `
    <button type="button" class="exp-trigger" aria-expanded="${i === 0}">
      <span class="org-badge ${item.color}">${item.abbr}</span>
      <span class="exp-body">
        <span class="row-head">
          <strong>${item.org}</strong>
          <span class="mono date">${item.date}</span>
        </span>
        <p>${item.role}</p>
      </span>
    </button>
    <div class="exp-details" ${i === 0 ? "" : "hidden"}>
      <p class="mono tiny muted">${item.location}</p>
      <ul>${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    </div>
  `;
  const btn = card.querySelector(".exp-trigger");
  const details = card.querySelector(".exp-details");
  btn.addEventListener("click", () => {
    const open = !details.hidden;
    details.hidden = open;
    btn.setAttribute("aria-expanded", String(!open));
  });
  expList.appendChild(card);
});

// Render Skills
const skillsGroups = document.getElementById("skills-groups");
SKILL_GROUPS.forEach((g) => {
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <p class="skill-group-title">${g.title}</p>
    <div class="pill-wrap">
      ${g.items.map((item) => `<span class="skill-pill ${g.cls}">${item}</span>`).join("")}
    </div>
  `;
  skillsGroups.appendChild(wrap);
});

// Render Projects Grid + Case Study Modal
let activeProjIdx = 0;
const projGrid = document.getElementById("projects-grid");
const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");
const modalCategory = document.getElementById("modal-category");

function openProjectModal(idx) {
  activeProjIdx = (idx + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[activeProjIdx];
  modalCategory.textContent = `${p.category} · ${p.year}`;
  modalBody.innerHTML = `
    <div class="proj-thumb" style="background:${p.grad};border-radius:14px;height:130px;margin-bottom:14px;">
      <div class="proj-thumb-top"><span>0${activeProjIdx + 1}</span><span>${p.year}</span></div>
      <div class="proj-thumb-title" style="font-size:1.35rem;">${p.title}</div>
    </div>
    <p style="font-size:0.9rem;color:var(--muted);">${p.brief}</p>
    <div class="modal-section">
      <h4>Key Features</h4>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    </div>
    <div class="modal-section">
      <h4>Challenge & Solution</h4>
      <p style="font-size:0.86rem;">${p.challenge}</p>
    </div>
    <div class="modal-section">
      <h4>Stack</h4>
      <div class="pill-wrap">${p.tags.map((t) => `<span class="tag-mini">${t}</span>`).join("")}</div>
    </div>
  `;
  modal.hidden = false;
}

PROJECTS.forEach((p, idx) => {
  const card = document.createElement("article");
  card.className = "proj-card";
  card.innerHTML = `
    <div class="proj-thumb" style="background:${p.grad}">
      <div class="proj-thumb-top"><span>${p.category}</span><span>${p.year}</span></div>
      <div class="proj-thumb-title">${p.title} ↗</div>
    </div>
    <div class="proj-content">
      <p>${p.desc}</p>
      <div class="pill-wrap">${p.tags.slice(0, 4).map((t) => `<span class="tag-mini">${t}</span>`).join("")}</div>
    </div>
  `;
  card.addEventListener("click", () => openProjectModal(idx));
  projGrid.appendChild(card);
});

document.getElementById("modal-close").addEventListener("click", () => { modal.hidden = true; });
modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
document.getElementById("modal-prev").addEventListener("click", () => openProjectModal(activeProjIdx - 1));
document.getElementById("modal-next").addEventListener("click", () => openProjectModal(activeProjIdx + 1));

// Render Achievements
const achList = document.getElementById("achievements-list");
ACHIEVEMENTS.forEach((a) => {
  const el = document.createElement("div");
  el.className = "ach-card";
  el.innerHTML = `
    <div><strong>${a.title}</strong><p>${a.sub}</p></div>
    <span class="mono date">${a.date}</span>
  `;
  achList.appendChild(el);
});

// Render Notes
const notesList = document.getElementById("notes-list");
NOTES.forEach((n) => {
  const el = document.createElement("div");
  el.className = "note-row";
  el.innerHTML = `
    <div class="note-left"><span class="note-num">${n.num}</span><span class="note-title">${n.title}</span></div>
    <span class="mono date">${n.date}</span>
  `;
  notesList.appendChild(el);
});

// Render Socials + Toast
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

const socialGrid = document.getElementById("social-grid");
SOCIALS.forEach((s) => {
  if (s.copy) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "social-card";
    btn.innerHTML = `<div><small>${s.name}</small><strong>${s.handle}</strong></div><span>⧉</span>`;
    btn.addEventListener("click", () => {
      navigator.clipboard?.writeText(s.copy);
      showToast(`Copied Discord: ${s.copy}`);
    });
    socialGrid.appendChild(btn);
  } else {
    const a = document.createElement("a");
    a.className = "social-card";
    a.href = s.href;
    if (s.href.startsWith("http")) { a.target = "_blank"; a.rel = "noreferrer"; }
    a.innerHTML = `<div><small>${s.name}</small><strong>${s.handle}</strong></div><span>↗</span>`;
    socialGrid.appendChild(a);
  }
});

// Live IST Clock
const clockEl = document.getElementById("live-clock");
function updateClock() {
  try {
    const f = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(new Date());
    clockEl.textContent = `${f} IST`;
  } catch {
    clockEl.textContent = "IST";
  }
}
updateClock();
setInterval(updateClock, 1000);

// Theme Toggle
const root = document.documentElement;
const sunIcon = document.getElementById("theme-icon-sun");
const moonIcon = document.getElementById("theme-icon-moon");
document.getElementById("theme-toggle").addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  sunIcon.hidden = !isDark;
  moonIcon.hidden = isDark;
});

// AI Assistant Popover
const chatPopover = document.getElementById("chat-popover");
const chatMessages = document.getElementById("chat-messages");
document.getElementById("bot-toggle").addEventListener("click", () => {
  chatPopover.hidden = !chatPopover.hidden;
});
document.getElementById("chat-close").addEventListener("click", () => {
  chatPopover.hidden = true;
});

function replyTo(q) {
  const lower = q.toLowerCase();
  if (lower.includes("project") || lower.includes("vendor")) {
    return "Gourav built VendorOS (ReadyNest Corp.), OppMap BI, Forewise / BI-Intel, SatQuery AI (SIH 2026), NeuroScan (Hiera ViT + Grad-CAM), and AirQR (offline fountain-coded QR transfer). Tap any project card to read the full case study!";
  }
  if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech")) {
    return "Core stack: Python, TypeScript, React, Next.js, Node.js, MongoDB, Firebase, Vision Transformers, Grad-CAM, Gemini/LLM APIs, Docker/Git, and Vercel.";
  }
  if (lower.includes("contact") || lower.includes("email") || lower.includes("discord")) {
    return "Email: garggourav647@gmail.com · Discord: 510432 · X: @ntgourav · GitHub: gourav112gg · LinkedIn: gourav-garg-418926304.";
  }
  if (lower.includes("education") || lower.includes("college") || lower.includes("cgpa")) {
    return "B.Tech CS (AI & Data Science) at Chandigarh Engineering College, CGC Jhanjeri (Aug 2025 – Jun 2029) with a 9.0/10 CGPA.";
  }
  return "I can share details on Gourav's projects (VendorOS, SatQuery AI, NeuroScan, AirQR), experience at ReadyNest & CodeZen, skills, education, or contact info!";
}

document.getElementById("chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;
  const userDiv = document.createElement("div");
  userDiv.className = "bubble user";
  userDiv.textContent = text;
  chatMessages.appendChild(userDiv);
  input.value = "";
  setTimeout(() => {
    const botDiv = document.createElement("div");
    botDiv.className = "bubble bot";
    botDiv.textContent = replyTo(text);
    chatMessages.appendChild(botDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 260);
});

// Scroll BlurFade Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".blur-fade").forEach((el) => observer.observe(el));

// FlickeringGrid Top Canvas
const canvas = document.getElementById("flicker-grid");
const ctx = canvas.getContext("2d");
let cells = [];
function resizeGrid() {
  canvas.width = window.innerWidth;
  canvas.height = 140;
  const size = 4;
  const gap = 8;
  const cols = Math.ceil(canvas.width / (size + gap));
  const rows = Math.ceil(canvas.height / (size + gap));
  cells = Array.from({ length: cols * rows }, () => Math.random() * 0.16);
}
resizeGrid();
window.addEventListener("resize", resizeGrid);

function drawGrid() {
  const rgb = getComputedStyle(document.documentElement).getPropertyValue("--grid-dot").trim() || "255,255,255";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const size = 4;
  const gap = 8;
  const cols = Math.ceil(canvas.width / (size + gap));
  for (let i = 0; i < cells.length; i++) {
    if (Math.random() < 0.04) cells[i] = Math.random() * 0.24;
    const x = (i % cols) * (size + gap);
    const y = Math.floor(i / cols) * (size + gap);
    ctx.fillStyle = `rgba(${rgb}, ${cells[i].toFixed(3)})`;
    ctx.fillRect(x, y, size, size);
  }
  requestAnimationFrame(drawGrid);
}
drawGrid();
