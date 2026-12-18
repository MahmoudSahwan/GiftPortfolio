import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang } from "../types/portfolio";

interface SkillsSectionProps {
  lang: Lang;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  label: string;
  category: string;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeElsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedSkill, setSelectedSkill] = useState<string>(".NET 9");

  const basePoints = useMemo<SpherePoint[]>(() => {
    const items = portfolioConfig.skills.orbitNodes;
    const count = items.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return items.map((item, idx) => {
      const y = 1 - (idx / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;
      return {
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        label: item.label,
        category: item.category
      };
    });
  }, []);

  // Interactive 3D Fibonacci Sphere Physics (Drag + Inertia + Auto Orbit)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const rot = { x: 0.25, y: 0.4 };
    const vel = { x: 0.0018, y: 0.0042 };
    let isDragging = false;
    let lastPointer = { x: 0, y: 0 };
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      lastPointer = { x: e.clientX, y: e.clientY };
      vel.y = dx * 0.0045;
      vel.x = -dy * 0.0045;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const renderSphere = () => {
      rafId = window.requestAnimationFrame(renderSphere);
      if (!isDragging) {
        vel.x *= 0.96;
        vel.y = vel.y * 0.96 + 0.0038 * 0.04;
      }
      rot.x += vel.x;
      rot.y += vel.y;

      const sinX = Math.sin(rot.x);
      const cosX = Math.cos(rot.x);
      const sinY = Math.sin(rot.y);
      const cosY = Math.cos(rot.y);

      const radius = Math.min(stage.clientWidth, stage.clientHeight) * 0.34;

      basePoints.forEach((p, idx) => {
        const el = nodeElsRef.current[idx];
        if (!el) return;

        // Rotate Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.4 / (2.4 - z2);
        const screenX = x1 * radius * perspective;
        const screenY = y2 * radius * perspective;
        const scale = 0.72 + ((z2 + 1) / 2) * 0.5;
        const alpha = 0.28 + ((z2 + 1) / 2) * 0.72;

        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = alpha.toFixed(2);
        el.style.zIndex = String(Math.round((z2 + 1) * 10));
      });
    };

    renderSphere();

    return () => {
      window.cancelAnimationFrame(rafId);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [basePoints]);

  // GSAP ScrollTrigger Batch Cards + Metric Count-Up
  useGSAP(
    () => {
      ScrollTrigger.batch(".bento-card", {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 30,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility"
          });
        }
      });

      const counters = gsap.utils.toArray<HTMLElement>(".metric-counter");
      counters.forEach((el) => {
        const targetVal = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="skills" ref={sectionRef} className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{portfolioConfig.skills.eyebrow[lang]}</div>
          <h2 className="section-title">{portfolioConfig.skills.heading[lang]}</h2>
          <p className="section-subtitle">{portfolioConfig.skills.subheading[lang]}</p>
        </div>

        <div className="skills-layout">
          <div ref={stageRef} className="sphere-stage-card">
            <div className="sphere-stage-hint">
              {lang === "en" ? "DRAG 3D TECH SPHERE" : "اسحب الكرة 3D"}
            </div>

            {basePoints.map((node, idx) => (
              <button
                key={node.label}
                ref={(el) => {
                  nodeElsRef.current[idx] = el;
                }}
                type="button"
                className={`sphere-node-pill${
                  selectedSkill === node.label ? " is-selected" : ""
                }`}
                onClick={() => setSelectedSkill(node.label)}
              >
                {node.label}
              </button>
            ))}

            <div className="sphere-active-readout">
              <span>{lang === "en" ? "FOCUSED NODE" : "التقنية المختارة"}</span>
              <span style={{ color: "var(--accent-bright)", fontWeight: 700 }}>
                {selectedSkill}
              </span>
            </div>
          </div>

          <div className="bento-grid">
            {portfolioConfig.skills.bentoPillars.map((pillar) => (
              <article key={pillar.id} className="bento-card">
                <div>
                  <div className="bento-eyebrow">{pillar.eyebrow[lang]}</div>
                  <h3 className="bento-title">{pillar.title[lang]}</h3>
                </div>

                <div className="bento-metric-row">
                  <span className="bento-metric-val">
                    <span
                      className="metric-counter"
                      data-target={pillar.metricValue}
                    >
                      {pillar.metricValue}
                    </span>
                    <span style={{ fontSize: "1.15rem" }}>{pillar.metricSuffix}</span>
                  </span>
                  <span className="bento-metric-label">
                    {pillar.metricLabel[lang]}
                  </span>
                </div>

                <div className="tag-row">
                  {pillar.tags.map((tag) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
