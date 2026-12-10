"use client";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Play,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { timeline } from "@/data/timeline";
import type { TimelineItem } from "@/data/timeline";
import styles from "./timeline-portfolio.module.css";

const iconFor = (name: string) => {
  const value = name.toLowerCase();
  if (value.includes("education") || value.includes("computer science")) return GraduationCap;
  if (value.includes("experience") || value.includes("data analysis")) return BriefcaseBusiness;
  if (value.includes("redis") || value.includes("database") || value.includes("firestore") || value.includes("bigquery")) return Database;
  if (value.includes("api") || value.includes("websocket") || value.includes("node")) return Radio;
  if (value.includes("ai") || value.includes("openai") || value.includes("bm25")) return Sparkles;
  if (value.includes("react") || value.includes("typescript") || value.includes("python") || value.includes("code")) return Code2;
  if (value.includes("pwa") || value.includes("streamlit") || value.includes("express")) return Layers3;
  return Activity;
};

const experienceItems = timeline.filter((item) => item.kind !== "Project");
const timelineProjectItems = timeline.filter((item) => item.kind === "Project");
const projectItems = ["supplychain-copilot", "perp-cex", "funshiksha"]
  .map((id) => timelineProjectItems.find((item) => item.id === id))
  .filter((item): item is TimelineItem => Boolean(item));
const polarAngles = timeline.map((item) => {
  if (item.kind === "Project") {
    const index = timelineProjectItems.findIndex((project) => project.id === item.id);
    return 210 + index * (120 / Math.max(1, timelineProjectItems.length - 1));
  }
  const index = experienceItems.findIndex((experience) => experience.id === item.id);
  return 30 + index * (120 / Math.max(1, experienceItems.length - 1));
});
const mailComposeUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=iamjhashreya%40gmail.com&body=Hi%20Shreya%2C%0A%0A";
const firstAngle = polarAngles[0] ?? 0;
const rotationSpan = (polarAngles.at(-1) ?? firstAngle) - firstAngle;

function closestNodeIndex(rotation: number) {
  let closestIndex = 0;
  let closestDistance = Infinity;
  polarAngles.forEach((angle, index) => {
    const currentAngle = ((angle + rotation) % 360 + 360) % 360;
    const distance = Math.min(currentAngle, 360 - currentAngle);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });
  return closestIndex;
}

