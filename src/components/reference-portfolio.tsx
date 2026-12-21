import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, FileText, ExternalLink, BrainCircuit, Code2, Mic, Radio } from "lucide-react";
import styles from "./reference-portfolio.module.css";

const projects = [
  { name: "Backtalk", category: "Voice AI · Interview practice", description: "A resume-led interview practice app with adaptive follow-up questions, editable live transcripts, browser voice playback, and a short practice debrief.", stack: ["Python", "Groq", "SQLite", "Web Speech API"], repo: "https://github.com/meshreyy/backtalk", live: "https://backtalk-evxq.onrender.com/", preview: "backtalk" },
  { name: "SupplyChain Copilot", category: "Applied AI · Decision support", description: "A shipment-risk analysis tool. On 248 synthetic orders and 50 shipments, it surfaced 67 at-risk orders and a 1,046-unit shortfall, with policy-grounded AI explanations.", stack: ["Python", "Streamlit", "Firestore", "BM25", "OpenAI"], repo: "https://github.com/meshreyy/evidence-ai", live: "https://supplychain-copilot-252e.onrender.com", image: "/supplychain-copilot.png" },
  { name: "Perps CEX", category: "Trading systems · Exchange simulation", description: "A perpetual futures exchange with real-time order matching and margin checks. Redis Streams carries orders, fills, and position updates between services.", stack: ["TypeScript", "Redis Streams", "WebSockets", "React"], repo: "https://github.com/meshreyy/prep_cex", live: "https://prep-cex-backend.vercel.app/", image: "/perp_photo.png" },
];

const prs = [
  { repo: "beenuar/AiSOC", title: "Add readiness checks for 5 dependent services", number: 1480, note: "Merged via #1489" },
  { repo: "beenuar/AiSOC", title: "Share PostgreSQL startup across 25 Actions workflows", number: 1434, note: "29 CI jobs" },
  { repo: "beenuar/AiSOC", title: "Preserve retries and checkpoints after partial failures", number: 1567, note: "Retry / connector reliability" },
  { repo: "beenuar/AiSOC", title: "Fix critical-event handling in Python connectors", number: 1411, note: "PagerDuty · Datadog · Tines · Lacework", extra: [1409, 1377, 1374] },
];

const stack = ["React", "TypeScript", "Go", "Python", "Node.js", "Redis", "PostgreSQL", "WebSockets", "OpenAI / RAG", "EVM"];
const techIconPaths: Record<string, string> = {
  React: "react", TypeScript: "typescript", Go: "go", Python: "python",
  "Node.js": "nodedotjs", Redis: "redis", PostgreSQL: "postgresql", EVM: "ethereum",
  SQLite: "sqlite", Streamlit: "streamlit", Firestore: "firebase",
};

function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const icon = techIconPaths[name];
  if (icon) return <Image src={`/tech-icons/${icon}.svg`} alt="" width={size} height={size} className={styles.techLogo} />;
  const Icon = name.includes("Speech") ? Mic : name.includes("Socket") ? Radio : name.includes("Groq") || name.includes("OpenAI") || name.includes("BM25") || name.includes("RAG") ? BrainCircuit : Code2;
  return <Icon aria-hidden="true" size={size} className={styles.genericTechIcon} />;
}

