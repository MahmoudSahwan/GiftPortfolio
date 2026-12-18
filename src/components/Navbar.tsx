import { useEffect, useRef } from "react";
import { Languages } from "lucide-react";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang, ThemeId } from "../types/portfolio";

interface NavbarProps {
  lang: Lang;
  theme: ThemeId;
  onToggleLang: () => void;
  onChangeTheme: (id: ThemeId) => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "hero", label: { en: "Overview", ar: "الرئيسية" } },
  { id: "skills", label: { en: "3D Stack", ar: "المهارات 3D" } },
  { id: "projects", label: { en: "Systems", ar: "المشاريع" } },
  { id: "terminal", label: { en: "Terminal", ar: "التيرمنال" } },
  { id: "journey", label: { en: "Vault", ar: "الهدايا" } },
  { id: "contact", label: { en: "Contact", ar: "تواصل" } }
];

export function Navbar({
  lang,
  theme,
  onToggleLang,
  onChangeTheme,
  onNavigate
}: NavbarProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / max, 0), 1);
      bar.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const themeList = Object.values(portfolioConfig.themes);

  return (
    <header className="site-navbar">
      <div ref={progressBarRef} className="nav-progress-bar" aria-hidden="true" />
      <div className="nav-inner">
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("hero");
          }}
        >
          <img
            src={portfolioConfig.brand.monogramPath}
            alt={portfolioConfig.brand.name[lang]}
          />
          <div className="nav-brand-text">
            <span className="nav-brand-name">
              {portfolioConfig.brand.name[lang]}
            </span>
            <span className="nav-brand-sub">.NET · AI · 3D</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link-btn"
              onClick={() => onNavigate(item.id)}
            >
              {item.label[lang]}
            </button>
          ))}
        </nav>

        <div className="nav-controls">
          <div
            className="theme-pill-group"
            role="group"
            aria-label={lang === "en" ? "Color theme" : "ألوان الموقع"}
          >
            {themeList.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-swatch-btn${theme === t.id ? " is-active" : ""}`}
                style={{ backgroundColor: t.swatch }}
                title={t.label[lang]}
                aria-label={t.label[lang]}
                aria-pressed={theme === t.id}
                onClick={() => onChangeTheme(t.id)}
              />
            ))}
          </div>

          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label="Toggle language"
          >
            <Languages size={14} />
            <span>{lang === "en" ? "عربي" : "EN"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
