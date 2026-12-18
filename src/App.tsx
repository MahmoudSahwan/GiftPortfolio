import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap";
import { portfolioConfig } from "./config/portfolio.config";
import type { HeroMode, Lang, ThemeId } from "./types/portfolio";
import { Scene3DBackground } from "./components/Scene3DBackground";
import { Preloader } from "./components/Preloader";
import { CursorSpotlight } from "./components/CursorSpotlight";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { TerminalSection } from "./components/TerminalSection";
import { TimelineGiftsSection } from "./components/TimelineGiftsSection";
import { ContactSection } from "./components/ContactSection";

export function App() {
  const [theme, setTheme] = useState<ThemeId>(portfolioConfig.defaults.theme);
  const [lang, setLang] = useState<Lang>(portfolioConfig.defaults.lang);
  const [heroMode, setHeroMode] = useState<HeroMode>(
    portfolioConfig.defaults.heroMode
  );
  const [loadProgress, setLoadProgress] = useState(12);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Sync direction & language on <html> and refresh GSAP ScrollTrigger positions cleanly
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.title =
      lang === "en"
        ? `${portfolioConfig.brand.name.en} — ${portfolioConfig.brand.role.en}`
        : `${portfolioConfig.brand.name.ar} — ${portfolioConfig.brand.role.ar}`;

    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [lang]);

  // Smooth scrolling with Lenis synced deterministically to GSAP ticker
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleFramesProgress = useCallback((pct: number, ready: boolean) => {
    setLoadProgress((prev) => Math.max(prev, pct));
    if (ready) {
      setLoadProgress(100);
      setPreloaderDone(true);
    }
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -12 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <Preloader progress={loadProgress} done={preloaderDone} />
      <Scene3DBackground theme={theme} heroMode={heroMode} />
      <CursorSpotlight />

      <div className="app-shell">
        <Navbar
          lang={lang}
          theme={theme}
          onToggleLang={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
          onChangeTheme={setTheme}
          onNavigate={handleNavigate}
        />

        <main>
          <HeroSection
            lang={lang}
            heroMode={heroMode}
            onToggleHeroMode={() =>
              setHeroMode((prev) =>
                prev === "cinema-hybrid" ? "3d-only" : "cinema-hybrid"
              )
            }
            onNavigate={handleNavigate}
            onFramesProgress={handleFramesProgress}
          />
          <SkillsSection lang={lang} />
          <ProjectsSection lang={lang} />
          <TerminalSection
            lang={lang}
            onChangeTheme={setTheme}
            onSetLang={setLang}
          />
          <TimelineGiftsSection lang={lang} />
          <ContactSection lang={lang} />
        </main>
      </div>
    </>
  );
}
export default App;
