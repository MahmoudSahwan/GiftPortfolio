import { useRef } from "react";
import { CheckCircle2, ExternalLink, FolderGit2 } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang } from "../types/portfolio";

interface TimelineGiftsSectionProps {
  lang: Lang;
}

export function TimelineGiftsSection({ lang }: TimelineGiftsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!trackRef.current || !spineRef.current) return;

      gsap.to(spineRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top 78%",
          end: "bottom 72%",
          scrub: 0.4
        }
      });

      ScrollTrigger.batch(".timeline-card", {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 26,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility"
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const vault = portfolioConfig.giftsVault;

  return (
    <section id="journey" ref={sectionRef} className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{portfolioConfig.timeline.eyebrow[lang]}</div>
          <h2 className="section-title">{portfolioConfig.timeline.heading[lang]}</h2>
        </div>

        <div className="timeline-grid">
          <div ref={trackRef} className="timeline-track">
            <div className="timeline-spine-bg" aria-hidden="true" />
            <div ref={spineRef} className="timeline-spine-fill" aria-hidden="true" />

            {portfolioConfig.timeline.milestones.map((m) => (
              <article key={m.period} className="timeline-card">
                <span className="timeline-node-dot" aria-hidden="true" />
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    marginBottom: 8
                  }}
                >
                  <span className="bento-eyebrow">
                    {m.period} · {m.badge[lang]}
                  </span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)"
                    }}
                  >
                    {m.organization[lang]}
                  </span>
                </div>

                <h3
                  style={{
                    margin: "0 0 8px 0",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    fontWeight: 700
                  }}
                >
                  {m.title[lang]}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "0.92rem",
                    color: "var(--text-secondary)"
                  }}
                >
                  {m.description[lang]}
                </p>
              </article>
            ))}
          </div>

          <aside className="gifts-vault-card">
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              <FolderGit2 size={14} />
              <span>{vault.badge[lang]}</span>
            </div>

            <h3
              style={{
                margin: "0 0 10px 0",
                fontFamily: "var(--font-display)",
                fontSize: "1.55rem",
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              {vault.title[lang]}
            </h3>

            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.76rem",
                color: "var(--accent-bright)",
                marginBottom: 12
              }}
            >
              {vault.itemsCount[lang]}
            </div>

            <p
              style={{
                margin: 0,
                fontSize: "0.93rem",
                color: "var(--text-secondary)"
              }}
            >
              {vault.description[lang]}
            </p>

            <ul className="vault-list">
              {vault.highlights.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2
                    size={16}
                    style={{ color: "var(--accent-bright)", flexShrink: 0 }}
                  />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a
                href={vault.driveHubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>{vault.ctaDrive[lang]}</span>
                <ExternalLink size={16} />
              </a>
              <a
                href={vault.facebookPageUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <span>{vault.ctaPage[lang]}</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
