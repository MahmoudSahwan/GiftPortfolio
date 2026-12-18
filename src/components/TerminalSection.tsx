import { useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { portfolioConfig } from "../config/portfolio.config";
import type { Lang, ThemeId } from "../types/portfolio";

interface TerminalSectionProps {
  lang: Lang;
  onChangeTheme: (theme: ThemeId) => void;
  onSetLang: (lang: Lang) => void;
}

interface LogEntry {
  id: number;
  command: string;
  output: string;
  link?: { label: string; url: string };
}

const QUICK_COMMANDS = [
  "whoami",
  "skills",
  "projects",
  "gifts",
  "theme emerald",
  "theme cobalt",
  "theme gold",
  "lang ar",
  "clear"
];

export function TerminalSection({
  lang,
  onChangeTheme,
  onSetLang
}: TerminalSectionProps) {
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(2);

  const [entries, setEntries] = useState<LogEntry[]>([
    {
      id: 1,
      command: "whoami",
      output:
        "Mahmoud Sahwan — Software Engineer | .NET 9 Architect | AI & n8n Automation Builder.\nFocused on transactional SQL safety, Clean Architecture, open-source creator tools (JoRecord), and creative 3D web experiences."
    }
  ]);

  const scrollBottom = () => {
    window.setTimeout(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear" || cmd === "cls") {
      setEntries([]);
      setInput("");
      return;
    }

    let output = "";
    let link: { label: string; url: string } | undefined;

    if (cmd === "help") {
      output =
        "Available commands:\n  whoami                 -> Engineer bio & architecture focus\n  skills                 -> .NET, SQL, n8n, Three.js & GSAP stack\n  projects               -> Showcase projects summary\n  gifts                  -> Direct link to 12 Free Drive Folders & 5 Master Books\n  theme gold|emerald|cobalt -> Live 3D & UI theme switch\n  lang en|ar             -> Instant LTR / RTL language switch\n  contact                -> Direct channels\n  clear                  -> Clear console";
    } else if (cmd === "whoami") {
      output =
        "Mahmoud Sahwan (محمود صهوان)\nRole: Software Engineer · .NET Architect · AI Automation Builder\nLocation: Cairo, Egypt (Africa/Cairo)\nPhilosophy: Analytical clinical precision applied to production software.";
    } else if (cmd === "skills") {
      output =
        "[Backend]   .NET 9, C# 13, ASP.NET Core, Clean Architecture, CQRS, EF Core, LINQ\n[Data]      SQL Server, Indexing, Snapshot/ACID Transactions, Redis\n[AI/Auto]   n8n Self-Hosted, Docker Compose, Meta Graph API, Gemini / LLM Agents\n[Frontend]  React 19, TypeScript, Three.js WebGL, GSAP ScrollTrigger, Lenis";
    } else if (cmd === "projects") {
      output =
        "1. JoRecord Studio Recorder — Open-Source 60 FPS Windows capture tool\n2. JoPOS Enterprise         — ACID-safe retail POS & inventory engine\n3. SmartClinic .NET 9 API   — Conflict-free healthcare Clean Architecture API\n4. n8n AI Comment-to-DM     — Zero-subscription Docker automation engine";
    } else if (cmd === "gifts") {
      output =
        "Unlocked Free Vault: 5 Master Engineering Books (66+ pages), JoRecord, 3 RTL Excel Business Systems & Docker n8n Starter Kit.";
      link = {
        label: "Open Google Drive All-in-One Vault ->",
        url: portfolioConfig.giftsVault.driveHubUrl
      };
    } else if (cmd === "contact") {
      output = `Official Page: ${portfolioConfig.contact.facebook}\nWhatsApp:      +20 102 353 2759 (${portfolioConfig.contact.whatsapp})\nEmail:         ${portfolioConfig.contact.email}\nGitHub:        ${portfolioConfig.contact.github}`;
      link = {
        label: "Visit Mahmoud Sahwan Official Facebook Page ->",
        url: portfolioConfig.contact.facebook
      };
    } else if (cmd === "theme gold" || cmd === "theme noir-gold") {
      onChangeTheme("noir-gold");
      output = "Theme switched live -> Noir Gold (#C8A55C) + 3D WebGL scene updated.";
    } else if (cmd === "theme emerald" || cmd === "theme cyber-emerald") {
      onChangeTheme("cyber-emerald");
      output =
        "Theme switched live -> Cyber Emerald (#10B981) + 3D WebGL scene updated.";
    } else if (cmd === "theme cobalt" || cmd === "theme cobalt-frost") {
      onChangeTheme("cobalt-frost");
      output =
        "Theme switched live -> Cobalt Frost (#60A5FA) + 3D WebGL scene updated.";
    } else if (cmd === "lang ar") {
      onSetLang("ar");
      output = "تم تحويل واجهة الموقع إلى العربية (RTL) بنجاح.";
    } else if (cmd === "lang en") {
      onSetLang("en");
      output = "Interface switched to English (LTR).";
    } else {
      output = `Unknown command: "${cmd}". Type "help" or click one of the command pills above.`;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: rawCmd, output, link }]);
    setInput("");
    scrollBottom();
  };

  const promptPrefix = `${portfolioConfig.terminal.user}@${portfolioConfig.terminal.hostname}:~$`;

  return (
    <section id="terminal" className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{portfolioConfig.terminal.eyebrow[lang]}</div>
          <h2 className="section-title">{portfolioConfig.terminal.heading[lang]}</h2>
          <p className="section-subtitle">
            {portfolioConfig.terminal.subheading[lang]}
          </p>
        </div>

        <div className="terminal-shell">
          <div className="terminal-chrome">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div className="terminal-dots" aria-hidden="true">
                <span style={{ background: "#EF4444" }} />
                <span style={{ background: "#F59E0B" }} />
                <span style={{ background: "#10B981" }} />
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.76rem",
                  color: "var(--text-secondary)"
                }}
              >
                <TerminalIcon size={14} />
                {promptPrefix}
              </span>
            </div>

            <div className="terminal-quick-pills">
              {QUICK_COMMANDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="cmd-pill"
                  onClick={() => runCommand(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div ref={bodyRef} className="terminal-body">
            {entries.map((entry) => (
              <div key={entry.id} className="terminal-entry">
                <div className="terminal-cmd-line">
                  {promptPrefix} {entry.command}
                </div>
                <div className="terminal-output">{entry.output}</div>
                {entry.link && (
                  <div style={{ marginTop: 6 }}>
                    <a
                      href={entry.link.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "var(--accent-bright)",
                        textDecoration: "underline"
                      }}
                    >
                      {entry.link.label}
                    </a>
                  </div>
                )}
              </div>
            ))}

            <form
              className="terminal-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
            >
              <span className="terminal-cmd-line" style={{ marginBottom: 0 }}>
                {promptPrefix}
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="terminal-input"
                placeholder='Type "help", "gifts", "theme emerald", or "lang ar"...'
                aria-label="Interactive developer terminal input"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