export default function ReferencePortfolio() {
  return <main className={styles.site} id="home">
    <div className={styles.gridBg} aria-hidden="true" />
    <div className={styles.container}>
      <header className={styles.nav}>
        <a href="#home" className={styles.navActive}>Home</a><a href="#about">About</a><a href="/Shreya_Jha.pdf" target="_blank" rel="noreferrer">Resume <ExternalLink size={12}/></a>
        <a href="mailto:iamjhashreya@gmail.com" className={styles.navContact}>Contact <ArrowUpRight size={13}/></a>
      </header>

      <section className={styles.intro}>
        <div className={styles.identity}>
          <Image className={styles.avatar} src="/profile_photo.webp" alt="Shreya Jha" width={74} height={88} priority />
          <div><h1>Shreya Jha</h1><p>Full-Stack Software Engineer</p></div>
        </div>
        <div className={styles.meta}>
          <div><span>LOCATION</span><p><MapPin size={15}/> Bengaluru, India</p></div>
          <div><span>EMAIL</span><p><Mail size={15}/><a href="mailto:iamjhashreya@gmail.com">iamjhashreya@gmail.com</a></p></div>
          <div><span>FOCUS</span><p>Trading systems · Applied AI</p></div>
        </div>
        <p className={styles.bio}>I build real-time trading products and practical AI applications. At Interstate, I worked across React interfaces, Go services, Redis, and REST/WebSocket APIs. I also build projects end to end, from the data and backend through to the user experience.</p>
        <div className={styles.socials}><a href="https://github.com/meshreyy" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/shreyajha02/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:iamjhashreya@gmail.com" aria-label="Email"><Mail/></a><a href="/Shreya_Jha.pdf" target="_blank" rel="noreferrer" aria-label="Resume"><FileText/></a></div>
      </section>

      <section className={styles.stackSection} aria-labelledby="stack-heading"><h2 className={styles.label} id="stack-heading">TECH STACK</h2><div className={styles.stack}>{stack.map(item=><span key={item} className={styles.stackItem}><TechIcon name={item} size={32}/><span>{item}</span></span>)}</div></section>

      <section className={styles.projects} id="work"><div className={styles.sectionTop}><h2 className={styles.label}>FEATURED PROJECTS</h2><a href="https://github.com/meshreyy" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={13}/></a></div><div className={styles.projectGrid}>{projects.map(project=><article className={styles.projectCard} key={project.name}><a href={project.live ?? project.repo} target="_blank" rel="noreferrer" className={styles.projectPreview} aria-label={`Open ${project.name}`}>
        {project.image ? <Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 700px) 100vw, 520px" /> : <div className={styles.backtalkPreview}><div className={styles.fakeTop}><span/><span/><span/><small>BACKTALK / PRACTICE SESSION</small></div><div className={styles.chat}><small>INTERVIEWER · PROJECT DISCUSSION</small><strong>Walk me through how your project works.</strong><p>Take a moment to think, then answer when you’re ready.</p><div className={styles.voice}><span>●</span><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><small>LISTENING</small></div><div className={styles.transcript}>Your answer appears here. Edit the transcript before sending.</div></div></div>}
        <span className={styles.previewOpen}><ArrowUpRight size={16}/></span></a><div className={styles.projectBody}><div className={styles.projectHeading}><h3>{project.name}</h3><span>{project.category}</span></div><p>{project.description}</p><div className={styles.projectTags}>{project.stack.map(tag=><span key={tag}><TechIcon name={tag} size={13}/>{tag}</span>)}</div><div className={styles.projectActions}>{project.live&&<a href={project.live} target="_blank" rel="noreferrer">Live preview <ExternalLink size={12}/></a>}<a href={project.repo} target="_blank" rel="noreferrer"><Github size={13}/> Source <ArrowUpRight size={12}/></a></div></div></article>)}</div></section>

      <section className={styles.openSource}><div className={styles.sectionTop}><h2 className={styles.label}>OPEN SOURCE</h2><span className={styles.accepted}>8 ACCEPTED CHANGES</span></div><div className={styles.prList}>{prs.map(pr=><article className={styles.prRow} key={pr.number}><span className={styles.prGlyph}>↗</span><div className={styles.prDetails}><span className={styles.repoName}>{pr.repo}</span><a href={`https://github.com/${pr.repo}/pull/${pr.number}`} target="_blank" rel="noreferrer">{pr.title}</a><small>{pr.note}{pr.extra?.map(number=><span key={number}> · <a href={`https://github.com/${pr.repo}/pull/${number}`} target="_blank" rel="noreferrer">#{number}</a></span>)}</small></div><a className={styles.prNumber} href={`https://github.com/${pr.repo}/pull/${pr.number}`} target="_blank" rel="noreferrer">#{pr.number} <ArrowUpRight size={12}/></a></article>)}</div><a className={styles.allContributions} href="https://github.com/beenuar/AiSOC/pulls?q=is%3Apr+author%3Ameshreyy" target="_blank" rel="noreferrer">View contributions on GitHub <ArrowUpRight size={13}/></a></section>

      <section className={styles.experience} id="experience"><h2 className={styles.label}>EXPERIENCE</h2><article className={styles.experienceItem}><div className={styles.expDot}/><div className={styles.expHead}><div><h3>Full-Stack Engineer <span>· Interstate</span></h3><p>Remote</p></div><time>Aug 2025 — Nov 2026</time></div><p className={styles.expSummary}>Built across a multi-chain trading product, from React trading views to Go indexers and Redis-backed services.</p><ul><li>Unified live feeds from 4 chains in one trading view with independent chain settings.</li><li>Connected holder-count provenance across 4 EVM chains through REST and WebSocket APIs.</li><li>Built a resumable update pipeline for 1,064 KOL wallets; standardized UI for 56 venues and tested 53 contract integrations.</li></ul></article><article className={styles.experienceItem}><div className={`${styles.expDot} ${styles.muted}`}/><div className={styles.expHead}><div><h3>Full Stack Engineer <span>· 100xDevs</span></h3></div><time>Apr 2025 — Jul 2025</time></div><ul><li>Shipped learner-facing improvements to a mobile learning platform used by thousands of students.</li><li>Redesigned the 100xDevs website for a more responsive, user-friendly experience.</li><li>Contributed across frontend and backend, taking product features through to production.</li></ul></article><article className={styles.experienceItem}><div className={`${styles.expDot} ${styles.muted}`}/><div className={styles.expHead}><div><h3>Data Analyst <span>· Ocean Friends</span></h3><p>Remote</p></div><time>Jul 2024 — Mar 2025</time></div><p className={styles.expSummary}>Used BigQuery to investigate claims discrepancies and improve recurring data-quality reporting.</p><ul><li>Traced missing ERA data to records associated with the recovery of 100,000 claims.</li><li>Automated routine reports, exception alerts, and stakeholder emails.</li></ul></article></section>

      <section className={styles.about} id="about"><h2 className={styles.label}>ABOUT</h2><p>I’m a full-stack engineer who enjoys taking a problem from idea to implementation—building the interface, backend, and integrations needed to make it work. I’m especially interested in real-time systems and practical AI, and I like learning by building and refining projects.</p><div className={styles.education}><span>EDUCATION</span><strong>Banasthali Vidyapith University</strong><small>Bachelor of Computer Applications · 8.6 CGPA · 2023–2026</small></div></section>

      <section className={styles.contact} id="contact"><h2 className={styles.label}>LET’S WORK TOGETHER</h2><div className={styles.contactGrid}><div className={styles.contactCard}><h3>Get in touch</h3><p>I’m open to software engineering opportunities where I can contribute, learn, and build useful products.</p><a href="mailto:iamjhashreya@gmail.com"><Mail size={16}/><span><b>iamjhashreya@gmail.com</b><small>Quick inquiries & opportunities</small></span><ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/shreyajha02/" target="_blank" rel="noreferrer"><Linkedin size={16}/><span><b>Connect on LinkedIn</b><small>Professional profile</small></span><ArrowUpRight size={15}/></a></div><div className={styles.resumeCard}><span className={styles.label}>WANT THE FULL PICTURE?</span><h3>Resume</h3><p>Experience, projects, skills, and education in one page.</p><a href="/Shreya_Jha.pdf" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15}/></a></div></div></section>

      <footer className={styles.footer}><span>© 2026 Shreya Jha</span><span>Designed & built with care</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  </main>;
}
