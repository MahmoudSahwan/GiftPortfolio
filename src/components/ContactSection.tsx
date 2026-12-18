import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle
} from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang } from "../types/portfolio";

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: portfolioConfig.brand.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        setCairoTime(formatted);
      } catch {
        setCairoTime("GMT+2");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Magnetic button motion with gsap.quickTo
  useGSAP(
    () => {
      if (window.matchMedia("(hover: none)").matches) return;
      const btns = gsap.utils.toArray<HTMLElement>(".magnetic-btn");
      const cleanups: Array<() => void> = [];

      btns.forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power2.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power2.out" });

        const onMove = (e: PointerEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
          xTo(dx);
          yTo(dy);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      <section id="contact" ref={sectionRef} className="section-block">
        <div className="container">
          <div className="contact-card">
            <div className="eyebrow">{portfolioConfig.contact.eyebrow[lang]}</div>
            <h2
              className="section-title"
              style={{ maxWidth: 740, marginInline: "auto" }}
            >
              {portfolioConfig.contact.heading[lang]}
            </h2>
            <p
              className="section-subtitle"
              style={{ maxWidth: 640, marginInline: "auto" }}
            >
              {portfolioConfig.contact.subheading[lang]}
            </p>

            <div className="contact-actions-grid">
              <a
                href={portfolioConfig.contact.facebook}
                target="_blank"
                rel="noreferrer"
                className="btn-primary magnetic-btn"
              >
                <MessageCircle size={17} />
                <span>
                  {lang === "en"
                    ? "Official Facebook Page"
                    : "صفحة فيسبوك الرسمية"}
                </span>
                <ExternalLink size={15} />
              </a>

              <a
                href={portfolioConfig.contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary magnetic-btn"
              >
                <MessageCircle size={16} />
                <span>
                  {lang === "en" ? "WhatsApp · 01023532759" : "واتساب · 01023532759"}
                </span>
                <ExternalLink size={14} />
              </a>

              <button
                type="button"
                className="btn-secondary magnetic-btn"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>
                  {copied
                    ? lang === "en"
                      ? "Email Copied!"
                      : "تم نسخ الإيميل!"
                    : portfolioConfig.contact.email}
                </span>
              </button>

              <a
                href={portfolioConfig.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary magnetic-btn"
              >
                <span>GitHub</span>
                <ExternalLink size={15} />
              </a>

              <a
                href={portfolioConfig.contact.cvUrl}
                download
                className="btn-secondary magnetic-btn"
              >
                <Download size={16} />
                <span>{lang === "en" ? "Download ATS CV" : "تحميل السيرة الذاتية CV"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src={portfolioConfig.brand.monogramPath}
              alt=""
              style={{ width: 22, height: 22 }}
            />
            <span>
              {portfolioConfig.brand.name[lang]} ·{" "}
              {lang === "en"
                ? "Built with Three.js + GSAP ScrollTrigger"
                : "مبني بتقنية Three.js و GSAP ScrollTrigger"}
            </span>
          </div>

          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>
            {portfolioConfig.brand.location[lang]} · {cairoTime} EET
          </div>
        </div>
      </footer>

      {copied && (
        <div className="toast-banner" role="status">
          {lang === "en"
            ? `Copied ${portfolioConfig.contact.email} to clipboard`
            : `تم نسخ الإيميل: ${portfolioConfig.contact.email}`}
        </div>
      )}
    </>
  );
}
