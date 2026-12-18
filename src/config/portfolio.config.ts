import type { PortfolioConfig } from "../types/portfolio";

/**
 * ============================================================================
 * SINGLE-FILE PORTFOLIO CONFIGURATION
 * Edit this file to customize brand identity, theme, hero video/3D mode,
 * skills, projects, timeline, free vault links, and contact details.
 * ============================================================================
 */
export const portfolioConfig: PortfolioConfig = {
  defaults: {
    theme: "noir-gold",
    lang: "en",
    heroMode: "cinema-hybrid"
  },

  themes: {
    "noir-gold": {
      id: "noir-gold",
      label: { en: "Noir Gold", ar: "ذهبي ليلي" },
      swatch: "#C8A55C",
      bgVoid: "#09090D",
      bgSurface: "#121218",
      bgElevated: "#1B1B24",
      accent: "#C8A55C",
      accentBright: "#EAD08C",
      accentRgb: "200, 165, 92",
      textPrimary: "#FAF6EE",
      textSecondary: "#C5BEB0",
      textMuted: "#7E786D",
      borderSubtle: "rgba(200, 165, 92, 0.22)",
      threePrimary: "#C8A55C",
      threeSecondary: "#F3D999",
      threeFog: "#09090D"
    },
    "cyber-emerald": {
      id: "cyber-emerald",
      label: { en: "Cyber Emerald", ar: "زمردي تقني" },
      swatch: "#10B981",
      bgVoid: "#070C0B",
      bgSurface: "#0E1715",
      bgElevated: "#14221F",
      accent: "#10B981",
      accentBright: "#5EEAD4",
      accentRgb: "16, 185, 129",
      textPrimary: "#ECFDF5",
      textSecondary: "#A7C4BB",
      textMuted: "#6B887F",
      borderSubtle: "rgba(16, 185, 129, 0.24)",
      threePrimary: "#10B981",
      threeSecondary: "#34D399",
      threeFog: "#070C0B"
    },
    "cobalt-frost": {
      id: "cobalt-frost",
      label: { en: "Cobalt Frost", ar: "أزرق كوبالت" },
      swatch: "#3B82F6",
      bgVoid: "#080B12",
      bgSurface: "#101624",
      bgElevated: "#182135",
      accent: "#60A5FA",
      accentBright: "#93C5FD",
      accentRgb: "96, 165, 250",
      textPrimary: "#F0F6FF",
      textSecondary: "#B3C3DC",
      textMuted: "#6E7E98",
      borderSubtle: "rgba(96, 165, 250, 0.24)",
      threePrimary: "#3B82F6",
      threeSecondary: "#60A5FA",
      threeFog: "#080B12"
    }
  },

  brand: {
    name: {
      en: "Mahmoud Sahwan",
      ar: "محمود صهوان"
    },
    monogramPath: "/images/mark.svg",
    portraitPath: "/images/portrait.webp",
    role: {
      en: "Software Engineer · .NET Architect · AI Automation Builder",
      ar: "مهندس برمجيات · معماري .NET · مطور أنظمة ذكاء اصطناعي وأتمتة"
    },
    tagline: {
      en: "Engineering resilient .NET backends, transactional SQL systems, and self-hosted AI automations with precision and craft.",
      ar: "أبني أنظمة باك-إند قوية بـ .NET، وقواعد بيانات SQL محصّنة، وحلول أتمتة بالذكاء الاصطناعي بدقة هندسية حقيقية."
    },
    location: {
      en: "Cairo, Egypt",
      ar: "القاهرة، مصر"
    },
    timezone: "Africa/Cairo",
    availability: {
      en: "Available for Systems & Advisory",
      ar: "متاح لبناء الأنظمة والاستشارات"
    }
  },

  hero: {
    manifestUrl: "/hero-frames/manifest.json",
    chapters: [
      {
        index: "01",
        tag: {
          en: "01 / BACKEND ARCHITECTURE",
          ar: "01 / هندسة الباك-إند"
        },
        title: {
          en: "Production-Grade .NET & SQL Systems",
          ar: "أنظمة .NET و SQL صامدة في الإنتاج"
        },
        subtitle: {
          en: "Clean Architecture, CQRS, ACID transactions, and zero-downtime data integrity built from real retail and clinical workloads.",
          ar: "تطبيق Clean Architecture و CQRS وحماية المعاملات المالية والمخزنية بأعلى معايير الدقة والأداء."
        }
      },
      {
        index: "02",
        tag: {
          en: "02 / AI & N8N AUTOMATION",
          ar: "02 / الأتمتة والذكاء الاصطناعي"
        },
        title: {
          en: "Autonomous Workflows That Scale Business",
          ar: "مسارات أتمتة ذكية تضاعف إنتاجية البيزنس"
        },
        subtitle: {
          en: "Self-hosted Docker + n8n + Meta API pipelines and LLM agents turning manual operations into instant, reliable automation.",
          ar: "ربط Docker و n8n وواجهات Meta ووكلاء الذكاء الاصطناعي لتحويل العمليات اليومية إلى نظام يعمل تلقائياً."
        }
      },
      {
        index: "03",
        tag: {
          en: "03 / OPEN SOURCE & EDUCATION",
          ar: "03 / أدوات مفتوحة المصدر ومحتوى تقني"
        },
        title: {
          en: "Tools Built to Empower Developers",
          ar: "أدوات وموسوعات عملية لدعم المطورين"
        },
        subtitle: {
          en: "From JoRecord open-source screen capture to 5 structured engineering handbooks shared freely with the Arab developer community.",
          ar: "من برنامج JoRecord مفتوح المصدر إلى 5 كتب هندسية متخصصة ومشاريع عملية متاحة مجاناً للمجتمع التقني."
        }
      }
    ],
    primaryCta: {
      en: "Explore Flagship Work",
      ar: "استكشف المشاريع"
    },
    secondaryCta: {
      en: "Claim Free Dev Vault",
      ar: "احصل على مكتبة الهدايا"
    }
  },

  skills: {
    eyebrow: {
      en: "01 // TECHNICAL ARCHITECTURE",
      ar: "01 // البنية التقنية والمهارات"
    },
    heading: {
      en: "Interactive 3D Stack & Engineering Pillars",
      ar: "منظومة التقنيات ثلاثية الأبعاد وأركان الخبرة"
    },
    subheading: {
      en: "Drag the 3D tech sphere or inspect each engineering discipline powering production systems.",
      ar: "حرّك كرة التقنيات ثلاثية الأبعاد بالماوس أو استعرض أركان الخبرة التي نبني بها الأنظمة."
    },
    orbitNodes: [
      { label: ".NET 9", category: "backend", weight: 10 },
      { label: "C# 13", category: "backend", weight: 10 },
      { label: "ASP.NET Core", category: "backend", weight: 9 },
      { label: "SQL Server", category: "data", weight: 10 },
      { label: "EF Core & LINQ", category: "backend", weight: 9 },
      { label: "Clean Architecture", category: "backend", weight: 9 },
      { label: "n8n Workflows", category: "ai", weight: 9 },
      { label: "Docker", category: "data", weight: 8 },
      { label: "Redis Cache", category: "data", weight: 8 },
      { label: "React 19", category: "frontend", weight: 8 },
      { label: "TypeScript", category: "frontend", weight: 9 },
      { label: "Three.js", category: "frontend", weight: 8 },
      { label: "GSAP ScrollTrigger", category: "frontend", weight: 8 },
      { label: "LLM Agents", category: "ai", weight: 9 },
      { label: "Meta Graph API", category: "ai", weight: 8 },
      { label: "WPF / Desktop", category: "backend", weight: 8 }
    ],
    bentoPillars: [
      {
        id: "backend",
        eyebrow: { en: "CORE SPECIALIZATION", ar: "التخصص الأساسي" },
        title: { en: ".NET & SQL Architecture", ar: "هندسة .NET وقواعد SQL" },
        metricValue: 96,
        metricSuffix: "%",
        metricLabel: { en: "API & Transaction Reliability", ar: "اعتمادية الـ API والمعاملات" },
        tags: [".NET 9", "C#", "EF Core", "SQL Server", "CQRS", "Clean Arch"]
      },
      {
        id: "automation",
        eyebrow: { en: "AI & WORKFLOWS", ar: "الذكاء الاصطناعي والأتمتة" },
        title: { en: "n8n & AI Systems", ar: "أنظمة n8n ووكلاء AI" },
        metricValue: 24,
        metricSuffix: "/7",
        metricLabel: { en: "Automated Pipelines Running", ar: "تشغيل تلقائي مستمر" },
        tags: ["n8n", "Docker", "Gemini API", "Webhooks", "Meta API"]
      },
      {
        id: "frontend",
        eyebrow: { en: "CREATIVE INTERACTION", ar: "واجهات تفاعلية متقدمة" },
        title: { en: "3D Web & Desktop Tools", ar: "واجهات 3D وبرامج سطح المكتب" },
        metricValue: 60,
        metricSuffix: "FPS",
        metricLabel: { en: "Smooth Motion Performance", ar: "سلاسة الحركة والتفاعل" },
        tags: ["React", "TypeScript", "Three.js", "GSAP", "Desktop"]
      },
      {
        id: "community",
        eyebrow: { en: "OPEN SOURCE & GUIDES", ar: "مشاريع مفتوحة وموسوعات" },
        title: { en: "Knowledge & Craft", ar: "موسوعات وأدوات للمطورين" },
        metricValue: 66,
        metricSuffix: "+ pgs",
        metricLabel: { en: "Authored Technical Master Guides", ar: "صفحات كتب تقنية احترافية" },
        tags: ["5 Master Books", "JoRecord OSS", "Excel Systems", "ITI Prep"]
      }
    ]
  },

  projects: {
    eyebrow: {
      en: "02 // SELECTED ENGINEERING WORK",
      ar: "02 // أبرز المشاريع والأنظمة"
    },
    heading: {
      en: "Horizontal System Showcase",
      ar: "معرض الأنظمة والمشاريع التفاعلي"
    },
    subheading: {
      en: "Hover any 3D card to inspect depth, or click to open its full engineering case study.",
      ar: "مرّر الماوس لتجربة العمق ثلاثي الأبعاد، أو اضغط على أي مشروع لفتح دراسة الحالة الهندسية."
    },
    items: [
      {
        id: "jorecord",
        code: "SYS-01 // OPEN SOURCE",
        title: {
          en: "JoRecord Studio Recorder",
          ar: "برنامج JoRecord لتسجيل الشاشة"
        },
        category: {
          en: "Windows Desktop Tool · 60 FPS",
          ar: "أداة ويندوز مفتوحة المصدر · 60 FPS"
        },
        summary: {
          en: "Lightweight 60 FPS Windows screen, system-audio & mic recorder built for technical creators and educators — zero bloat, instant local MP4 output.",
          ar: "برنامج خفيف لتسجيل الشاشة وصوت النظام والمايك بسرعة 60 إطار/ثانية لصنّاع المحتوى التقني والمهندسين مجاناً وبكود مفتوح."
        },
        impactMetric: {
          en: "60 FPS Capture · Open Source Freeware",
          ar: "تسجيل 60 إطار/ثانية · مفتوح المصدر ومجاني"
        },
        stack: ["C# / .NET", "FFmpeg Pipeline", "WASAPI Audio", "Open Source"],
        accentTag: "OPEN SOURCE GIFT",
        artwork: "jorecord",
        iconImage: "/images/jorecord_icon.png",
        liveUrl:
          "https://drive.google.com/drive/folders/1fOb6V6KE1WgbehS59290TfLESZIHcbl1?usp=sharing",
        githubUrl: "https://github.com/MahmoudSahwan/JoRecord",
        caseStudy: {
          overview: {
            en: "Built to replace heavy, watermarked screen recorders when recording coding tutorials, UI reviews, and short-form dev Reels.",
            ar: "تم تطويره ليكون بديلاً سريعاً وخفيفاً لبرامج التسجيل الثقيلة أو المقيّدة بعلامات مائية أثناء شرح الكود وتصوير الريلز."
          },
          challenge: {
            en: "Synchronizing high-framerate screen frames with dual-channel audio (loopback desktop audio + microphone) on Windows without frame drops or massive RAM usage.",
            ar: "مزامنة التقاط الشاشة بمعدل إطارات مرتفع مع تسجيل صوت الكمبيوتر والمايك معاً على ويندوز بدون تقطيع أو استهلاك ضخم للرام."
          },
          architecture: {
            en: "Decoupled hardware capture pipeline feeding compressed stream buffers directly to muxer workers, keeping CPU overhead minimal alongside heavy IDEs.",
            ar: "فصل مسار التقاط الشاشة والصوت في خيوط معالجة متوازية مع ضغط مباشر، ليظل الأداء مستقراً حتى مع تشغيل Visual Studio أو Docker."
          },
          highlights: [
            {
              en: "Zero watermarks, zero time limits, clean instant setup.",
              ar: "بدون أي علامات مائية أو قيود وقت ومع ملف تشغيل وتثبيت مباشر."
            },
            {
              en: "Includes full QuickStart PDF + DOCX creator playbook.",
              ar: "مرفق مع دليل تشغيل سريع وإعدادات الصوت المثالية لشرح الكود."
            },
            {
              en: "Publicly open-sourced for developers to inspect and extend.",
              ar: "متاح مفتوح المصدر ليتمكن المطورون من دراسته والتطوير عليه."
            }
          ]
        }
      },
      {
        id: "jopos",
        code: "SYS-02 // ENTERPRISE POS",
        title: {
          en: "JoPOS Retail & Inventory Engine",
          ar: "سيستم JoPOS للمبيعات والمخازن"
        },
        category: {
          en: ".NET + SQL Server Transactional System",
          ar: "نظام كاشير ومخازن بـ .NET و SQL Server"
        },
        summary: {
          en: "ACID-compliant point-of-sale, barcode billing, safe stock deduction, audit trails, and Arabic RTL financial analytics for retail operations.",
          ar: "نظام مبيعات ومخازن متكامل يضمن سلامة الحسابات ومنع الأخطاء المخزنية عبر معاملات SQL محصّنة وتقارير أرباح فورية."
        },
        impactMetric: {
          en: "Zero Lost Invoices · Instant Stock Alerts",
          ar: "صفر فواتير مفقودة · تنبيهات نواقص فورية"
        },
        stack: [".NET Core", "SQL Server", "ACID Transactions", "Excel BI Export"],
        accentTag: "PRODUCTION SYSTEM",
        artwork: "pos",
        liveUrl:
          "https://drive.google.com/drive/folders/1_YBVqzWKggY5mbgOFpjg1XMJtcDs70O2?usp=drive_link",
        caseStudy: {
          overview: {
            en: "Engineered from real retail pain points where unchecked SQL queries, unindexed invoice tables, or partial writes corrupt daily inventory balances.",
            ar: "مبني من واقع تشغيل المحلات لحل مشاكل تضارب الأرصدة، بطء الفواتير، وأخطاء الحذف غير المحمية في قواعد البيانات."
          },
          challenge: {
            en: "Guaranteeing atomic invoice + inventory movement + drawer shift reconciliation even during sudden power loss or concurrent cashier stations.",
            ar: "ضمان تسجيل الفاتورة وخصم المخزون وتقفيل الدرج كعملية ذرية واحدة حتى لو انقطعت الكهرباء أو تزامن أكثر من كاشير."
          },
          architecture: {
            en: "Strict SQL Server Serializable/Snapshot isolation patterns, computed profit audit views, indexed barcode lookup, and automated reorder threshold monitoring.",
            ar: "استخدام SQL Transactions مع مستويات عزل دقيقة، فهارس سريعة لقراءة الباركود، ومؤشرات إعادة الطلب التلقائية."
          },
          highlights: [
            {
              en: "Protected against accidental mass updates/deletes via safe transaction patterns.",
              ar: "حماية كاملة من أخطاء الحذف والتعديل العشوائي في SQL."
            },
            {
              en: "Paired with our free 4-sheet RTL Excel Shop Cashier Pro workbook.",
              ar: "متكامل مع شيت الإكسيل الاحترافي المرفق في مكتبة الهدايا لإدارة المحلات."
            }
          ]
        }
      },
      {
        id: "smartclinic",
        code: "SYS-03 // HEALTHCARE API",
        title: {
          en: "SmartClinic .NET 9 Clean API",
          ar: "منصة SmartClinic الطبية (.NET 9)"
        },
        category: {
          en: "Clean Architecture · CQRS · EF Core 9",
          ar: "معمارية Clean Architecture · CQRS · .NET 9"
        },
        summary: {
          en: "Modular medical clinic booking & patient ledger API built with .NET 9, CQRS, JWT Role-Based Auth, conflict-free slot locking, and doctor payout ledgers.",
          ar: "واجهة API طبية متكاملة لإدارة الحجوزات وملفات المرضى وحسابات الأطباء بدون تضارب مواعيد باستخدام .NET 9 و Clean Architecture."
        },
        impactMetric: {
          en: "Conflict-Free Slots · <35ms P95 API",
          ar: "منع تضارب الحجوزات · استجابة تحت 35ms"
        },
        stack: [".NET 9 Web API", "Clean Architecture", "EF Core", "SQL Indexing"],
        accentTag: "CLEAN ARCHITECTURE",
        artwork: "clinic",
        liveUrl:
          "https://drive.google.com/drive/folders/1CQi5YNVR9fWxyzHmG1oMMKooEB1LzHh5?usp=drive_link",
        caseStudy: {
          overview: {
            en: "Combines Mahmoud's clinical/pharmacy domain precision with modern .NET backend architecture for multi-doctor clinics.",
            ar: "يجمع بين الدقة الطبية وهندسة الباك-إند الحديثة لإدارة العيادات والمراكز متعددة التخصصات."
          },
          challenge: {
            en: "Preventing double-booked time slots under race conditions while supporting flexible walk-in queues, follow-ups, and multi-tier permissions.",
            ar: "منع حجز نفس الموعد لمريضين في نفس اللحظة مع دعم قوائم الانتظار والكشوفات السريعة وصلاحيات الأطباء والاستقبال."
          },
          architecture: {
            en: "Four-layer Clean Architecture (Domain, Application CQRS handlers, Infrastructure EF Core 9 repositories, Presentation Minimal/Controller endpoints) + Result pattern.",
            ar: "تقسيم معماري من 4 طبقات مستقلة مع Result Pattern ومعالجة أخطاء مركزية بـ Global Exception Handler."
          },
          highlights: [
            {
              en: "Zero leaky domain entities — strict DTO contracts and validation pipelines.",
              ar: "فصل كامل للكيانات باستخدام DTOs وفحص تلقائي للمدخلات."
            },
            {
              en: "Accompanied by our free Clinic Bookings & Revenue Excel Tracker.",
              ar: "مدعوم بشيت حجوزات وإيرادات العيادة المتاح مجاناً للأطباء والمبرمجين."
            }
          ]
        }
      },
      {
        id: "n8n-suite",
        code: "SYS-04 // AI AUTOMATION",
        title: {
          en: "AI & n8n Comment-to-DM Engine",
          ar: "منظومة الأتمتة بالذكاء الاصطناعي و n8n"
        },
        category: {
          en: "Docker · n8n · LLM · Meta Webhooks",
          ar: "Docker · n8n · ذكاء اصطناعي · Meta API"
        },
        summary: {
          en: "Self-hosted automation infrastructure running on Docker + Cloudflare Tunnel + n8n to automate creator Comment-to-DM delivery and AI lead qualification.",
          ar: "بنية أتمتة ذاتية الاستضافة على Docker و n8n لإدارة الردود التلقائية على التعليقات وإرسال الملفات وتأهيل العملاء بالذكاء الاصطناعي."
        },
        impactMetric: {
          en: "0 EGP SaaS Fees · Instant Webhook Routing",
          ar: "صفر اشتراكات شهرية · تنفيذ فوري عبر Webhooks"
        },
        stack: ["n8n", "Docker Compose", "Meta Graph API", "OpenAI / Gemini"],
        accentTag: "SELF-HOSTED AI",
        artwork: "automation",
        liveUrl:
          "https://drive.google.com/drive/folders/1L02sDje83MTDkXeH7Be-AO68BlgwP1mr?usp=sharing",
        caseStudy: {
          overview: {
            en: "Built as an unlimited, self-hosted alternative to expensive SaaS comment-automation subscriptions, complete with production Docker Compose templates.",
            ar: "بديل عملي ومفتوح لاستبدال الاشتراكات الشهرية المكلفة بأتمتة كاملة مملوكة بالكامل على جهازك أو سيرفر خاص."
          },
          challenge: {
            en: "Verifying Meta Webhook signatures cleanly, parsing dynamic Arabic/English keyword triggers, and keeping responses fast within API rate limits.",
            ar: "التحقق الآمن من Meta Webhooks وتحليل الكلمات المفتاحية بالعربي والإنجليزي مع الحفاظ على سرعة الرد وحدود الـ API."
          },
          architecture: {
            en: "Importable n8n JSON graphs backed by PostgreSQL/SQLite persistence, Docker Compose orchestration, and Cloudflare zero-port exposure.",
            ar: "ملفات n8n JSON جاهزة للاستيراد داخل Docker Compose محمية عبر Cloudflare بدون فتح Ports مباشرة."
          },
          highlights: [
            {
              en: "Includes 2 import-ready n8n workflow JSONs + Docker Compose kit in the Free Vault.",
              ar: "يضم 2 Workflow JSON جاهزين للاستيراد مباشرة مع ملف Docker في مكتبة الهدايا."
            },
            {
              en: "Processes lead tagging, resource delivery, and CRM logging automatically.",
              ar: "يسجل بيانات المتابعين ويرسل الروابط والملفات تلقائياً في ثوانٍ."
            }
          ]
        }
      }
    ]
  },

  terminal: {
    eyebrow: {
      en: "03 // INTERACTIVE CONSOLE",
      ar: "03 // التيرمنال التفاعلي"
    },
    heading: {
      en: "Query My Stack, Themes & Free Vault Live",
      ar: "تفاعل مع النظام، الثيمات ومكتبة الهدايا من سطر الأوامر"
    },
    subheading: {
      en: "Click any quick command pill below or type a command — `theme` and `lang` mutate the live website in real time.",
      ar: "اضغط على أي أمر سريع أو اكتب بنفسك — أوامر `theme` و `lang` تغيّر شكل ولغة الموقع فوراً."
    },
    hostname: "sahwan.dev",
    user: "visitor"
  },

  timeline: {
    eyebrow: {
      en: "04 // ENGINEERING JOURNEY",
      ar: "04 // المسيرة الهندسية"
    },
    heading: {
      en: "Precision Across Disciplines",
      ar: "من الدقة التحليلية إلى هندسة الأنظمة"
    },
    milestones: [
      {
        period: "PHASE 01",
        badge: { en: "ANALYTICAL FOUNDATION", ar: "الأساس العلمي والدقة" },
        title: {
          en: "Clinical Discipline Meets Systems Thinking",
          ar: "الانضباط العلمي والانتقال لهندسة البرمجيات"
        },
        organization: { en: "Systems & Analytical Craft", ar: "منهجية التحليل والدقة" },
        description: {
          en: "Brought zero-tolerance-for-error analytical rigor into software engineering — treating every database schema and API edge case with clinical precision.",
          ar: "الانتقال بمنهجية الدقة الصفرية في التعامل مع البيانات إلى تصميم قواعد البيانات وهندسة البرمجيات وحالات الخطأ."
        }
      },
      {
        period: "PHASE 02",
        badge: { en: "CORE ARCHITECTURE", ar: "إتقان الباك-إند والـ ITI" },
        title: {
          en: "Deep C#, CLR Internals & SQL Optimization",
          ar: "التعمق في C#، بنية CLR وتحسين قواعد SQL"
        },
        organization: { en: ".NET Ecosystem & Track Prep", ar: "منظومة .NET وتأهيل الإنترفيو" },
        description: {
          en: "Mastered memory management, async state machines, LINQ deferred execution, SOLID OOP refactoring, and indexing strategies tested in tough technical interviews.",
          ar: "إتقان إدارة الذاكرة، الـ Async/Await، الـ LINQ، مبادئ SOLID، وتحسين استعلامات SQL لبناء أنظمة عالية الاعتمادية."
        }
      },
      {
        period: "PHASE 03",
        badge: { en: "PRODUCTION SYSTEMS", ar: "بناء أنظمة الإنتاج" },
        title: {
          en: "JoDigital Systems: JoPOS, SmartClinic & AI Pipelines",
          ar: "تأسيس حلول JoDigital: أنظمة مبيعات وعيادات وأتمتة"
        },
        organization: { en: "JoDigital Agency & Client Delivery", ar: "JoDigital Agency ومشاريع العملاء" },
        description: {
          en: "Delivered real transactional retail systems, clinic booking APIs, custom Excel BI workbooks, and Docker/n8n AI automation engines.",
          ar: "تسليم أنظمة حقيقية للمحلات والعيادات وأنظمة تقارير Excel الاحترافية بجانب مسارات الأتمتة بالذكاء الاصطناعي."
        }
      },
      {
        period: "PHASE 04",
        badge: { en: "OPEN SOURCE & EDUCATION", ar: "المجتمع والموسوعات" },
        title: {
          en: "Open Tools, Master Guides & Next-Gen Web",
          ar: "أدوات مفتوحة المصدر وموسوعات المطورين"
        },
        organization: { en: "Mahmoud Sahwan — Official Dev Hub", ar: "الصفحة الرسمية — محمود صهوان" },
        description: {
          en: "Released JoRecord open source, authored 5 multi-chapter engineering handbooks, and built 3D interactive web templates to elevate the developer community.",
          ar: "إطلاق JoRecord مجاناً، وتأليف 5 كتب هندسية عملية، وبناء قوالب 3D احترافية لدعم المبرمجين وأصحاب المشاريع."
        }
      }
    ]
  },

  giftsVault: {
    badge: { en: "FREE DEVELOPER & BUSINESS VAULT", ar: "مكتبة الهدايا والموسوعات المجانية" },
    title: {
      en: "5 Master Books, JoRecord, Excel Pro Systems & n8n Kit",
      ar: "5 كتب هندسية + JoRecord + أنظمة Excel + باقة n8n"
    },
    description: {
      en: "Access the complete organized Google Drive library directly — covering CLR/.NET, 50 OOP Interview Solutions, SQL Safety, ITI Admission Handbook, Web Zero-to-Pro, RTL Excel Workbooks, and Docker n8n Workflows.",
      ar: "ادخل مباشرة على مكتبة Google Drive المرتبة بالكامل — تشمل كتب .NET و OOP و SQL ودليل ITI وأساسيات الويب بجانب برنامج JoRecord وشيتات Excel الاحترافية وباقة الأتمتة."
    },
    itemsCount: {
      en: "12 Curated Folders · 66+ Pages of Guides",
      ar: "12 مجلد مرتب · أكثر من 66 صفحة شروحات عملية"
    },
    highlights: [
      { en: "5 Human-Authored Engineering Master PDFs", ar: "5 كتب هندسية متخصصة بأسلوب عملي حقيقي" },
      { en: "JoRecord 60 FPS Windows Screen Recorder", ar: "برنامج JoRecord 60 FPS لتسجيل الشاشة" },
      { en: "3 Bilingual RTL Excel Business Systems", ar: "3 شيتات إكسيل احترافية (كاشير / عيادة / فريلانس)" },
      { en: "Docker + n8n Self-Hosted AI Starter Kit", ar: "باقة Docker + n8n الجاهزة للأتمتة بالـ AI" }
    ],
    driveHubUrl:
      "https://drive.google.com/drive/folders/1L02sDje83MTDkXeH7Be-AO68BlgwP1mr?usp=sharing",
    facebookPageUrl: "https://www.facebook.com/MahmoudSahwanDev/",
    ctaDrive: {
      en: "Open Free Drive Vault",
      ar: "افتح مكتبة الهدايا (Drive)"
    },
    ctaPage: {
      en: "Follow Official Page",
      ar: "تابع الصفحة الرسمية"
    }
  },

  contact: {
    eyebrow: {
      en: "05 // INITIATE CONNECTION",
      ar: "05 // تواصل لبناء نظامك القادم"
    },
    heading: {
      en: "Let’s Architect Something Unforgettable.",
      ar: "خلّينا نبني نظامك أو موقعك القادم باحترافية."
    },
    subheading: {
      en: "Available for custom .NET backend architectures, n8n AI automation, and flagship 3D web experiences.",
      ar: "متاح لبناء أنظمة .NET المتكاملة، وأتمتة الـ AI بـ n8n، وتصميم مواقع بورتفوليو 3D احترافية."
    },
    // Easy 1-line customization for Mahmoud or contest winners:
    email: "sahwan.dev@gmail.com",
    whatsapp: "https://wa.me/201023532759",
    github: "https://github.com/MahmoudSahwan",
    facebook: "https://www.facebook.com/MahmoudSahwanDev/",
    linkedin: "https://www.linkedin.com/",
    cvUrl: "/Mahmoud_Sahwan_CV.docx"
  }
};
