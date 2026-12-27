"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Copy,
  Home,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sun,
  X,
} from "lucide-react";

const EXPERIENCES = [
  {
    abbr: "RN",
    gradient: "from-sky-600 to-cyan-400",
    org: "ReadyNest Corp.",
    role: "Summer Intern – Full-Stack & Data Analytics",
    date: "Jun 2026 – Jul 2026",
    location: "Mohali, Punjab (Hybrid)",
    bullets: [
      "Part of a six-person team that built VendorOS, owning the Super Admin Portal, security layer, PRD, TRD, and landing pages.",
      "Hardened the platform with JWT auth, RBAC, AES-256-GCM encryption, and Razorpay webhook signature verification.",
      "Root-caused and fixed a production auth outage triggered by an unplanned Firestore-to-MongoDB migration.",
    ],
  },
  {
    abbr: "CZ",
    gradient: "from-purple-600 to-fuchsia-400",
    org: "CodeZen Community",
    role: "Marketing Team Lead (promoted from Content Lead)",
    date: "Aug 2026 – Present",
    location: "Sahibzada Ajit Singh Nagar, Punjab (Hybrid)",
    bullets: [
      "Promoted to lead the marketing team; own brand strategy, content calendar, and graphic design.",
      "Grew reach and community engagement across events and social channels.",
    ],
  },
  {
    abbr: "CZ",
    gradient: "from-emerald-600 to-teal-400",
    org: "CodeZen Community",
    role: "Technical Team Member – Web Development",
    date: "Feb 2026 – Present",
    location: "India",
    bullets: [
      "Contribute to the community web platform and Codezen-Ecosystem (TypeScript) codebase alongside the core tech team.",
    ],
  },
  {
    abbr: "WZ",
    gradient: "from-amber-600 to-yellow-400",
    org: "Wiztron CGC Jhanjeri",
    role: "Coordinator (Marketing & Project Management)",
    date: "Aug 2025 – Aug 2026",
    location: "India (Hybrid)",
    bullets: [
      "Coordinated campus tech events and marketing campaigns, managing timelines, volunteers, and deliverables.",
    ],
  },
  {
    abbr: "JS",
    gradient: "from-teal-600 to-cyan-400",
    org: "JEEsociety (Freelance, Remote)",
    role: "Content Development Intern",
    date: "Sep 2025 – Jan 2026",
    location: "Punjab, India",
    bullets: [
      "Produced research-backed educational content and documentation using Canva and structured writing workflows.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    ring: "border-emerald-500/40",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL", "HTML/CSS"],
  },
  {
    title: "Frontend",
    ring: "border-sky-500/40",
    items: ["React", "Next.js", "Vite", "Leaflet", "Expo / React Native"],
  },
  {
    title: "Backend & Data",
    ring: "border-violet-500/40",
    items: ["Node.js", "Express", "MongoDB", "Firebase", "Supabase", "MySQL", "REST APIs", "JWT", "RBAC"],
  },
  {
    title: "AI / ML",
    ring: "border-amber-500/40",
    items: ["Vision Transformers", "Grad-CAM", "LLM / Gemini API", "Agentic Workflows", "NumPy", "Pandas"],
  },
  {
    title: "Tools & Cloud",
    ring: "border-zinc-500/35",
    items: ["Git", "GitHub Actions", "Vercel", "Render", "Netlify", "Power BI", "Figma", "Canva"],
  },
];

type ProjectCategory = "All" | "AI / ML" | "Full-Stack" | "Systems";

