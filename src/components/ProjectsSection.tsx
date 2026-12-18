import { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang, ProjectItem } from "../types/portfolio";

interface ProjectsSectionProps {
  lang: Lang;
}

function ProjectArtwork({ project }: { project: ProjectItem }) {
  if (project.iconImage) {
    return (
      <img
        src={project.iconImage}
        alt={project.title.en}
        className="project-icon-hero"
      />
    );
  }

  // Bespoke technical vector art for backend / automation systems
  if (project.artwork === "pos") {
    return (
      <svg width="150" height="100" viewBox="0 0 150 100" fill="none">
        <rect x="14" y="16" width="122" height="68" rx="10" stroke="var(--accent)" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
        <rect x="26" y="30" width="44" height="12" rx="4" fill="rgba(var(--accent-rgb), 0.25)" />
        <rect x="26" y="50" width="28" height="22" rx="4" stroke="var(--accent-bright)" strokeWidth="1.2" />
        <path d="M68 68L84 52L98 60L122 34" stroke="var(--accent-bright)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="122" cy="34" r="3.5" fill="var(--accent-bright)" />
      </svg>
    );
  }

  if (project.artwork === "clinic") {
    return (
      <svg width="150" height="100" viewBox="0 0 150 100" fill="none">
        <rect x="24" y="16" width="102" height="68" rx="12" stroke="var(--accent)" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
        <path d="M75 30V70M55 50H95" stroke="var(--accent-bright)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="75" cy="50" r="26" stroke="rgba(var(--accent-rgb), 0.35)" strokeDasharray="4 4" />
      </svg>
    );
  }

  return (
    <svg width="160" height="100" viewBox="0 0 160 100" fill="none">
      <rect x="16" y="36" width="32" height="28" rx="8" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="64" y="16" width="32" height="28" rx="8" stroke="var(--accent-bright)" strokeWidth="1.5" fill="rgba(var(--accent-rgb), 0.16)" />
      <rect x="64" y="56" width="32" height="28" rx="8" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="112" y="36" width="32" height="28" rx="8" stroke="var(--accent-bright)" strokeWidth="1.5" />
      <path d="M48 50H56V30H64M48 50H56V70H64M96 30H104V50H112M96 70H104V50H112" stroke="var(--accent-bright)" strokeWidth="1.5" />
    </svg>
  );
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const rail = railRef.current;
      if (!section || !stage || !rail) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)"
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (!isDesktop || reduceMotion) return;

          // Critical rule from gsap-scrolltrigger: horizontal tween MUST use ease: "none"
          gsap.to(rail, {
            x: () => -Math.max(rail.scrollWidth - stage.clientWidth, 0),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              end: () =>
                "+=" + Math.max(rail.scrollWidth - stage.clientWidth + 240, 700)
            }
          });
        }
      );

      // 3D Hover Tilt per card with gsap.quickTo
      const cleanups: Array<() => void> = [];
      cardRefs.current.forEach((card) => {
        if (!card) return;
        const rxTo = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power2.out" });
        const ryTo = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power2.out" });

        const onMove = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          ryTo(px * 12);
          rxTo(-py * 12);
        };

        const onLeave = () => {
          ryTo(0);
          rxTo(0);
        };

        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: sectionRef }
  );

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 28 }}>
          <div className="eyebrow">{portfolioConfig.projects.eyebrow[lang]}</div>
          <h2 className="section-title">{portfolioConfig.projects.heading[lang]}</h2>
          <p className="section-subtitle">
            {portfolioConfig.projects.subheading[lang]}
          </p>
        </div>
      </div>

      {/* Keep internal track LTR so GSAP horizontal x math stays deterministic across EN & AR */}
      <div ref={stageRef} className="projects-viewport" dir="ltr">
        <div ref={railRef} className="projects-rail">
          {portfolioConfig.projects.items.map((project, idx) => (
            <div key={project.id} className="project-card-wrap">
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="project-card"
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
              >
                <div>
                  <div className="project-art-box">
                    <span className="project-code-pill">{project.code}</span>
                    <ProjectArtwork project={project} />
                  </div>

                  <div style={{ marginTop: 18 }}>
                    <div className="project-category">
                      {project.category[lang]}
                    </div>
                    <h3 className="project-title">{project.title[lang]}</h3>
                    <p className="project-summary">{project.summary[lang]}</p>
                  </div>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 14 }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer-row">
                    <span>{project.impactMetric[lang]}</span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5
                      }}
                    >
                      <Layers size={14} />
                      <span>
                        {lang === "en" ? "Case Study" : "دراسة الحالة"}
                      </span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title[lang]}
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 16,
                marginBottom: 18
              }}
            >
              <div>
                <div className="bento-eyebrow">{activeProject.code}</div>
                <h3 className="section-title" style={{ fontSize: "1.75rem", marginBottom: 4 }}>
                  {activeProject.title[lang]}
                </h3>
                <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem" }}>
                  {activeProject.impactMetric[lang]}
                </div>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-section-box">
              <h4>{lang === "en" ? "Overview" : "نظرة عامة"}</h4>
              <p>{activeProject.caseStudy.overview[lang]}</p>
            </div>

            <div className="modal-section-box">
              <h4>{lang === "en" ? "Engineering Challenge" : "التحدي الهندسي"}</h4>
              <p>{activeProject.caseStudy.challenge[lang]}</p>
            </div>

            <div className="modal-section-box">
              <h4>{lang === "en" ? "System Architecture" : "المعمارية والحل"}</h4>
              <p>{activeProject.caseStudy.architecture[lang]}</p>
            </div>

            <div className="modal-section-box">
              <h4>{lang === "en" ? "Key Deliverables" : "أبرز المخرجات"}</h4>
              <ul style={{ margin: "6px 0 0 0", paddingInlineStart: 18, color: "var(--text-secondary)" }}>
                {activeProject.caseStudy.highlights.map((h, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    {h[lang]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-cta-row" style={{ marginTop: 18 }}>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>{lang === "en" ? "Open Resource / Download" : "فتح المجلد والتحميل"}</span>
                  <ExternalLink size={16} />
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <span>GitHub</span>
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