function toEmbedUrl(url: string) {
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : url;
  }
  if (url.includes("youtu.be/")) return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]?.split(/[?&]/)[0]}`;
  if (url.includes("loom.com/share/")) return `${url.split("?")[0].replace("/share/", "/embed/")}`;
  if (url.includes("docs.google.com/videos/d/")) return `${url.split("/edit")[0].replace(/\/$/, "")}/preview`;
  return url;
}

function DemoDialog({ item, onClose }: { item: TimelineItem; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const embedUrl = item.videoUrl ? toEmbedUrl(item.videoUrl) : undefined;
  const isMp4 = Boolean(embedUrl?.match(/\.mp4($|\?)/i));

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], iframe[tabindex="0"]'
        ));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [onClose]);

  return (
    <div className={styles.modalBackdrop} onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section aria-labelledby="demo-title" aria-modal="true" className={styles.modal} ref={dialogRef} role="dialog">
        <header className={styles.modalHeader}>
          <div><span className={styles.eyebrow}>PROJECT DEMO</span><h2 id="demo-title">{item.title}</h2></div>
          <button aria-label="Close demo" className={styles.iconButton} onClick={onClose} ref={closeRef}><X size={18} /></button>
        </header>
        <div className={styles.videoFrame}>
          {embedUrl && isMp4 ? <video autoPlay controls src={embedUrl} /> : embedUrl ? (
            <iframe allow="autoplay; fullscreen; picture-in-picture" allowFullScreen src={embedUrl} tabIndex={0} title={`${item.title} demo`} />
          ) : <div className={styles.noVideo}><span className={styles.playMark}><Play size={22} fill="currentColor" /></span><p>Demo video unavailable.</p></div>}
        </div>
        <p className={styles.modalFootnote}>{item.summary}</p>
      </section>
    </div>
  );
}

export default function TimelinePortfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const coreTextRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState(-firstAngle);
  const [dialogItem, setDialogItem] = useState<TimelineItem | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const count = timeline.length;
  const activeItem = timeline[activeIndex];
  const yearPosition = useMemo(() => `${((activeItem.year - 2024) / 2) * 100}%`, [activeItem.year]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => {
      query.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  const timelineMaxScroll = useCallback(() => {
    const root = scrollRef.current;
    const track = trackRef.current;
    if (!root || !track) return 0;
    return Math.max(0, track.offsetTop + track.offsetHeight - root.clientHeight);
  }, []);

  const snapToIndex = useCallback((index: number) => {
    const root = scrollRef.current;
    if (!root || reducedMotion) return;
    const maxScroll = timelineMaxScroll();
    root.scrollTo({ top: (index / Math.max(1, count - 1)) * maxScroll, behavior: "smooth" });
  }, [count, reducedMotion, timelineMaxScroll]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root || reducedMotion) return;
    const updateFromScroll = () => {
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(() => {
          frameRef.current = null;
          const maxScroll = timelineMaxScroll();
          const nextProgress = maxScroll > 0 ? Math.max(0, Math.min(1, root.scrollTop / maxScroll)) : 0;
          const nextRotation = -(firstAngle + nextProgress * rotationSpan);
          orbitRef.current?.style.setProperty("--rotation", `${nextRotation}deg`);
          orbitRef.current?.style.setProperty("transform", `rotate(${nextRotation}deg)`);
          nodeRefs.current.forEach((node, index) => {
            const angle = polarAngles[index];
            if (node) node.style.transform = `rotate(${angle}deg) translateX(var(--node-radius, 870px)) rotate(${-angle - nextRotation}deg)`;
          });
          if (coreTextRef.current) coreTextRef.current.style.transform = `rotate(${-nextRotation}deg)`;
          const nextIndex = closestNodeIndex(nextRotation);
          if (nextIndex !== activeIndexRef.current) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setRotation(nextRotation);
          }
        });
      }
      if (snapTimer.current) clearTimeout(snapTimer.current);
      if (root.scrollTop <= timelineMaxScroll() + 2) {
        snapTimer.current = setTimeout(() => {
          const maxScroll = timelineMaxScroll();
          const progressNow = maxScroll > 0 ? Math.max(0, Math.min(1, root.scrollTop / maxScroll)) : 0;
          const nearest = closestNodeIndex(-(firstAngle + progressNow * rotationSpan));
          root.scrollTo({ top: (nearest / Math.max(1, count - 1)) * maxScroll, behavior: "smooth" });
        }, 190);
      }
    };
    root.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => {
      root.removeEventListener("scroll", updateFromScroll);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (snapTimer.current) clearTimeout(snapTimer.current);
    };
  }, [count, reducedMotion, timelineMaxScroll]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (dialogItem || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable='true']")) return;
      const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      event.preventDefault();
      const next = Math.max(0, Math.min(count - 1, activeIndex + direction));
      activeIndexRef.current = next;
      setActiveIndex(next);
      snapToIndex(next);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, count, dialogItem, snapToIndex]);

  const changeItem = (next: number) => {
    const bounded = Math.max(0, Math.min(count - 1, next));
    activeIndexRef.current = bounded;
    setActiveIndex(bounded);
    if (!reducedMotion) snapToIndex(bounded);
  };
  const goToProjects = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const root = scrollRef.current;
    const grid = gridRef.current;
    if (root && grid) root.scrollTo({ top: grid.offsetTop, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <main className={`timelineRoot ${styles.experience} ${ready ? styles.ready : ""}`} ref={scrollRef}>
      {!ready && <div aria-label="Loading portfolio" className={styles.loadingScreen}><span className={styles.loadingMark}>SJ<span>.</span></span><span className={styles.loadingLine} /></div>}
      <section
        aria-label="Career timeline"
        className={styles.scrollTrack}
        ref={trackRef}
        style={{ ["--item-count" as string]: count } as React.CSSProperties}
      >
        <div className={styles.stage}>
          <div aria-hidden="true" className={styles.gridTexture} />
          <header className={styles.topbar}>
            <a aria-label="Shreya Jha home" className={styles.wordmark} href="#top">SJ<span>.</span></a>
            <div className={styles.availability}><i /> OPEN TO OPPORTUNITIES</div>
            <nav aria-label="Main navigation" className={styles.topbarLinks}>
              <a className={styles.resumeLink} href="#all-projects" onClick={goToProjects}>All projects</a>
              <a className={styles.resumeLink} href="/Shreya_Jha.pdf" rel="noreferrer" target="_blank">Resume</a>
              <a className={styles.contactLink} href={mailComposeUrl} rel="noreferrer" target="_blank">Let&apos;s talk <ArrowUpRight size={14} /></a>
            </nav>
          </header>

          <div className={styles.intro} id="top">
            <span className={styles.eyebrow}>FULL-STACK ENGINEER&nbsp; · &nbsp;AI APPLICATIONS</span>
            <h1>Building systems<br /><em>that move things<br className={styles.mobileBreak} /> forward.</em></h1>
            <p>Selected work and experience, mapped across time.</p>
            <div className={styles.heroActions}>
              <a className={styles.heroPrimary} href="#all-projects" onClick={goToProjects}>Explore selected work <ArrowRight size={14} /></a>
              <a className={styles.heroSecondary} href="/Shreya_Jha.pdf" rel="noreferrer" target="_blank">Resume <ArrowUpRight size={13} /></a>
            </div>
            <div aria-label="Areas of focus" className={styles.heroTags}>
              <span>Real-time systems</span><span>Applied AI</span><span>Data platforms</span>
            </div>
          </div>

          <div aria-hidden="true" className={styles.focusLine} />
          <div aria-label="Rotating career timeline" className={styles.orbit} ref={orbitRef} style={{ ["--rotation" as string]: `${rotation}deg`, transform: `rotate(${rotation}deg)` }}>
            <div aria-hidden="true" className={`${styles.orbitRing} ${styles.ringOne}`} />
            <div aria-hidden="true" className={`${styles.orbitRing} ${styles.ringTwo}`} />
            <div aria-hidden="true" className={styles.orbitTicks} />
            <div aria-hidden="true" className={styles.orbitCore}><span ref={coreTextRef} style={{ transform: `rotate(${-rotation}deg)` }}>SHREYA<br />JHA</span></div>
            {timeline.map((item, index) => {
              const angle = polarAngles[index];
              const isActive = index === activeIndex;
              const NodeIcon = iconFor(item.kind);
              return (
                <button
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`${item.title}, ${item.date}`}
                  className={`${styles.node} ${isActive ? styles.activeNode : ""}`}
                  key={item.id}
                  onClick={() => changeItem(index)}
                  ref={(element) => { nodeRefs.current[index] = element; }}
                  style={{ transform: `rotate(${angle}deg) translateX(var(--node-radius, 870px)) rotate(${-angle - rotation}deg)` }}
                  type="button"
                >
                  <span className={styles.nodeIcon}><NodeIcon size={15} /></span>
                  <span className={styles.nodeYear}>{item.year}</span>
                </button>
              );
            })}
          </div>
          <span aria-hidden="true" className={`${styles.arcLabel} ${styles.projectsArc}`}>PROJECTS</span>
          <span aria-hidden="true" className={`${styles.arcLabel} ${styles.experienceArc}`}>EXPERIENCE</span>

          <aside aria-live="polite" className={styles.detailCard} key={activeItem.id}>
            <div className={styles.cardKicker}><span>{activeItem.kind}</span><span>{activeItem.date}</span></div>
            <h2>{activeItem.title}</h2>
            <span className={styles.contributionLabel}>WHAT I WORKED ON</span>
            <p className={styles.cardSummary}>{activeItem.summary}</p>
            <div className={styles.metrics}>{activeItem.metrics.map((metric) => <span className={styles.metric} key={metric}>{metric}</span>)}</div>
            <div aria-label="Technologies" className={styles.techList}>
              {activeItem.technologies.map((technology) => {
                const TechIcon = iconFor(technology);
                return <span className={styles.techItem} key={technology}><TechIcon size={13} />{technology}</span>;
              })}
            </div>
            {(activeItem.videoUrl || activeItem.sourceUrl || activeItem.demoUrl) && (
              <div className={styles.cardActions}>
                {activeItem.videoUrl && <button className={styles.primaryAction} onClick={() => setDialogItem(activeItem)} type="button"><Play size={14} fill="currentColor" /> Watch demo</button>}
                {activeItem.sourceUrl ? (
                  <a aria-label="View source on GitHub" className={styles.secondaryAction} href={activeItem.sourceUrl} rel="noreferrer" target="_blank"><Github size={17} /><span>Source</span><ArrowUpRight size={12} /></a>
                ) : activeItem.demoUrl ? (
                  <a aria-label="Open live project" className={styles.secondaryAction} href={activeItem.demoUrl} rel="noreferrer" target="_blank"><ArrowUpRight size={15} /><span>Visit</span></a>
                ) : null}
              </div>
            )}
          </aside>

          <div aria-label={`Timeline year ${activeItem.year}`} className={styles.yearRail}>
            <span className={styles.railLabel}>YEAR · {activeItem.year}</span>
            <div className={styles.railTrack}><span className={styles.railFill} style={{ width: yearPosition }} /><span className={styles.railThumb} style={{ left: yearPosition }} /></div>
            <div className={styles.railYears}><span className={activeItem.year === 2024 ? styles.selectedYear : ""}>2024</span><span className={activeItem.year === 2025 ? styles.selectedYear : ""}>2025</span><span className={activeItem.year === 2026 ? styles.selectedYear : ""}>2026</span></div>
          </div>

          <nav aria-label="Timeline navigation" className={styles.timelineControls}>
            <button aria-label="Previous timeline item" disabled={activeIndex === 0} onClick={() => changeItem(activeIndex - 1)} type="button"><ArrowLeft size={15} /><span>Previous</span></button>
            <span className={styles.itemCount}>{String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <button aria-label="Next timeline item" disabled={activeIndex === count - 1} onClick={() => changeItem(activeIndex + 1)} type="button"><span>Next</span><ArrowRight size={15} /></button>
          </nav>
        </div>
      </section>

      <section aria-labelledby="projects-heading" className={styles.projectsGrid} id="all-projects" ref={gridRef}>
        <div className={styles.gridHeader}><span className={styles.eyebrow}>A QUIETER WAY TO BROWSE</span><h2 id="projects-heading">All projects</h2><p>Selected builds, without the scroll-driven timeline.</p></div>
        <div className={styles.projectCards}>
          {projectItems.map((project, index) => (
            <article className={styles.projectCard} key={project.id}>
              <div className={styles.projectCardTop}><span>0{index + 1}</span><span>{project.date}</span></div>
              <h3>{project.title}</h3><p>{project.summary}</p>
              <div className={styles.projectTags}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              <div className={styles.projectLinks}>
                {project.demoUrl && <a href={project.demoUrl} rel="noreferrer" target="_blank">Live project <ArrowUpRight size={13} /></a>}
                {project.sourceUrl && <a href={project.sourceUrl} rel="noreferrer" target="_blank"><Github size={14} /> Source <ArrowUpRight size={13} /></a>}
              </div>
            </article>
          ))}
        </div>
        <a className={styles.backToTimeline} href="#top" onClick={(event) => { event.preventDefault(); scrollRef.current?.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }); }}><ArrowLeft size={14} /> Back to timeline</a>
      </section>

      <section aria-labelledby="contact-heading" className={styles.contactSection} id="contact">
        <span className={styles.eyebrow}>CONTACT</span>
        <h2 id="contact-heading">Let&apos;s connect.</h2>
        <nav aria-label="Contact and social links" className={styles.contactLinks}>
          <a href="https://github.com/meshreyy" rel="noreferrer" target="_blank"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <a href="https://x.com/Shreyaa0207" rel="noreferrer" target="_blank"><span aria-hidden="true" className={styles.xMark}>X</span> X <ArrowUpRight size={13} /></a>
          <a href="https://www.linkedin.com/in/shreyajha02/" rel="noreferrer" target="_blank"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
          <a href={mailComposeUrl} rel="noreferrer" target="_blank"><Mail size={17} /> Email me</a>
        </nav>
      </section>
      {dialogItem && <DemoDialog item={dialogItem} onClose={() => setDialogItem(null)} />}
    </main>
  );
}