const PROJECTS: {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  label: string;
  year: string;
  gradient: string;
  desc: string;
  tags: string[];
  brief: string;
  features: string[];
  challenge: string;
}[] = [
  {
    title: "VendorOS",
    category: "Full-Stack",
    label: "AI Operations SaaS",
    year: "2026",
    gradient: "from-sky-900 via-slate-900 to-zinc-950",
    desc: "AI-powered operations platform for small manufacturers with payments, RBAC, and Gemini features.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Gemini"],
    brief: "Owned the Super Admin Portal and security layer while contributing the PRD, TRD, and landing pages at ReadyNest Corp.",
    features: [
      "JWT auth paired with granular Role-Based Access Control (RBAC).",
      "AES-256-GCM encryption for sensitive operational records.",
      "Razorpay webhook signature verification & Gemini-assisted ops.",
    ],
    challenge: "Resolved a live production authentication outage caused by an unplanned Firestore-to-MongoDB migration via phased debugging.",
  },
  {
    title: "OppMap BI",
    category: "Full-Stack",
    label: "Geospatial Analytics",
    year: "2026",
    gradient: "from-emerald-900 via-slate-900 to-zinc-950",
    desc: "Full-stack competitive-intelligence dashboard with an interactive Leaflet map of Bathinda F&B businesses.",
    tags: ["TypeScript", "React", "Leaflet", "Vercel"],
    brief: "Surfaces digital-presence gaps and local market opportunities across Bathinda food & beverage businesses.",
    features: [
      "Interactive Leaflet map with layered category filtering.",
      "Digital-presence gap scoring across local listings.",
      "Deployed responsively on Vercel.",
    ],
    challenge: "Kept dense corridor markers fast and legible with zoom-aware clustering and clean filter controls.",
  },
  {
    title: "Forewise / BI-Intel",
    category: "AI / ML",
    label: "Business Intelligence",
    year: "2026",
    gradient: "from-violet-900 via-slate-900 to-zinc-950",
    desc: "Predictive-analytics BI dashboard documenting why genuine forecasting requires two time-separated snapshots.",
    tags: ["TypeScript", "Analytics", "React"],
    brief: "Delivers decision-ready BI visuals while refusing to fabricate unsupported single-snapshot forecasts.",
    features: [
      "KPI breakdown & comparative snapshot diagnostics.",
      "Explicit methodological guardrails for honest analytics.",
    ],
    challenge: "Communicated statistical uncertainty clearly right inside the dashboard UX.",
  },
  {
    title: "SatQuery AI",
    category: "AI / ML",
    label: "Vision-Language AI",
    year: "2026",
    gradient: "from-amber-900 via-slate-900 to-zinc-950",
    desc: "Agentic vision-language assistant answering plain-English questions about satellite imagery (SIH 2026).",
    tags: ["VLM", "Agentic AI", "Python"],
    brief: "Smart India Hackathon (SIH) 2026 entry built as team Ravikishan_Phantoms.",
    features: [
      "Plain-English Q&A over earth-observation satellite imagery.",
      "Agentic multi-step query decomposition.",
    ],
    challenge: "Maintained spatial grounding across high-resolution scenes using tiled inspection.",
  },
  {
    title: "NeuroScan",
    category: "AI / ML",
    label: "Medical Vision AI",
    year: "2026",
    gradient: "from-rose-900 via-slate-900 to-zinc-950",
    desc: "Brain-cancer detection built on a pretrained Hiera Vision Transformer with Grad-CAM explainability.",
    tags: ["Python", "Hiera ViT", "Grad-CAM"],
    brief: "Built for a showcase event to make deep medical predictions visually interpretable.",
    features: [
      "Pretrained Hiera Vision Transformer inference.",
      "Grad-CAM saliency overlays highlighting key regions.",
    ],
    challenge: "Paired raw predictions with intuitive heatmap overlays for non-technical reviewers.",
  },
  {
    title: "AirQR",
    category: "Systems",
    label: "Offline-First P2P",
    year: "2026",
    gradient: "from-teal-900 via-slate-900 to-zinc-950",
    desc: "Fully offline peer-to-peer file transfer using fountain-coded animated QR codes.",
    tags: ["Vite", "React", "TypeScript", "BC-UR", "Capacitor"],
    brief: "Zero Wi-Fi, Bluetooth, or cloud dependency — recovers reliably even when camera frames drop.",
    features: [
      "BC-UR fountain coding for dropped-frame resilience.",
      "Cross-platform mobile packaging via Capacitor.",
    ],
    challenge: "Handled glare and missed frames by reconstructing payloads from any sufficient frame subset.",
  },
];

const ACHIEVEMENTS = [
  { title: "3rd Position — MATLAB & Simulink Project Competition", sub: "CGC University, Mohali · IEEE Student Branch & Electrovision Club", date: "2026" },
  { title: "Build2Fly – Drone Assembly & Integration Bootcamp (28/30)", sub: "NIT Jalandhar × CGC University, Mohali (MeitY)", date: "Sep 2026" },
  { title: "Java Programming Fundamentals", sub: "Infosys Springboard · Verified on Wingspan", date: "Sep 2026" },
  { title: "Real-World API Integration using Java", sub: "Tensorik Technologies Pvt. Ltd. (verify/17556f)", date: "May 2026" },
  { title: "IBM SkillsBuild — Data Fundamentals & GenAI Analytics", sub: "IBM Digital Credentials (2x)", date: "2026" },
  { title: "CodeZen & CSE Workshop Coordination (4x)", sub: "Python Bootcamp, Bug Bounty, Java API, Python Meets GenAI", date: "2026" },
  { title: "Letter of Recommendation — Data Analytics Intern", sub: "ReadyNest Corp. (Ref: RN/LOR/2026/DA029)", date: "Aug 2026" },
  { title: "Letter of Promotion — Marketing Lead", sub: "CodeZen Community (Ref: CZ/PROM/2026/ML008)", date: "Aug 2026" },
  { title: "Smart India Hackathon (SIH) 2026", sub: "Team Ravikishan_Phantoms (SatQuery AI)", date: "2026" },
  { title: "NCC “A” Certificate", sub: "National Cadet Corps (India)", date: "2023" },
];

