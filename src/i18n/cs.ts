import type { Dictionary } from "./types";

export const cs: Dictionary = {
  meta: {
    title: "Oleksandr Holovanov — backend vývojář se zaměřením na automatizaci a systémy",
    description:
      "Portfolio Oleksandra Holovanova (c0mbit): spolehlivá API, datové pipeline, vývojářské nástroje, full-stack webové platformy a software propojený s hardwarem. Plzeň, Česká republika.",
  },
  common: {
    skipToContent: "Přeskočit na obsah",
    languageSwitcher: "Jazyk",
    scrollProgress: "Průběh posunu stránky",
    primaryNavigation: "Hlavní navigace",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
  },
  nav: {
    experience: "Praxe",
    projects: "Projekty",
    stack: "Technologie",
    education: "Vzdělání",
    contact: "Kontakt",
  },
  hero: {
    badge: "K dispozici pro backendové a automatizační projekty",
    greeting: "Oleksandr Holovanov",
    headline: "Backend vývojář · automatizace a systémy",
    summary:
      "Vytvářím spolehlivá API, datové pipeline, vývojářské nástroje, full-stack webové platformy a software, který komunikuje s hardwarem.",
    location: "Plzeň / Praha, Česká republika",
    remote: "Otevřený spolupráci na dálku i na místě",
    downloadCv: "Stáhnout CV",
    viewProjects: "Zobrazit projekty",
    metrics: [
      { label: "Zaměření", value: "Backend / ETL" },
      { label: "Hlavní jazyky", value: "Java · Python · PHP" },
      { label: "Vzdělání", value: "IT, 2023–2027" },
    ],
  },
  terminal: {
    title: "c0mbit@portfolio — zsh",
    welcome: "Zadejte help, stack, projects, contact nebo lang cs|ru|en.",
    hint: "Zkuste:",
    placeholder: "napište příkaz…",
    unknownCommand: "příkaz nenalezen. Seznam příkazů vypíše help.",
    helpHeader: "Dostupné příkazy:",
    clearedNote: "Obrazovka byla vymazána.",
    commands: {
      help: "vypíše dostupné příkazy",
      whoami: "krátké představení",
      stack: "technologie podle oblastí",
      projects: "vybrané projekty",
      contact: "kontaktní údaje",
      lang: "přepne jazyk webu (lang en | cs | ru)",
      clear: "vymaže obrazovku",
    },
    whoami: [
      "Oleksandr Holovanov (c0mbit)",
      "Backend vývojář · automatizace a systémy",
      "Plzeň / Praha, Česká republika",
      "Java, Python, PHP, SQL — API, ETL, integrace s hardwarem",
    ],
    langChanged: "Jazyk přepnut na",
    langUsage: "použití: lang en | cs | ru",
    status: {
      label: "Stav systému",
      online: "Otevřený nabídkám",
      stackLabel: "Hlavní technologie",
      locationLabel: "Lokalita",
      timeLabel: "Místní čas",
    },
  },
  experience: {
    title: "Praxe",
    eyebrow: "01 — Pracovní zkušenosti",
    items: [
      {
        role: "Backend vývojář — stáž",
        company: "AIMTEC a. s.",
        location: "Plzeň, CZ",
        period: "Květen 2026",
        bullets: [
          "Vyvíjel jsem interní automatizační nástroje v Javě a ETL pipeline pro zpracování dat.",
          "Podílel jsem se na vývoji nástroje RourCheck — CLI aplikace s lokálním webovým reportem pro kontrolu kapacity sprintů, napojené přímo na Jira Cloud REST API.",
          "Navrhl a naprogramoval jsem ExcelToDB — automatizovanou pipeline, která pomocí Apache POI načítá, validuje a čistí rozsáhlá data z Excelu a přenáší je do Microsoft SQL Serveru.",
        ],
      },
      {
        role: "IT specialista — stáž",
        company: "Klatovská nemocnice / Nemocnice Plzeňského kraje",
        location: "Klatovy, CZ",
        period: "Květen 2025",
        bullets: [
          "Spravoval jsem nemocniční databáze, interní aplikace a serverovou infrastrukturu.",
          "Hledal jsem příčiny hardwarových a softwarových problémů a řešil incidenty na pracovních stanicích klinických oddělení.",
        ],
      },
    ],
  },
  projects: {
    title: "Vybrané projekty",
    eyebrow: "02 — Případové studie",
    filterLabel: "Filtrovat projekty podle kategorie",
    filterAll: "Vše",
    categories: {
      web: "Web a full-stack",
      backend: "Backend a nástroje",
      hardware: "Hardware a IoT",
      enterprise: "Firemní systémy",
    },
    viewDetails: "Případová studie",
    hideDetails: "Skrýt studii",
    viewSource: "Zdrojový kód",
    noPublicSource: "Kód není veřejný",
    challengeLabel: "Kontext a výzva",
    solutionLabel: "Řešení a architektura",
    impactLabel: "Přínos a výsledek",
    impactBadgeLabel: "Výsledek",
    topologyLabel: "Tok systému",
    watchDemo: "Video ukázka",
    screenshotTab: "Snímek",
    videoTab: "Video ukázka",
    openYoutube: "Otevřít na YouTube",
    videoFallback: "Pokud prohlížeč blokuje vložený přehrávač:",
    highlightsLabel: "Technické body",
    architectureLabel: "Architektura systému",
    stackLabel: "Technologie",
    ctaTitle: "GitHub profil a aktivita",
    ctaLink: "github.com/c0mbit",
    items: {
      ruxelStudio: {
        category: "Rozšíření pro VS Code · vizuální návrhář UI a generátor kódu",
        summary:
          "Vizuální editor uživatelských rozhraní a Scene Builder pro deklarativní soubory .rux přímo ve VS Code — propojuje plátno na WebAssembly s obousměrnou synchronizací kódu a exportem do nativních desktopových frameworků.",
        challenge:
          "Nativním GUI frameworkům pro Rust, Go nebo Python chybí jednotný vizuální návrhář, takže vývojáři musí vnořené kontejnery, rozestupy i parametry přístupnosti ladit ručně přes pomalé kompilace.",
        solution:
          "Vytvořil jsem rozšíření pro VS Code nad deklarativním formátem .rux: plátno s pravítky a přichytáváním k mřížce, strom hierarchie widgetů, inspektor design tokenů a ARIA atributů, Native/Wasm náhled a generování kódu např. pro Iced (Rust).",
        impact:
          "Veřejně dostupný open-source nástroj s živou synchronizací mezi vizuálním návrhem a kódem, který zkracuje návrh desktopového rozhraní na okamžitou vizuální odezvu.",
        highlights: [
          "Plátno s pravítky, přichytáváním objektů k mřížce a stromem hierarchie widgetů",
          "Obousměrná synchronizace mezi režimem Scene Builder a deklarativním kódem .rux",
          "Inspektor design tokenů, rozvržení a atributů přístupnosti (ARIA / a11y)",
          "Generování kódu pro nativní desktopové GUI frameworky (včetně Rust Iced)",
        ],
        architecture: ["VS Code rozšíření", ".rux AST a sync", "Wasm plátno", "Inspektor a11y", "Export kódu"],
        imageAlt:
          "Vizuální editor Ruxel Studio ve VS Code při úpravě souboru main.rux s paletou widgetů, plátnem, inspektorem vlastností a lištou exportu pro Rust Iced",
      },
      tokenCalculate: {
        category: "Python, FastAPI, SSE · lokální FinOps proxy pro LLM",
        summary:
          "Lokální FinOps proxy a řídicí panel pro autonomní kódovací agenty — hlídá rozpočet relace, bezpečně zmenšuje JSON payload a v reálném čase odpojuje SSE streamy napříč API OpenAI, Anthropic a Gemini.",
        challenge:
          "Autonomní agenti při psaní kódu snadno vyčerpají rozpočet kvůli přebujelému kontextu, vysokému poměru reasoning tokenů nebo zacykleným voláním nástrojů, aniž by vývojář viděl spotřebu včas.",
        solution:
          "Postavil jsem lokální proxy ve FastAPI (:8787) s živou telemetrií: obsahuje simulátor spotřeby před odesláním (dry-run), režim safe-minify pro ořezání payloadu, nastavitelné SSE jističe (limity rozpočtu a smyček nástrojů) a anonymní režim ukládající pouze SHA-256 otisky.",
        impact:
          "Zastavuje nekontrolované utrácení agentů přímo během streamu a generuje přehledné JSON i Markdown (.md) vyúčtování každé relace čistě lokálně.",
        highlights: [
          "Lokální proxy (:8787) kompatibilní s API OpenAI, Anthropic a Gemini",
          "Předletový simulátor spotřeby a komprese safe-minify s měřením úspory",
          "SSE jističe (circuit breaker) pro rozpočet, poměr reasoning tokenů a smyčky nástrojů",
          "Privátní SHA-256 režim bez ukládání promptů a export vyúčtování do Markdownu",
        ],
        architecture: ["Kódovací agent", "FastAPI proxy :8787", "Odhad a safe-minify", "SSE jistič", "Telemetrie a .md účet"],
        imageAlt:
          "Řídicí panel Token Calculate s metrikami rozpočtu, simulátorem požadavků, pravidly SSE jističe a lokálními proxy endpointy",
      },
      naturioArt: {
        category: "PHP, Laravel, Tailwind CSS, MySQL · dvojjazyčný e-shop",
        summary:
          "Full-stack redesign e-shopů originalmapy.cz a naturioart.cz včetně interaktivního konfigurátoru stojanů na míru a sjednocené české a slovenské lokalizace.",
        challenge:
          "Dva produkční e-shopy potřebovaly modernizaci rozhraní, samoobslužné sestavení stojanů na míru bez ručního domlouvání parametrů a sjednocený česko-slovenský katalog i objednávkový proces.",
        solution:
          "Přepracoval jsem frontend i backend na Laravelu, Tailwind CSS a MySQL, navrhl interaktivní konfigurátor s okamžitou validací voleb a sjednotil routování i překlady pro český a slovenský trh.",
        impact:
          "Nasazeno do ostrého provozu na originalmapy.cz a naturioart.cz — zákazníci si zakázkové varianty konfigurují sami přímo při objednávce.",
        highlights: [
          "Produkční redesign pro e-shopy originalmapy.cz a naturioart.cz",
          "Interaktivní konfigurátor stojanů na míru s kontrolou parametrů",
          "Sjednocená česká a slovenská lokalizace katalogu i košíku",
        ],
        architecture: ["Rozhraní e-shopu", "Konfigurátor", "Backend v Laravelu", "MySQL katalog", "Lokalizace CS / SK"],
      },
      talk2escape: {
        category: "Unity OpenXR, C#, Arduino UNO R4 WiFi, C++ · propojení VR a IoT",
        summary:
          "Týmový maturitní projekt propojující únikovou hru ve virtuální realitě (Meta Quest 2) s fyzickými elektronickými moduly na Arduinu, které si v reálném čase vyměňují stav přes Wi-Fi.",
        challenge:
          "Asymetrická kooperace hráče ve VR brýlích a operátora u fyzického kufříku vyžaduje spolehlivou nízkolatenční synchronizaci stavu mezi herním enginem a reálnou elektronikou v lokální síti.",
        solution:
          "Spoluvytvořil jsem virtuální místnost v Unity (OpenXR / C#) napojenou přes síťový protokol na C++ firmware mikrokontrolérů Arduino UNO R4 WiFi, které obsluhují fyzické moduly ladění frekvence, Simon říká a šifrovací panel.",
        impact:
          "Funkční maturitní demonstrátor propojující digitální a fyzický svět — zásah na hardwarovém modulu okamžitě mění stav simulace ve VR a naopak.",
        highlights: [
          "VR úniková hra v Unity (OpenXR) pro headset Meta Quest 2",
          "Fyzické moduly na Arduino UNO R4 WiFi (ladění frekvence, Simon říká, šifra)",
          "Obousměrná synchronizace událostí mezi VR scénou a hardwarem v reálném čase",
        ],
        architecture: ["Meta Quest 2 (OpenXR)", "Unity C# stav", "Wi-Fi IoT protokol", "Arduino UNO R4 (C++)", "Fyzické moduly"],
        imageAlt:
          "Ilustrace projektu Talk2Escape znázorňující kooperaci hráče ve VR headsetu a operátora u fyzického elektronického kufříku s mikrokontroléry",
      },
      excelToDbRourCheck: {
        category: "Java, Spring Boot, Apache POI, Jira REST API, SQL Server",
        summary:
          "Interní ETL pipeline pro import dat a analyzátor kapacity sprintů vytvořené během backendové stáže v AIMTEC a. s. jako náhrada ruční kontroly tabulek.",
        challenge:
          "Týmy musely ručně čistit složité excelové exporty a porovnávat vytížení sprintů s úkoly v Jiře, což vedlo k opakovaným chybám ve formátech a zdlouhavé přípravě reportů.",
        solution:
          "Navrhl jsem nástroj ExcelToDB nad Apache POI pro čtení, validaci, čištění a dávkový přenos sešitů do Microsoft SQL Serveru a spoluvyvíjel RourCheck (CLI a lokální webový report) napojený na Jira Cloud REST API.",
        impact:
          "Odstranilo se ruční přepisování a párování tabulek při opakovaných importech a kontrola kapacity sprintů probíhá automatizovaně z živých dat Jiry.",
        highlights: [
          "ExcelToDB: validovaný import dat přes Apache POI do Microsoft SQL Serveru",
          "RourCheck: CLI a lokální webový analyzátor napojený na Jira Cloud REST API",
          "Automatické reporty chyb a kapacity místo ručního porovnávání tabulek",
        ],
        architecture: ["Excel / Jira Cloud API", "Apache POI a validace", "Čištění a transformace", "MS SQL Server / report"],
      },
      phrazleRu: {
        category: "Node.js, Express, PostgreSQL, PWA · slovní hra o ruské frazeologii",
        summary:
          "Ruská slovní hra v duchu Wordle a Phrazle, ve které hráči hádají přísloví a ustálená rčení; běží na Node.js/Express a PostgreSQL a nabízí profily, série výher, úspěchy a žebříček.",
        challenge:
          "Při hádání celé fráze je nutné ověřit každé zadané slovo podle spolehlivého ruského slovníku, jenže přímé volání externích pravopisných služeb z prohlížeče často selhává, protože tyto požadavky blokují reklamní filtry a rozšíření na ochranu soukromí.",
        solution:
          "Vytvořil jsem instalovatelnou PWA aplikaci s denní hrou (Daily Phrase) a tréninkovým režimem (Practice), barevnou zpětnou vazbou písmen po jednotlivých slovech i napříč slovy, nápovědami a sdílením výsledku v emoji. Na serveru běží Node.js/Express s PostgreSQL pro profily, série, úspěchy a žebříček a proxy /api/spellcheck, která kombinuje ruský Wikislovník a Yandex Speller, takže prohlížeč komunikuje jen s vlastní doménou hry.",
        impact:
          "Ověřování slov funguje stejně bez ohledu na rozšíření v prohlížeči hráče a série, úspěchy i pořadí se ukládají k uživatelskému profilu.",
        highlights: [
          "Režimy Daily Phrase a Practice s nápovědami a sdílením výsledku v emoji",
          "Barevná zpětná vazba písmen po jednotlivých slovech i napříč celou frází",
          "Proxy /api/spellcheck kombinující ruský Wikislovník a Yandex Speller",
          "Uživatelské profily, série, úspěchy a žebříček v PostgreSQL",
        ],
        architecture: ["PWA klient", "Express API", "Proxy /api/spellcheck", "Wikislovník + Yandex Speller", "PostgreSQL"],
      },
      voidEcho: {
        category: "Java 17+, Spigot / Paper / Purpur 1.19+ · minihra s arénou nad voidem",
        summary:
          "Plugin pro Minecraft s minihrou „přežije poslední“, postavený na sedmisekundovém cyklu Echo Pulse, který střídá pevnou podlahu arény s voidem; hlavními nástroji jsou sněhové koule vytvářející platformy a udice s Odhozením II.",
        challenge:
          "Aréna nad voidem potřebuje pravidla, která udržují hráče v pohybu: předvídatelný rytmus, kterému se dá přizpůsobit, způsob, jak si vytvořit dočasnou oporu, a jednoznačná pravidla vyřazení, to vše hlídané serverem.",
        solution:
          "Napsal jsem plugin v Javě pro Spigot, Paper a Purpur 1.19+ (Java 17+), který řídí sedmisekundový cyklus Echo Pulse: 5 sekund pevné podlahy z bílého betonu se zvukovým signálem sonic boom a poté 2 sekundy voidu. Hozené sněhové koule vytvoří na 10 sekund dočasné betonové platformy kolem výšky Y=100, souboje rozhodují udice s Odhozením II, hráči padající pod Y=85 jsou vyřazeni a hru lze řídit příkazy /ve (/voidecho).",
        impact:
          "Hotová hratelná aréna nad voidem v jediném pluginu: přesné časování pulzů, platformy stavěné samotnými hráči a jasná pravidla vyřazení, veřejně dostupná na GitHubu.",
        highlights: [
          "Sedmisekundový cyklus Echo Pulse: 5 s bílá betonová podlaha, 2 s void",
          "Sněhové koule vytvářejí na 10 s dočasné betonové platformy kolem Y=100",
          "Udice s Odhozením II pro shazování soupeřů do voidu",
          "Vyřazení pod Y=85 a ovládání hry příkazy /ve (/voidecho)",
        ],
        architecture: ["API Spigot / Paper / Purpur", "Cyklus Echo Pulse (7 s)", "Podlaha beton ↔ void", "Sněhové platformy (10 s)", "Vyřazení pod Y=85"],
      },
    },
  },
  stack: {
    title: "Technologie",
    eyebrow: "03 — S čím pracuji",
    groups: {
      languages: "Jazyky",
      backend: "Backend a API",
      databases: "Databáze a infrastruktura",
      hardware: "Hardware a embedded",
    },
  },
  education: {
    title: "Vzdělání a jazyky",
    eyebrow: "04 — Studium",
    school: "VOŠ a SPŠE Plzeň",
    field: "Informační technologie",
    period: "2023 – 2027",
    status: "4. ročník · maturitní ročník",
    languagesTitle: "Jazykové znalosti",
    languages: [
      { name: "Ukrajinština", level: "Rodný jazyk" },
      { name: "Ruština", level: "Rodný jazyk" },
      { name: "Čeština", level: "C1 — pokročilá" },
      { name: "Angličtina", level: "B2 — vyšší středně pokročilá" },
      { name: "Němčina", level: "A1 — začátečník" },
    ],
  },
  contact: {
    title: "Pojďme vytvořit něco spolehlivého",
    eyebrow: "05 — Kontakt",
    lead: "Rád se zapojím do backendových, automatizačních a systémových projektů — na dálku i osobně v České republice.",
    emailLabel: "E-mail",
    copyEmail: "Zkopírovat e-mail",
    copied: "E-mail byl zkopírován do schránky",
    copyFailed: "Kopírování se nezdařilo — zkopírujte adresu ručně",
    sendEmail: "Napsat e-mail",
    phoneLabel: "Telefon",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    downloadCv: "Stáhnout CV",
    footerNote: "Návrh a vývoj: Oleksandr Holovanov",
  },
};
