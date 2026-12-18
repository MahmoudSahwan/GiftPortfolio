# 3D Developer Portfolio Flagship (React + Three.js + GSAP ScrollTrigger)

> Open-source 3D interactive developer portfolio engineered with **Vite + React 19 + TypeScript + Three.js + GSAP ScrollTrigger + Lenis**.  
> Designed to customize completely from **one config file** (`src/config/portfolio.config.ts`) and deploy free on **Vercel** in 3 minutes.

---

## ✨ المميزات الرئيسية | Key Features

- **Persistent Three.js WebGL Engine:** Geometric Obsidian core, orbital rings & 1,350 layered depth particles synced dynamically to scroll and mouse parallax.
- **Hybrid Scroll-Scrubbed Hero:** Supports Apple-style **60 FPS Canvas WebP Video Scrubbing** (`Cinema Scroll`) AND a built-in **3D Core Mode** fallback with portrait + tagline.
- **Interactive 3D Tech Sphere + Bento Pillars:** Draggable Fibonacci sphere of tech nodes with scroll-triggered count-up metrics.
- **GSAP Horizontal Projects Rail + Case Study Modal:** Pinned horizontal scroll showcase on desktop with real-time 3D pointer tilt cards and accessible Case Study drawer.
- **Live Developer Terminal:** Interactive command console (`whoami`, `skills`, `projects`, `gifts`, `theme gold|emerald|cobalt`, `lang en|ar`, `contact`).
- **Instant EN (LTR) / عربي (RTL) + 3 Color Presets:** `Noir Gold`, `Cyber Emerald`, and `Cobalt Frost`.

---

## 🚀 التشغيل والتعديل في 3 خطوات | 3-Minute Setup

### 1) التثبيت والتشغيل المحلي | Install & Run Locally
Requires **Node.js 18+** (and optionally **FFmpeg** only if you replace the scroll-scrubbed hero video):

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in your browser.

### 2) تخصيص بياناتك في ملف واحد | Customize Everything in 1 File
Open **`src/config/portfolio.config.ts`** and edit:
- `brand`: Your name (`en` & `ar`), role, tagline, location, timezone.
- `defaults`: Default `theme` (`"noir-gold" | "cyber-emerald" | "cobalt-frost"`), `lang` (`"en" | "ar"`), and `heroMode` (`"cinema-hybrid" | "3d-only"`).
- `skills`, `projects`, `timeline`, `giftsVault`, `contact`: Your own projects, links, email, WhatsApp, GitHub, and CV file (`/public/Mahmoud_Sahwan_CV.docx`).

### 3) تغيير فيديو السكرول (اختياري) | Swap Scroll Video (Optional)
If you want your own MP4 video scrubbed smoothly inside the Hero Cinema Frame:

```bash
npm run extract-frames -- path/to/your-video.mp4
```

This automatically extracts crisp WebP frames into `public/hero-frames/` and updates `public/hero-frames/manifest.json` (supports both vertical `9:16` and horizontal `16:9` MP4s).

If you prefer no video at all, simply set `defaults.heroMode: "3d-only"` in `src/config/portfolio.config.ts` and drop your photo at `public/images/portrait.webp`.

---

## 🌐 النشر المجاني على Vercel | Free Deploy to Vercel (3 Minutes)

### Option A — Via GitHub + Vercel Dashboard (Easiest)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) -> **Add New Project** -> Import your repository.
3. Framework preset is auto-detected as **Vite** (`Build Command: npm run build`, `Output Directory: dist`). Click **Deploy**!

### Option B — Via Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

The included `vercel.json` handles SPA routing automatically.

---

Built & shared by **Mahmoud Sahwan** — [Official Facebook Page](https://www.facebook.com/MahmoudSahwanDev/) · [GitHub](https://github.com/MahmoudSahwan)