const NOTES = [
  { num: "01.", title: "Shipping VendorOS: RBAC, AES-256-GCM & Live Migration Recovery", date: "2026-07-28" },
  { num: "02.", title: "AirQR: Offline P2P File Transfer with Fountain-Coded QR Streams", date: "2026-05-14" },
  { num: "03.", title: "Why Forewise Refuses to Fake Forecasts", date: "2026-04-02" },
];

const SOCIALS = [
  { name: "LinkedIn", handle: "@gourav-garg-418926304", href: "https://www.linkedin.com/in/gourav-garg-418926304" },
  { name: "GitHub", handle: "@gourav112gg", href: "https://github.com/gourav112gg" },
  { name: "Instagram", handle: "@var_gouravx", href: "https://www.instagram.com/var_gouravx" },
  { name: "X / Twitter", handle: "@ntgourav", href: "https://x.com/ntgourav" },
  { name: "Discord", handle: "510432", copy: "510432" },
  { name: "Spotify", handle: "@Gourav Garg", href: "https://open.spotify.com/user/31kl3vddq2meigbwzefkzii5ou2y" },
  { name: "Email", handle: "garggourav647@gmail.com", href: "mailto:garggourav647@gmail.com" },
];

function FlickeringGrid({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 4;
    const gap = 8;
    let cells: number[] = [];
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 140;
      const cols = Math.ceil(canvas.width / (size + gap));
      const rows = Math.ceil(canvas.height / (size + gap));
      cells = Array.from({ length: cols * rows }, () => Math.random() * 0.16);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / (size + gap));
      const rgb = isDark ? "255,255,255" : "10,10,13";
      for (let i = 0; i < cells.length; i++) {
        if (Math.random() < 0.04) cells[i] = Math.random() * 0.22;
        const x = (i % cols) * (size + gap);
        const y = Math.floor(i / cols) * (size + gap);
        ctx.fillStyle = `rgba(${rgb},${cells[i].toFixed(3)})`;
        ctx.fillRect(x, y, size, size);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[140px] w-full [mask-image:linear-gradient(to_bottom,black_25%,transparent_100%)]"
    />
  );
}

