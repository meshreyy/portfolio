import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import ofLogo from "@/components/ui/of_profile.png";
import sihLogo from "@/components/ui/sih.png";
import bvLogo from "@/components/ui/bv.png";
import perpLogo from "@/components/ui/perp_photo.png";
import funshikshaLogo from "@/components/ui/funshiksha_photo.png";
import interstateLogo from "@/components/ui/interstate.png";

export const DATA = {
  name: "Shreya Jha",
  initials: "SJ",
  url: "https://github.com/meshreyy",
  location: "India",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "Full-stack software engineer building real-time trading applications and AI-powered tools with React, TypeScript, Go, Redis, and Python.",
  summary:
    "Full-stack software engineer with 1+ year of experience building real-time trading applications using React, TypeScript, Go, and Redis. At [Interstate](https://interstate.trade/landing), I built multi-chain trading experiences, backend integrations, and resumable data pipelines. I also build AI-powered applications with Python, OpenAI, and retrieval-augmented generation (RAG), including a [SupplyChain Copilot](/#projects). Outside work, I’m building a [perpetual futures exchange](/#projects) with TypeScript, React, Node.js, and Redis Streams.",
  avatarUrl: "/profile_photo.webp",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript" },
    { name: "Go" },
    { name: "Node.js", icon: Nodejs },
    { name: "Express" },
    { name: "Python", icon: Python },
    { name: "Redis Streams" },
    { name: "Postgres", icon: Postgresql },
    { name: "Prisma" },
    { name: "WebSockets" },
    { name: "Tailwind CSS" },
    { name: "Docker", icon: Docker },
    { name: "BigQuery" },
    { name: "Supabase" },
    { name: "EVM" },
    { name: "ERC-20" },
    { name: "RPC" },
    { name: "Git" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "/Shreya_Jha.pdf",
      icon: FileTextIcon,
      label: "Resume",
    },
  ],
  contact: {
    email: "iamjhashreya@gmail.com",
    tel: "+917014706401",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/meshreyy",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shreyajha02/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Shreyaa0207",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:iamjhashreya@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Interstate",
      href: "https://interstate.trade/landing",
      badges: [],
      location: "Remote",
      title: "Full Stack Engineer",
      logoUrl: interstateLogo,
      start: "August 2025",
      end: "November 2026",
      description:
        "Built React product features and connected them to Go indexers, Redis-backed token services, and REST/WebSocket APIs across a multi-chain trading product.",
      highlights: [
        "Unified four live feeds—Solana, BNB, Base, and Robinhood—in the Trenches view while preserving chain-specific filters, trade routes, and quick-buy behavior.",
        "Added quote-token badges that hide native-token legs and link to quote charts only when OHLC candles are available.",
        "Connected holder-count provenance across four EVM chains by integrating Go indexers, Redis token services, REST/WebSocket APIs, and React clients.",
        "Supported 56 venues and validated 53 smart-contract integrations with reusable chain/launchpad UI, typed configuration, and automated tests.",
        "Prevented duplicate records across 1,064 KOL wallet ingestions using strict address validation and transactional upserts.",
        "Made ERC-20 balance backfills resumable through incremental watermarks, reconciliation, adaptive RPC scanning, and execution-budget planning."
      ],
    },
    {
      company: "Ocean Friends",
      href: "https://oceanfriends.ai/",
      badges: [],
      location: "Remote",
      title: "Data Analyst",
      logoUrl: ofLogo,
      start: "January 2025",
      end: "May 2025",
      description:
        "Used BigQuery to trace missing ERA records and identify affected claims; the analysis supported recovery of 100,000 claims and recurring data-quality reporting.",
      highlights: [
        "Helped identify records associated with the recovery of 100,000 claims by tracing missing Electronic Remittance Advice (ERA) data in BigQuery.",
        "Automated recurring reports, exception alerts, and stakeholder emails to reduce manual data extraction and reporting work."
      ],
    },
  ],
  education: [
    {
      school: "Banasthali Vidyapith University",
      href: "https://www.banasthali.org/",
      degree: "Bachelor of Computer Applications (BCA) · CGPA 8.6",
      logoUrl: bvLogo,
      start: "2023",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "SupplyChain Copilot",
      href: "https://supplychain-copilot-252e.onrender.com",
      dates: "2026",
      active: true,
      description:
        "Built a Python and Streamlit decision-support app backed by Firestore for investigating delayed inbound shipments. Deterministic allocation analyzed 248 synthetic orders across 50 shipments, identifying 67 at-risk orders and 1,046 uncovered units. BM25 retrieves relevant policy passages for bounded OpenAI explanations; validated facts and escalation rules remain under Python control.",
      technologies: ["Python", "Streamlit", "Firestore", "OpenAI API", "BM25", "pytest"],
      links: [
        { type: "Website", href: "https://supplychain-copilot-252e.onrender.com", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/meshreyy/evidence-ai", icon: <Icons.github className="size-3" /> },
      ],
      image: "/supplychain-copilot.png",
      video: "",
    },
    {
      title: "Perp CEX",
      href: "https://prep-cex-backend.vercel.app/",
      dates: "May 2026 - August 2026",
      active: true,
      description:
        "Developed a TypeScript perpetual futures exchange with a React trading interface, Node.js and Express API, real-time order matching, and margin checks. Redis Streams carries orders, fills, and position updates between services.",
      technologies: ["TypeScript", "React", "Node.js", "Express", "Redis Streams"],
      links: [
        { type: "Website", href: "https://prep-cex-backend.vercel.app/", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/meshreyy/prep_cex", icon: <Icons.github className="size-3" /> },
      ],
      image: perpLogo,
      video: "",
    },
    {
      title: "FunShiksha",
      href: "https://zesty-valkyrie-025e82.netlify.app",
      dates: "2025",
      active: true,
      description:
        "Collaborated on a multilingual STEM app for rural students using React, Node.js, and Lovable. Delivered offline lessons and a teacher dashboard to track progress and learning gaps in 3–4 days; the team placed in the national top 45 at Smart India Hackathon 2025.",
      technologies: ["React", "Node.js", "PWA", "Offline learning"],
      links: [
        { type: "Website", href: "https://zesty-valkyrie-025e82.netlify.app", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/meshreyy/MY-SIH-2025", icon: <Icons.github className="size-3" /> },
      ],
      image: funshikshaLogo,
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Smart India Hackathon 2025",
      dates: "October - November 2025",
      location: "India",
      description:
        "Built FunShiksha, an offline-first multilingual PWA for rural STEM education with dynamic translation and a teacher dashboard. Selected among the Top 45 teams nationwide; delivered in 3–4 days with a 6-member team.",
      image: sihLogo,
      win: "Top 45 Nationwide",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://zesty-valkyrie-025e82.netlify.app/class-selection",
        },
        {
          title: "Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://docs.google.com/videos/d/1W_oHag32VRjUVw7pcY6Fx4RZJfFEIlVgn2zs_PvxwfM/edit?usp=drive_link",
        },
      ],
    },
  ],
} as const;
