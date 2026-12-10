export type TimelineItem = {
  id: string;
  title: string;
  date: string;
  year: 2024 | 2025 | 2026;
  kind: "Education" | "Experience" | "Project";
  summary: string;
  metrics: string[];
  technologies: string[];
  demoUrl?: string;
  videoUrl?: string;
  sourceUrl?: string;
};

// Add or edit timeline entries here; the UI is generated entirely from this list.
export const timeline: TimelineItem[] = [
  {
    id: "education",
    title: "Banasthali Vidyapith",
    date: "2024 — 2026",
    year: 2024,
    kind: "Education",
    summary: "BCA graduate focused on full-stack engineering and applied AI.",
    metrics: ["8.6 CGPA", "BCA", "2023–2026"],
    technologies: ["Computer Science", "Software Engineering", "Data Structures"],
  },
  {
    id: "ocean-friends",
    title: "Ocean Friends",
    date: "Jan — May 2025",
    year: 2025,
    kind: "Experience",
    summary: "Analyzed missing ERA records in BigQuery to identify claims tied to a 100,000-claim recovery, then automated recurring exception and stakeholder reporting.",
    demoUrl: "https://oceanfriends.ai/",
    metrics: ["100,000 claims recovered", "ERA gaps traced", "3 report types automated", "BigQuery"],
    technologies: ["BigQuery", "Data Analysis", "Automation"],
  },
  {
    id: "interstate",
    title: "Interstate",
    date: "1 yr 4 mos · Aug 2025 — Nov 2026",
    year: 2025,
    kind: "Experience",
    summary: "Built multi-chain trading experiences and reliable Go, Redis, and EVM data services.",
    metrics: ["4 chains", "1,064 wallets", "56 venues", "53 integrations"],
    technologies: ["React", "TypeScript", "Go", "Redis", "WebSockets"],
    demoUrl: "https://interstate.trade/landing",
  },
  {
    id: "funshiksha",
    title: "FunShiksha",
    date: "Smart India Hackathon · 2025",
    year: 2025,
    kind: "Project",
    summary: "Created an offline-first multilingual STEM learning experience for rural students.",
    metrics: ["Top 45 nationally", "3–4 day build", "Offline-first"],
    technologies: ["React", "Node.js", "PWA", "Multilingual"],
    demoUrl: "https://zesty-valkyrie-025e82.netlify.app",
    videoUrl: "https://docs.google.com/videos/d/1W_oHag32VRjUVw7pcY6Fx4RZJfFEIlVgn2zs_PvxwfM/edit?usp=drive_link",
    sourceUrl: "https://github.com/meshreyy/MY-SIH-2025",
  },
  {
    id: "supplychain-copilot",
    title: "SupplyChain Copilot",
    date: "2026",
    year: 2026,
    kind: "Project",
    summary: "A shipment-risk decision tool that combines deterministic allocation with policy-grounded AI explanations.",
    metrics: ["248 orders analyzed", "67 at risk", "1,046 units short", "50 shipments"],
    technologies: ["Python", "Streamlit", "Firestore", "OpenAI", "BM25 RAG"],
    demoUrl: "https://supplychain-copilot-252e.onrender.com",
    sourceUrl: "https://github.com/meshreyy/evidence-ai",
  },
  {
    id: "perp-cex",
    title: "Perp CEX",
    date: "May — Aug 2026",
    year: 2026,
    kind: "Project",
    summary: "An event-driven perpetual futures exchange with live order matching and margin checks.",
    metrics: ["Real-time matching", "Margin checks", "Redis Streams"],
    technologies: ["TypeScript", "React", "Node.js", "Express", "Redis Streams"],
    demoUrl: "https://prep-cex-backend.vercel.app/",
    sourceUrl: "https://github.com/meshreyy/prep_cex",
  },
];