export default function MobilePortfolio() {
  const [isDark, setIsDark] = useState(false);
  const [clock, setClock] = useState("--:--:-- -- IST");
  const [openExp, setOpenExp] = useState<number | null>(0);
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedProjIdx, setSelectedProjIdx] = useState<number | null>(null);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [cmsProfile, setCmsProfile] = useState({
    name: "Gourav Garg",
    roleTitle: "B.Tech CS (AI & Data Science) · Full-Stack & AI Engineer shipping end-to-end products from architecture to production.",
    location: "Punjab, India",
    availabilityText: "Available for opportunity",
    email: "garggourav647@gmail.com",
    githubUrl: "https://github.com/gourav112gg",
    linkedinUrl: "https://www.linkedin.com/in/gourav-garg-418926304",
    instagramUrl: "https://www.instagram.com/var_gouravx",
    xUrl: "https://x.com/ntgourav",
    discordHandle: "510432",
    spotifyUrl: "https://open.spotify.com/user/31kl3vddq2meigbwzefkzii5ou2y",
  });
  const [cmsVisibility, setCmsVisibility] = useState<Record<string, boolean>>({});
  const [messages, setMessages] = useState<
    { role: "bot" | "user"; text: string }[]
  >([
    {
      role: "bot",
      text: "Hi! I’m Gourav’s AI assistant. Ask me about VendorOS, SatQuery AI, NeuroScan, AirQR, skills, experience, or contact details.",
    },
  ]);

  useEffect(() => {
    fetch("/api/content", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.content?.profile) {
          setCmsProfile((prev) => ({
            ...prev,
            ...data.content.profile,
          }));
        }
        if (data?.content?.sectionVisibility) {
          setCmsVisibility(data.content.sectionVisibility);
        }
      })
      .catch(() => {
        // Keep defaults
      });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setClock(`${formatted} IST`);
      } catch {
        setClock("IST");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const filteredProjects = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  const handleCopyDiscord = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      // Ignore
    }
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2000);
  };

  const replyTo = (q: string) => {
    const lower = q.toLowerCase();
    if (lower.includes("project") || lower.includes("vendor")) {
      return "Gourav built VendorOS (ReadyNest Corp.), OppMap BI, Forewise / BI-Intel, SatQuery AI (SIH 2026), NeuroScan (Hiera ViT + Grad-CAM), and AirQR (offline fountain-coded QR transfer).";
    }
    if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech")) {
      return "Core stack: Python, TypeScript, React, Next.js, Node.js, MongoDB, Firebase, Vision Transformers, Grad-CAM, Gemini API, and Vercel.";
    }
    if (lower.includes("contact") || lower.includes("email") || lower.includes("discord")) {
      return "Email: garggourav647@gmail.com · Discord: 510432 · X: @ntgourav · GitHub: gourav112gg · LinkedIn: gourav-garg-418926304.";
    }
    if (lower.includes("education") || lower.includes("college") || lower.includes("cgpa")) {
      return "B.Tech CS (AI & Data Science) at Chandigarh Engineering College, CGC Jhanjeri (Aug 2025 – Jun 2029) with a 9.0/10 CGPA.";
    }
    return "Ask me about Gourav’s projects, experience at ReadyNest & CodeZen, skills, education, or how to reach him!";
  };

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: replyTo(text) },
    ]);
    setChatInput("");
  };

  const activeProject =
    selectedProjIdx !== null ? PROJECTS[selectedProjIdx] : null;

  const liveSocials = [
    { name: "LinkedIn", handle: "@gouravgarg", href: cmsProfile.linkedinUrl },
    { name: "GitHub", handle: "@gouravgarg", href: cmsProfile.githubUrl },
    { name: "Instagram", handle: "@gouravgarg", href: cmsProfile.instagramUrl },
    { name: "X / Twitter", handle: "@gouravgarg", href: cmsProfile.xUrl },
    { name: "Discord", handle: "@gouravgarg", copy: cmsProfile.discordHandle || "510432" },
    { name: "Spotify", handle: "@gouravgarg", href: cmsProfile.spotifyUrl },
    { name: "Email", handle: cmsProfile.email, href: `mailto:${cmsProfile.email}` },
  ];

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#060608] text-zinc-950 dark:text-zinc-100">
      <FlickeringGrid isDark={isDark} />

      <main className="relative z-10 mx-auto max-w-2xl px-5 pt-14 pb-32 flex flex-col gap-11">
        {/* HERO */}
        <motion.section
          id="hero"
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tighter leading-none">
                {cmsProfile.name}
              </h1>
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-label="Verified">
                <path
                  fill="#1DA1F2"
                  d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"
                />
              </svg>
            </div>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {cmsProfile.roleTitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400 pt-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {cmsProfile.availabilityText}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {cmsProfile.location}
              </span>
              <span className="font-mono-code">{clock}</span>
            </div>
          </div>

          <div className="relative shrink-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="rounded-full p-[3px] bg-[conic-gradient(from_0deg,#38bdf8,#a855f7,#22c55e,#38bdf8)]"
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 border-[3px] border-white dark:border-[#060608] text-3xl font-extrabold tracking-tight"
              >
                GG
              </motion.div>
            </motion.div>
            <a
              href="#contact"
              aria-label="Contact"
              className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/15 bg-white dark:bg-zinc-900 shadow-lg hover:scale-105 transition-transform"
            >
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </motion.section>

        {/* ABOUT */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-3"
        >
          <h2 className="text-2xl font-bold tracking-tight">About</h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            B.Tech Computer Science (AI &amp; Data Science) student at Chandigarh Engineering College, CGC Jhanjeri (<strong className="text-zinc-950 dark:text-white">9.0/10 CGPA</strong>). Built <strong className="text-zinc-950 dark:text-white">VendorOS</strong> at <strong className="text-zinc-950 dark:text-white">ReadyNest Corp.</strong>, alongside computer vision (<strong className="text-zinc-950 dark:text-white">NeuroScan</strong>), agentic satellite AI (<strong className="text-zinc-950 dark:text-white">SatQuery AI</strong>), geospatial BI (<strong className="text-zinc-950 dark:text-white">OppMap BI</strong>), and offline-first P2P transfer (<strong className="text-zinc-950 dark:text-white">AirQR</strong>). Also lead marketing and contribute on the technical team at <strong className="text-zinc-950 dark:text-white">CodeZen Community</strong>.
          </p>
        </motion.section>

        {/* WORK EXPERIENCE */}
        <section id="work" className="space-y-3.5">
          <h2 className="text-2xl font-bold tracking-tight">Work Experience</h2>
          <div className="space-y-2.5">
            {EXPERIENCES.map((item, idx) => {
              const isOpen = openExp === idx;
              return (
                <div
                  key={`${item.org}-${item.role}`}
                  className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 overflow-hidden transition-colors hover:border-zinc-400 dark:hover:border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => setOpenExp(isOpen ? null : idx)}
                    className="w-full flex items-center gap-3.5 p-4 text-left"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.gradient} font-mono-code text-xs font-bold text-white`}
                    >
                      {item.abbr}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <strong className="text-sm font-semibold truncate">{item.org}</strong>
                        <span className="font-mono-code text-[11px] text-zinc-500 whitespace-nowrap">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-zinc-200 dark:border-white/10 px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
                          <p className="font-mono-code text-[11px] text-zinc-500">{item.location}</p>
                          <ul className="list-disc pl-4 space-y-1">
                            {item.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="space-y-3.5">
          <h2 className="text-2xl font-bold tracking-tight">Education</h2>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-400 font-mono-code text-xs font-bold text-white">
                CE
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="text-sm font-semibold">Chandigarh Engineering College, CGC Jhanjeri</strong>
                  <span className="font-mono-code text-[11px] text-zinc-500">Aug 2025 – Jun 2029</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  B.Tech in Computer Science (AI &amp; Data Science) · CGPA: 9.0/10
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-600 to-yellow-400 font-mono-code text-xs font-bold text-white">
                DV
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="text-sm font-semibold">DAV Schools Network</strong>
                  <span className="font-mono-code text-[11px] text-zinc-500">Apr 2022 – Mar 2023</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Matriculation (Class X) · NCC “A” Certificate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
          <div className="space-y-4">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title}>
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  {g.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border ${g.ring} bg-zinc-50 dark:bg-zinc-900/70 px-3 py-1 text-xs font-medium hover:scale-[1.04] transition-transform`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
            <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3.5 py-1 text-xs font-semibold">
              My Projects
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
          </div>

          <div className="text-center space-y-1.5">
            <h2 className="text-3xl font-bold tracking-tight">Check out my latest work</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Filter by focus area or tap any card to open its full case study.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {(["All", "AI / ML", "Full-Stack", "Systems"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 font-mono-code text-xs transition-all ${
                  filter === cat
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold"
                    : "border border-zinc-200 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p) => {
                const origIdx = PROJECTS.findIndex((x) => x.title === p.title);
                return (
                  <motion.article
                    layout
                    key={p.title}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => setSelectedProjIdx(origIdx)}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/60 hover:-translate-y-1 hover:border-zinc-400 dark:hover:border-white/30 transition-all flex flex-col"
                  >
                    <div className={`h-28 bg-gradient-to-br ${p.gradient} p-3.5 flex flex-col justify-between text-white`}>
                      <div className="flex justify-between items-center font-mono-code text-[10px] opacity-80">
                        <span>{p.label}</span>
                        <span>{p.year}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <strong className="text-base font-bold tracking-tight">{p.title}</strong>
                        <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                    <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3">
                        {p.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-zinc-200 dark:border-white/10 px-2 py-0.5 font-mono-code text-[10px] text-zinc-600 dark:text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
            <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3.5 py-1 text-xs font-semibold">
              Achievements
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-center">Hackathons &amp; Certifications</h2>
          <div className="space-y-2.5">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.title}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 px-4 py-3.5"
              >
                <div>
                  <strong className="text-sm font-semibold">{a.title}</strong>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{a.sub}</p>
                </div>
                <span className="font-mono-code text-[11px] text-zinc-500 shrink-0">{a.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ENGINEERING NOTES */}
        {cmsVisibility.latestStories !== false && (
        <section id="notes" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Engineering Notes</h2>
            <span className="font-mono-code text-[11px] text-zinc-500">03 Dispatches</span>
          </div>
          <div className="border-t border-zinc-200 dark:border-white/10">
            {NOTES.map((n) => (
              <div
                key={n.num}
                className="flex items-baseline justify-between gap-4 py-3.5 border-b border-zinc-200 dark:border-white/10"
              >
                <div className="flex gap-2.5 items-baseline">
                  <span className="font-mono-code text-xs text-zinc-500">{n.num}</span>
                  <span className="text-sm font-medium">{n.title}</span>
                </div>
                <span className="font-mono-code text-[11px] text-zinc-500 shrink-0">{n.date}</span>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* CONTACT */}
        <section id="contact" className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
            <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3.5 py-1 text-xs font-semibold">
              Contact
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/15 to-transparent" />
          </div>
          <div className="text-center space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">Get in Touch</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Open to internships, collaborations, and ambitious builds.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {liveSocials.map((s) =>
              s.copy ? (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => handleCopyDiscord(s.copy!)}
                  className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 px-4 py-3 text-left hover:border-zinc-950 dark:hover:border-white transition-all"
                >
                  <div>
                    <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500">
                      {s.name}
                    </p>
                    <p className="text-sm font-semibold">{copiedDiscord ? "Copied: 510432" : s.handle}</p>
                  </div>
                  {copiedDiscord ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-zinc-400" />
                  )}
                </button>
              ) : (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.href?.startsWith("http") ? "_blank" : undefined}
                  rel={s.href?.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/50 px-4 py-3 hover:border-zinc-950 dark:hover:border-white transition-all"
                >
                  <div className="min-w-0">
                    <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500">
                      {s.name}
                    </p>
                    <p className="text-sm font-semibold truncate">{s.handle}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </a>
              )
            )}
          </div>
        </section>

        <footer className="text-center font-mono-code text-[11px] text-zinc-500 pt-2">
          © 2026 Gourav Garg · Built with Next.js 16 &amp; Tailwind CSS 4
        </footer>
      </main>

      {/* PERSISTENT MACOS FLOATING BOTTOM DOCK */}
      <nav
        aria-label="Quick Dock"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 rounded-full border border-zinc-200/80 dark:border-white/15 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-2xl px-2.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
      >
        <a href="#hero" title="Home" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all">
          <Home className="w-4 h-4" />
        </a>
        <a href="#projects" title="Projects" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all">
          <LayoutGrid className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/gourav-garg-418926304"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          title="Ask Gourav AI"
          className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all"
        >
          <Bot className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
        </button>
        <a
          href="mailto:garggourav647@gmail.com"
          title="Email"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all"
        >
          <Mail className="w-4 h-4" />
        </a>
        <span className="h-5 w-px bg-zinc-300 dark:bg-white/15 mx-0.5" />
        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          title="Toggle Theme"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-200/70 dark:hover:bg-white/10 hover:-translate-y-1 transition-all"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </nav>

      {/* AI ASSISTANT POPOVER */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/15 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-4 py-3">
              <div>
                <p className="text-sm font-bold">Ask Gourav AI</p>
                <p className="text-[11px] text-zinc-500">Projects · Skills · Contact</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto p-3.5 space-y-2">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-2xl px-3 py-2 text-xs leading-relaxed max-w-[90%] ${
                    m.role === "user"
                      ? "ml-auto bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendChat} className="flex gap-2 border-t border-zinc-200 dark:border-white/10 p-2.5">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                className="flex-1 rounded-full border border-zinc-200 dark:border-white/15 bg-transparent px-3.5 py-2 text-xs outline-none"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROJECT CASE STUDY MODAL */}
      <AnimatePresence>
        {activeProject && selectedProjIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjIdx(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3 py-1 font-mono-code text-[10px] uppercase tracking-wider">
                  {activeProject.label} · {activeProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProjIdx(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className={`h-32 rounded-2xl bg-gradient-to-br ${activeProject.gradient} p-4 flex items-end text-white`}>
                <h3 className="text-2xl font-bold tracking-tight">{activeProject.title}</h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {activeProject.brief}
              </p>
              <div>
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">
                  Key Features
                </p>
                <ul className="list-disc pl-4 text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                  {activeProject.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">
                  Challenge &amp; Solution
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {activeProject.challenge}
                </p>
              </div>
              <div className="flex justify-between pt-3 border-t border-zinc-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedProjIdx((selectedProjIdx - 1 + PROJECTS.length) % PROJECTS.length)}
                  className="rounded-full border border-zinc-200 dark:border-white/15 px-4 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProjIdx((selectedProjIdx + 1) % PROJECTS.length)}
                  className="rounded-full border border-zinc-200 dark:border-white/15 px-4 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
