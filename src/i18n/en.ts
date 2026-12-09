import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Oleksandr Holovanov — Backend, Automation & Systems Developer",
    description:
      "Portfolio of Oleksandr Holovanov (c0mbit): reliable APIs, data pipelines, developer tooling, full-stack web platforms and hardware-integrated software. Based in Plzeň, Czech Republic.",
  },
  common: {
    skipToContent: "Skip to content",
    languageSwitcher: "Language",
    scrollProgress: "Page scroll progress",
    primaryNavigation: "Primary navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  nav: {
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    badge: "Available for Backend & Automation Projects",
    greeting: "Oleksandr Holovanov",
    headline: "Backend, Automation & Systems Developer",
    summary:
      "I build reliable APIs, data pipelines, developer tooling, full-stack web platforms and hardware-integrated software.",
    location: "Plzeň / Prague, Czech Republic",
    remote: "Open to remote & local opportunities",
    downloadCv: "Download CV",
    viewProjects: "View projects",
    metrics: [
      { label: "Focus", value: "Backend / ETL" },
      { label: "Core", value: "Java · Python · PHP" },
      { label: "Education", value: "IT, 2023–2027" },
    ],
  },
  terminal: {
    title: "c0mbit@portfolio — zsh",
    welcome: "Type help, stack, projects, contact, or lang cs|ru|en.",
    hint: "Try:",
    placeholder: "type a command…",
    unknownCommand: "command not found. Type help to list commands.",
    helpHeader: "Available commands:",
    clearedNote: "Screen cleared.",
    commands: {
      help: "list available commands",
      whoami: "short introduction",
      stack: "technical stack by group",
      projects: "featured engineering projects",
      contact: "ways to reach me",
      lang: "switch interface language (lang en | cs | ru)",
      clear: "clear the screen",
    },
    whoami: [
      "Oleksandr Holovanov (c0mbit)",
      "Backend, Automation & Systems Developer",
      "Plzeň / Prague, Czech Republic",
      "Java, Python, PHP, SQL — APIs, ETL, hardware integrations",
    ],
    langChanged: "Language switched to",
    langUsage: "usage: lang en | cs | ru",
    status: {
      label: "System status",
      online: "Open to work",
      stackLabel: "Primary stack",
      locationLabel: "Location",
      timeLabel: "Local time",
    },
  },
  experience: {
    title: "Experience",
    eyebrow: "01 — Track record",
    items: [
      {
        role: "Backend Development Intern",
        company: "AIMTEC a. s.",
        location: "Plzeň, CZ",
        period: "May 2026",
        bullets: [
          "Engineered internal Java automation tools and ETL data pipelines.",
          "Co-developed RourCheck, a CLI and local web reporting analyzer for sprint capacity validation, integrated directly with the Jira Cloud REST API.",
          "Designed and implemented ExcelToDB, an automated pipeline using Apache POI to parse, validate, clean and migrate complex Excel datasets into Microsoft SQL Server.",
        ],
      },
      {
        role: "IT Specialist (Intern)",
        company: "Klatovy Hospital / Nemocnice Plzeňského kraje",
        location: "Klatovy, CZ",
        period: "May 2025",
        bullets: [
          "Administered hospital databases, internal applications and server infrastructure.",
          "Diagnosed hardware and software bottlenecks and resolved workstation incidents across clinical departments.",
        ],
      },
    ],
  },
  projects: {
    title: "Featured projects",
    eyebrow: "02 — Case studies",
    filterLabel: "Filter projects by category",
    filterAll: "All",
    categories: {
      web: "Web & Full-Stack",
      backend: "Backend & Tools",
      hardware: "Hardware & IoT",
      enterprise: "Enterprise",
    },
    viewDetails: "Open case study",
    hideDetails: "Hide case study",
    viewSource: "View source",
    noPublicSource: "Source not public",
    challengeLabel: "Context & Challenge",
    solutionLabel: "Solution & Architecture",
    impactLabel: "Outcome & Impact",
    impactBadgeLabel: "Outcome",
    topologyLabel: "System flow",
    watchDemo: "Watch demo",
    screenshotTab: "Screenshot",
    videoTab: "Video demo",
    openYoutube: "Open on YouTube",
    videoFallback: "If the embedded player is blocked in your browser:",
    highlightsLabel: "Engineering highlights",
    architectureLabel: "System pipeline",
    stackLabel: "Stack",
    ctaTitle: "GitHub profile & activity",
    ctaLink: "github.com/c0mbit",
    items: {
      ruxelStudio: {
        category: "VS Code Extension · Visual UI Builder & Multi-Target Codegen",
        summary:
          "Visual UI editor and declarative .rux scene builder inside VS Code for native desktop ecosystems, pairing a Wasm-backed drag-and-drop canvas with bidirectional code sync and multi-framework export.",
        challenge:
          "Native GUI frameworks in Rust, Go, and Python lack a unified visual layout tool, forcing developers to hand-tune nested containers, spacing tokens, and accessibility attributes through slow compile cycles.",
        solution:
          "Built a VS Code extension around declarative .rux layout files featuring a snapping canvas with rulers, widget hierarchy tree, design-token and ARIA/a11y property inspector, Native/Wasm preview, and code generators targeting frameworks such as Iced (Rust).",
        impact:
          "Published open-source visual toolchain with live Scene Builder and code synchronization, turning slow desktop GUI layout tweaks into immediate visual feedback.",
        highlights: [
          "Drag-and-drop canvas with grid/object snapping, rulers, and live widget hierarchy",
          "Bidirectional Scene Builder and declarative .rux code synchronization",
          "Inspector for design tokens, layout constraints, and ARIA accessibility attributes",
          "Multi-target native GUI code generation (including Rust Iced)",
        ],
        architecture: ["VS Code Extension", ".rux AST & Sync", "Wasm Canvas", "Token & a11y Inspector", "Target Codegen"],
        imageAlt:
          "Ruxel Studio visual editor inside VS Code editing main.rux with widget palette, snapping canvas, ARIA accessibility inspector, and Rust Iced export bar",
      },
      tokenCalculate: {
        category: "Python, FastAPI, SSE · Local LLM FinOps Proxy",
        summary:
          "Local FinOps proxy and flight-control dashboard for autonomous coding agents, enforcing session budgets, safe payload compression, and real-time SSE circuit breakers across OpenAI, Anthropic, and Gemini endpoints.",
        challenge:
          "Autonomous coding agents frequently burn through token budgets via bloated JSON context windows, runaway reasoning-to-output ratios, and repetitive identical tool-call loops with zero visibility until billing arrives.",
        solution:
          "Built a localhost FastAPI proxy (:8787) and live telemetry console featuring a pre-flight dry-run simulator, safe JSON payload minifier, configurable SSE stream circuit breakers (tool-loop and reasoning-ratio limits), and a zero-text SHA-256 privacy mode.",
        impact:
          "Halts runaway agent spend mid-stream while producing auditable JSON and Markdown (.md) cost receipts per coding session without exposing prompt data externally.",
        highlights: [
          "Multi-provider localhost proxy (:8787) for OpenAI, Anthropic, and Gemini APIs",
          "Pre-flight simulator and safe-minify compressor tracking saved tokens and cost",
          "Real-time SSE circuit breakers for budget caps, reasoning ratios, and tool loops",
          "SHA-256 privacy mode and one-click Markdown (.md) session cost receipts",
        ],
        architecture: ["Coding Agent", "FastAPI Proxy :8787", "Dry-Run & Safe-Minify", "SSE Circuit Breaker", "Telemetry & .md Receipt"],
        imageAlt:
          "Token Calculate FinOps control dashboard showing budget metrics, dry-run pre-flight simulator, SSE circuit breaker policies, and localhost proxy endpoints",
      },
      naturioArt: {
        category: "PHP, Laravel, Tailwind CSS, MySQL · Bilingual E-Commerce",
        summary:
          "Full-stack e-commerce redesign and interactive custom stand configurator engineered for originalmapy.cz and naturioart.cz with unified Czech and Slovak localization.",
        challenge:
          "Two related production storefronts needed a cohesive visual overhaul, self-service customization for bespoke wooden stands, and synchronized Czech/Slovak catalog and checkout flows.",
        solution:
          "Rebuilt storefront UI and backend workflows on Laravel, Tailwind CSS, and MySQL, introducing an interactive parameter-validated stand configurator and shared CS/SK localization routing.",
        impact:
          "Deployed across originalmapy.cz and naturioart.cz, turning manual custom-order inquiries into structured self-service orders across both markets.",
        highlights: [
          "Production redesign serving both originalmapy.cz and naturioart.cz",
          "Interactive custom stand configurator with live option validation",
          "Unified Czech and Slovak localization across catalog and checkout",
        ],
        architecture: ["Storefront UI", "Stand Configurator", "Laravel Controllers", "MySQL Catalog", "CS / SK i18n"],
      },
      talk2escape: {
        category: "Unity OpenXR, C#, Arduino UNO R4 WiFi, C++ · VR + IoT System",
        summary:
          "Collaborative Maturita capstone project pairing a Meta Quest 2 VR escape room with physical Arduino puzzle modules that synchronize state in real time over Wi-Fi.",
        challenge:
          "Asymmetrical co-op gameplay between a VR headset player and a physical hardware operator requires deterministic, low-latency state synchronization across local wireless links and tactile electronics.",
        solution:
          "Co-engineered a Unity (OpenXR / C#) virtual room connected over a local network protocol to C++ firmware on Arduino UNO R4 WiFi microcontrollers driving physical frequency-tuner, Simon Says, and cipher modules.",
        impact:
          "Delivered a playable physical-digital capstone system where inputs on real electronics immediately trigger state transitions inside the VR simulation and vice versa.",
        highlights: [
          "Immersive VR escape room built with Unity and OpenXR for Meta Quest 2",
          "Custom Arduino UNO R4 WiFi modules (frequency tuner, Simon Says, cipher console)",
          "Bidirectional real-time event synchronization between VR scenes and physical I/O",
        ],
        architecture: ["Meta Quest 2 (OpenXR)", "Unity C# State Sync", "Wi-Fi IoT Protocol", "Arduino UNO R4 (C++)", "Physical Puzzle Modules"],
        imageAlt:
          "Talk2Escape project artwork depicting asymmetrical co-op between a VR headset player and an operator solving a physical microcontroller puzzle briefcase",
      },
      excelToDbRourCheck: {
        category: "Java, Spring Boot, Apache POI, Jira REST API, SQL Server",
        summary:
          "Internal data-ingestion pipeline and sprint capacity analyzer engineered during the backend internship at AIMTEC a. s. to replace manual spreadsheet reconciliation.",
        challenge:
          "Engineering and project teams relied on complex multi-sheet Excel exports and manual Jira capacity checks, leading to repetitive data cleanup, schema mismatches, and slow sprint reporting.",
        solution:
          "Designed ExcelToDB using Apache POI to parse, validate, normalize, and migrate workbooks into Microsoft SQL Server, and co-developed RourCheck (CLI + local web report) integrated with the Jira Cloud REST API.",
        impact:
          "Eliminated manual spreadsheet cross-checking for recurring imports at AIMTEC and gave sprint leads reproducible, automated capacity validation reports.",
        highlights: [
          "ExcelToDB: schema-validated Apache POI ingestion into Microsoft SQL Server",
          "RourCheck: CLI and local web analyzer querying Jira Cloud REST API",
          "Automated validation reports replacing manual spreadsheet reconciliation",
        ],
        architecture: ["Excel / Jira Cloud API", "Apache POI & Validator", "Normalization Pipeline", "MS SQL Server / Report"],
      },
      phrazleRu: {
        category: "Node.js, Express, PostgreSQL, PWA · Russian phraseology word game",
        summary:
          "Russian-language word game in the spirit of Wordle and Phrazle where players guess proverbs and set phrases, backed by a Node.js/Express and PostgreSQL service with profiles, streaks, achievements, and a leaderboard.",
        challenge:
          "Guessing a whole phrase means every typed word must be checked against a trustworthy Russian dictionary, yet calling third-party spellcheck services straight from the browser is unreliable because ad blockers and privacy extensions often block those requests.",
        solution:
          "Built an installable PWA frontend with Daily Phrase and Practice modes, per-word and cross-word letter color feedback, hints, and emoji sharing, plus a Node.js/Express and PostgreSQL backend for profiles, streaks, achievements, and the leaderboard. A server-side /api/spellcheck proxy combines Russian Wiktionary and Yandex Speller, so the browser only talks to the game's own origin.",
        impact:
          "Word validation behaves the same regardless of the player's browser extensions, while streaks, achievements, and rankings are stored per user profile.",
        highlights: [
          "Daily Phrase and Practice modes with hints and emoji result sharing",
          "Per-word and cross-word letter color feedback for multi-word phrases",
          "/api/spellcheck proxy combining Russian Wiktionary and Yandex Speller",
          "User profiles, streaks, achievements, and leaderboard on PostgreSQL",
        ],
        architecture: ["PWA Client", "Express API", "/api/spellcheck Proxy", "Wiktionary + Yandex Speller", "PostgreSQL"],
      },
      voidEcho: {
        category: "Java 17+, Spigot / Paper / Purpur 1.19+ · Minecraft void-arena mini-game",
        summary:
          "Last-player-standing Minecraft mini-game plugin built around a 7-second Echo Pulse cycle that alternates a solid arena floor with a deadly void, with snowball-built platforms and knockback fishing rods as the core tools.",
        challenge:
          "A void arena needs a rule set that keeps players moving: a predictable rhythm to plan around, a way to create temporary footing, and unambiguous elimination rules, all enforced by the server.",
        solution:
          "Wrote a Java plugin for Spigot, Paper, and Purpur 1.19+ (Java 17+) that runs the 7-second Echo Pulse: 5 seconds of solid white concrete floor cued by a sonic boom sound, then 2 seconds of void. Thrown snowballs form temporary concrete platforms around Y=100 for 10 seconds, Knockback II fishing rods drive the fights, players who fall below Y=85 are eliminated, and matches are controlled through /ve (/voidecho) commands.",
        impact:
          "A complete, playable void-arena mode in a single plugin: deterministic pulse timing, player-built platforms, and clear elimination rules, published on GitHub.",
        highlights: [
          "7-second Echo Pulse cycle: 5 s white concrete floor, 2 s void",
          "Snowballs create temporary concrete platforms around Y=100 for 10 s",
          "Knockback II fishing rods for knocking opponents into the void",
          "Elimination below Y=85 and match control via /ve (/voidecho)",
        ],
        architecture: ["Spigot / Paper / Purpur API", "Echo Pulse Cycle (7 s)", "Concrete ↔ Void Floor", "Snowball Platforms (10 s)", "Elimination below Y=85"],
      },
    },
  },
  stack: {
    title: "Technical stack",
    eyebrow: "03 — Tools of the trade",
    groups: {
      languages: "Languages",
      backend: "Backend & APIs",
      databases: "Databases & Infra",
      hardware: "Hardware & Embedded",
    },
  },
  education: {
    title: "Education & languages",
    eyebrow: "04 — Background",
    school: "VOŠ a SPŠE Plzeň",
    field: "Information Technology",
    period: "2023 – 2027",
    status: "4th year · Maturita candidate",
    languagesTitle: "Spoken languages",
    languages: [
      { name: "Ukrainian", level: "Native" },
      { name: "Russian", level: "Native" },
      { name: "Czech", level: "C1 — Advanced" },
      { name: "English", level: "B2 — Upper-Intermediate" },
      { name: "German", level: "A1 — Beginner" },
    ],
  },
  contact: {
    title: "Let's build something reliable",
    eyebrow: "05 — Contact",
    lead: "Open to backend, automation and systems work — remote or local in the Czech Republic.",
    emailLabel: "Email",
    copyEmail: "Copy email",
    copied: "Email copied to clipboard",
    copyFailed: "Could not copy — please copy it manually",
    sendEmail: "Send email",
    phoneLabel: "Phone",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    downloadCv: "Download CV",
    footerNote: "Designed and built by Oleksandr Holovanov",
  },
};
