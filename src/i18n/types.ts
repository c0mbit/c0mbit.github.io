export type Language = "en" | "cs" | "ru";

export type ProjectId =
  | "ruxelStudio"
  | "tokenCalculate"
  | "naturioArt"
  | "talk2escape"
  | "excelToDbRourCheck"
  | "phrazleRu"
  | "voidEcho";

export type ProjectCategoryId = "web" | "backend" | "hardware" | "enterprise";

export type StackGroupId = "languages" | "backend" | "databases" | "hardware";

export interface ProjectCopy {
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  highlights: readonly string[];
  architecture: readonly string[];
  imageAlt?: string;
}

export interface ExperienceCopy {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: readonly string[];
}

export interface SpokenLanguageCopy {
  name: string;
  level: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  common: {
    skipToContent: string;
    languageSwitcher: string;
    scrollProgress: string;
    primaryNavigation: string;
    openMenu: string;
    closeMenu: string;
  };
  nav: {
    experience: string;
    projects: string;
    stack: string;
    education: string;
    contact: string;
  };
  hero: {
    badge: string;
    greeting: string;
    headline: string;
    summary: string;
    location: string;
    remote: string;
    downloadCv: string;
    viewProjects: string;
    metrics: { label: string; value: string }[];
  };
  terminal: {
    title: string;
    welcome: string;
    hint: string;
    placeholder: string;
    unknownCommand: string;
    helpHeader: string;
    clearedNote: string;
    commands: Record<"help" | "whoami" | "stack" | "projects" | "contact" | "lang" | "clear", string>;
    whoami: readonly string[];
    langChanged: string;
    langUsage: string;
    status: { label: string; online: string; stackLabel: string; locationLabel: string; timeLabel: string };
  };
  experience: {
    title: string;
    eyebrow: string;
    items: readonly ExperienceCopy[];
  };
  projects: {
    title: string;
    eyebrow: string;
    filterLabel: string;
    filterAll: string;
    categories: Record<ProjectCategoryId, string>;
    viewDetails: string;
    hideDetails: string;
    viewSource: string;
    noPublicSource: string;
    challengeLabel: string;
    solutionLabel: string;
    impactLabel: string;
    impactBadgeLabel: string;
    topologyLabel: string;
    watchDemo: string;
    screenshotTab: string;
    videoTab: string;
    openYoutube: string;
    videoFallback: string;
    highlightsLabel: string;
    architectureLabel: string;
    stackLabel: string;
    ctaTitle: string;
    ctaLink: string;
    items: Record<ProjectId, ProjectCopy>;
  };
  stack: {
    title: string;
    eyebrow: string;
    groups: Record<StackGroupId, string>;
  };
  education: {
    title: string;
    eyebrow: string;
    school: string;
    field: string;
    period: string;
    status: string;
    languagesTitle: string;
    languages: readonly SpokenLanguageCopy[];
  };
  contact: {
    title: string;
    eyebrow: string;
    lead: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    sendEmail: string;
    phoneLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    downloadCv: string;
    footerNote: string;
  };
}
