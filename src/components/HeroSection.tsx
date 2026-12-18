import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Film, Orbit, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { portfolioConfig } from "../config/portfolio.config";
import type { HeroMode, Lang } from "../types/portfolio";

interface HeroFrameManifest {
  frameCount: number;
  width: number;
  height: number;
  pattern: string;
  pad: number;
}

interface HeroSectionProps {
  lang: Lang;
  heroMode: HeroMode;
  onToggleHeroMode: () => void;
  onNavigate: (sectionId: string) => void;
  onFramesProgress: (progress: number, ready: boolean) => void;
}

function buildFrameUrl(manifest: HeroFrameManifest, oneBasedIdx: number): string {
  const padded = String(oneBasedIdx).padStart(manifest.pad, "0");
  return manifest.pattern.replace("{index}", padded);
}

export function HeroSection({
  lang,
  heroMode,
  onToggleHeroMode,
  onNavigate,
  onFramesProgress
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameOuterRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnFrameRef = useRef<number>(-1);
  const manifestRef = useRef<HeroFrameManifest>({
    frameCount: 76,
    width: 496,
    height: 864,
    pattern: "/hero-frames/frame_{index}.webp",
    pad: 4
  });

  const [frameCount, setFrameCount] = useState(76);
  const [activeFrame, setActiveFrame] = useState(1);
  const [scrollPct, setScrollPct] = useState(0);
  const [chapterIdx, setChapterIdx] = useState(0);

  const drawFrame = (zeroBasedIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.max(
      0,
      Math.min(zeroBasedIndex, imagesRef.current.length - 1)
    );
    const img =
      imagesRef.current[clamped] ||
      imagesRef.current.find((candidate) => candidate?.complete);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (
      canvas.width !== manifestRef.current.width ||
      canvas.height !== manifestRef.current.height
    ) {
      canvas.width = manifestRef.current.width;
      canvas.height = manifestRef.current.height;
    }

    if (lastDrawnFrameRef.current === clamped) return;
    lastDrawnFrameRef.current = clamped;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };

  // Preload WebP scroll sequence
  useEffect(() => {
    let cancelled = false;

    async function loadManifestAndFrames() {
      let manifest = manifestRef.current;
      try {
        const res = await fetch(portfolioConfig.hero.manifestUrl);
        if (res.ok) {
          manifest = (await res.json()) as HeroFrameManifest;
          manifestRef.current = manifest;
          if (!cancelled) setFrameCount(manifest.frameCount);
        }
      } catch {
        // Fallback to default manifest metadata
      }

      const total = manifest.frameCount;
      const imgs: HTMLImageElement[] = new Array(total);
      imagesRef.current = imgs;
      let loadedCount = 0;

      // Mark preloader done cleanly once critical initial batch loads (max 1.1s failsafe)
      const failsafeTimer = window.setTimeout(() => {
        if (!cancelled) onFramesProgress(100, true);
      }, 1100);

      for (let i = 0; i < total; i++) {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          loadedCount += 1;
          if (i === 0 && !cancelled) {
            drawFrame(0);
          }
          const pct = Math.round((loadedCount / total) * 100);
          const ready = loadedCount >= Math.min(12, total);
          if (!cancelled) onFramesProgress(pct, ready);
          if (ready && loadedCount >= total) {
            window.clearTimeout(failsafeTimer);
          }
        };
        img.onerror = () => {
          loadedCount += 1;
          if (!cancelled && loadedCount >= Math.min(12, total)) {
            onFramesProgress(100, true);
          }
        };
        img.src = buildFrameUrl(manifest, i + 1);
        imgs[i] = img;
      }
    }

    loadManifestAndFrames();
    return () => {
      cancelled = true;
    };
  }, [onFramesProgress]);

  // Redraw active frame whenever switching back to cinema-hybrid mode
  useEffect(() => {
    if (heroMode === "cinema-hybrid") {
      lastDrawnFrameRef.current = -1;
      drawFrame(activeFrame - 1);
    }
  }, [heroMode, activeFrame]);

  // GSAP ScrollTrigger Pinning + Frame Scrub + Micro-3D Frame Tilt
  useGSAP(
    () => {
      const trigger = sectionRef.current;
      const frameOuter = frameOuterRef.current;
      if (!trigger) return;

      // Subtle entrance stagger
      gsap.from(".hero-stagger", {
        y: 24,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility"
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)"
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          const totalFrames = manifestRef.current.frameCount;

          if (reduceMotion) {
            drawFrame(0);
            return;
          }

          const proxy = { frame: 0 };

          if (isDesktop) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger,
                start: "top top",
                end: "+=1450",
                pin: true,
                scrub: 0.55,
                anticipatePin: 1,
                onUpdate: (self) => {
                  const p = self.progress;
                  setScrollPct(Math.round(p * 100));
                  const nextChapter = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
                  setChapterIdx(nextChapter);
                }
              }
            });

            tl.to(
              proxy,
              {
                frame: totalFrames - 1,
                ease: "none",
                duration: 1,
                onUpdate: () => {
                  const idx = Math.round(proxy.frame);
                  drawFrame(idx);
                  setActiveFrame(idx + 1);
                }
              },
              0
            );

            if (frameOuter) {
              tl.fromTo(
                frameOuter,
                { rotationY: -8, rotationX: 4, scale: 0.96 },
                { rotationY: 7, rotationX: -3, scale: 1.03, ease: "none", duration: 1 },
                0
              );
            }

            // Mouse micro-tilt inside pinned hero (desktop)
            const rotYTo = frameOuter
              ? gsap.quickTo(frameOuter, "rotationY", { duration: 0.5, ease: "power2.out" })
              : null;
            const rotXTo = frameOuter
              ? gsap.quickTo(frameOuter, "rotationX", { duration: 0.5, ease: "power2.out" })
              : null;

            const onPointerMove = (e: PointerEvent) => {
              if (!rotYTo || !rotXTo) return;
              const nx = (e.clientX / window.innerWidth - 0.5) * 14;
              const ny = (e.clientY / window.innerHeight - 0.5) * -10;
              rotYTo(nx);
              rotXTo(ny);
            };
            trigger.addEventListener("pointermove", onPointerMove, { passive: true });
            return () => {
              trigger.removeEventListener("pointermove", onPointerMove);
            };
          } else {
            // Mobile: no pin trap, natural scroll-scrubbed frame progression
            ScrollTrigger.create({
              trigger,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
              onUpdate: (self) => {
                const p = self.progress;
                const idx = Math.round(p * (totalFrames - 1));
                drawFrame(idx);
                setActiveFrame(idx + 1);
                setScrollPct(Math.round(p * 100));
                setChapterIdx(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
              }
            });
          }
        }
      );
    },
    { scope: sectionRef, dependencies: [frameCount] }
  );

  const chapter = portfolioConfig.hero.chapters[chapterIdx] ?? portfolioConfig.hero.chapters[0];
  const paddedFrame = String(activeFrame).padStart(3, "0");
  const paddedTotal = String(frameCount).padStart(3, "0");

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy-col">
            <div className="hero-status-row hero-stagger">
              <div className="status-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>{portfolioConfig.brand.availability[lang]}</span>
              </div>

              <button
                type="button"
                className="hero-mode-toggle"
                onClick={onToggleHeroMode}
                title={
                  lang === "en"
                    ? "Switch between Scroll-Scrubbed Cinema Video & 3D Core Mode"
                    : "التبديل بين فيديو السكرول التفاعلي ووضع المجسم ثلاثي الأبعاد"
                }
              >
                {heroMode === "cinema-hybrid" ? (
                  <>
                    <Film size={13} />
                    <span>{lang === "en" ? "Cinema Scroll: ON" : "فيديو السكرول: مفعل"}</span>
                  </>
                ) : (
                  <>
                    <Orbit size={13} />
                    <span>{lang === "en" ? "3D Core Mode: ON" : "وضع 3D الخالص: مفعل"}</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="hero-name-title hero-stagger">
              {portfolioConfig.brand.name[lang]}
            </h1>

            <p className="hero-role-line hero-stagger">
              {portfolioConfig.brand.role[lang]}
            </p>

            <div className="hero-chapter-card hero-stagger">
              <div className="hero-chapter-top">
                <span className="hero-chapter-tag">{chapter.tag[lang]}</span>
                <div className="hero-chapter-dots" aria-hidden="true">
                  {portfolioConfig.hero.chapters.map((ch, idx) => (
                    <span
                      key={ch.index}
                      className={`chapter-pip${idx === chapterIdx ? " is-active" : ""}`}
                    />
                  ))}
                </div>
              </div>
              <h2 className="hero-chapter-title">{chapter.title[lang]}</h2>
              <p className="hero-chapter-sub">{chapter.subtitle[lang]}</p>
            </div>

            <div className="hero-cta-row hero-stagger">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate("projects")}
              >
                <span>{portfolioConfig.hero.primaryCta[lang]}</span>
                <ArrowUpRight size={17} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate("journey")}
              >
                <Sparkles size={16} />
                <span>{portfolioConfig.hero.secondaryCta[lang]}</span>
              </button>
            </div>

            <div className="scroll-cue hero-stagger">
              <ArrowDown size={14} />
              <span>
                {lang === "en"
                  ? "Scroll to scrub reel & orbit 3D architecture"
                  : "اسكرول لتحريك الفيديو واستكشاف المجسم ثلاثي الأبعاد"}
              </span>
            </div>
          </div>

          <div className="hero-visual-col hero-stagger">
            <div ref={frameOuterRef} className="cinema-frame-outer">
              <div className="cinema-frame-inner">
                {heroMode === "cinema-hybrid" ? (
                  <>
                    <canvas
                      ref={canvasRef}
                      width={496}
                      height={864}
                      className="cinema-canvas"
                    />
                    <div className="cinema-glass-sheen" aria-hidden="true" />
                    <div className="cinema-hud-top">
                      <span>REEL SCRUB</span>
                      <span>
                        FRAME {paddedFrame} / {paddedTotal}
                      </span>
                    </div>
                    <div className="cinema-hud-bottom">
                      <span>{portfolioConfig.brand.location[lang]}</span>
                      <span>SCROLL {String(scrollPct).padStart(2, "0")}%</span>
                    </div>
                  </>
                ) : (
                  <div className="cinema-3d-core-card">
                    <div className="eyebrow" style={{ marginBottom: 0 }}>
                      3D ENGINE CORE
                    </div>
                    <img
                      src={portfolioConfig.brand.portraitPath}
                      alt={portfolioConfig.brand.name[lang]}
                      className="cinema-3d-portrait"
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          fontSize: "1.18rem",
                          marginBottom: 6
                        }}
                      >
                        {portfolioConfig.brand.name[lang]}
                      </div>
                      <div
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--text-secondary)"
                        }}
                      >
                        {portfolioConfig.brand.tagline[lang]}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
