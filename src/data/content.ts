import type { ProjectCategoryId, ProjectId, StackGroupId } from "../i18n/types";

export const profile = {
  name: "Oleksandr Holovanov",
  handle: "c0mbit",
  email: "alexgolovanov07@gmail.com",
  phone: "+420 607 714 499",
  phoneHref: "tel:+420607714499",
  github: "https://github.com/c0mbit",
  linkedin: "https://www.linkedin.com/in/oleksandr-holovanov-8978863a5/",
  resumePath: "/Oleksandr_Holovanov_Resume.pdf",
  resumeFileName: "Oleksandr_Holovanov_Resume.pdf",
} as const;

export interface ProjectMedia {
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  captionCode: string;
  videoUrl?: string;
  videoEmbedUrl?: string;
}

export interface ProjectRecord {
  id: ProjectId;
  name: string;
  category: ProjectCategoryId;
  stack: readonly string[];
  sourceUrl: string | null;
  media: ProjectMedia | null;
}

export const projects: readonly ProjectRecord[] = [
  {
    id: "ruxelStudio",
    name: "Ruxel Studio",
    category: "backend",
    stack: ["TypeScript", "VS Code API", "WebAssembly", ".rux DSL", "Rust / Go / Python Codegen"],
    sourceUrl: "https://github.com/c0mbit/ruxel-studio",
    media: {
      imageSrc: "/media/ruxel-studio.png",
      imageWidth: 1843,
      imageHeight: 966,
      captionCode: "main.rux · Ruxel Visual Editor",
      videoUrl: "https://youtu.be/mgd78dEjhTI?si=SGDCVUB86LY9ROTo",
      videoEmbedUrl: "https://www.youtube-nocookie.com/embed/mgd78dEjhTI?rel=0",
    },
  },
  {
    id: "tokenCalculate",
    name: "Token Calculate",
    category: "backend",
    stack: ["Python", "FastAPI", "SSE", "FinOps", "SHA-256 Privacy"],
    sourceUrl: "https://github.com/c0mbit/token_calculate",
    media: {
      imageSrc: "/media/token-calculate.png",
      imageWidth: 1312,
      imageHeight: 868,
      captionCode: "127.0.0.1:8787 · FinOps Control",
    },
  },
  {
    id: "phrazleRu",
    name: "Phrazle RU",
    category: "web",
    stack: ["Node.js", "Express", "PostgreSQL", "PWA", "Yandex Speller"],
    sourceUrl: "https://github.com/c0mbit/phrazle-ru",
    media: null,
  },
  {
    id: "naturioArt",
    name: "NaturioArt / OriginalMapy",
    category: "web",
    stack: ["PHP", "Laravel", "Tailwind CSS", "MySQL", "i18n (CS/SK)"],
    sourceUrl: null,
    media: null,
  },
  {
    id: "talk2escape",
    name: "Talk2Escape",
    category: "hardware",
    stack: ["Unity", "OpenXR", "Meta Quest 2", "C#", "Arduino UNO R4 WiFi", "C++"],
    sourceUrl: null,
    media: {
      imageSrc: "/media/talk2escape.jpeg",
      imageWidth: 1379,
      imageHeight: 752,
      captionCode: "OpenXR + UNO R4 WiFi · Co-op",
    },
  },
  {
    id: "voidEcho",
    name: "VoidEcho",
    category: "backend",
    stack: ["Java 17+", "Spigot / Paper / Purpur 1.19+", "Minecraft Server API"],
    sourceUrl: "https://github.com/c0mbit/VoidEcho",
    media: null,
  },
  {
    id: "excelToDbRourCheck",
    name: "ExcelToDB & RourCheck",
    category: "enterprise",
    stack: ["Java", "Spring Boot", "Apache POI", "Jira Cloud REST API", "MS SQL Server"],
    sourceUrl: null,
    media: null,
  },
];

export const projectCategoryOrder: readonly ProjectCategoryId[] = ["web", "backend", "hardware", "enterprise"];

export const stackGroups: Record<StackGroupId, readonly string[]> = {
  languages: ["Java", "Python", "PHP", "SQL", "JavaScript/TypeScript", "C#", "C++", "Rust"],
  backend: ["FastAPI", "Spring Boot", "Laravel", "REST APIs", "SSE", "Apache POI", "Node-RED"],
  databases: ["PostgreSQL", "MS SQL Server", "MySQL", "MongoDB", "SQLite", "Docker", "Git", "Linux"],
  hardware: ["Arduino (UNO R4 WiFi)", "Raspberry Pi", "IoT Sensors", "Unity / OpenXR"],
};

export const stackGroupOrder: readonly StackGroupId[] = ["languages", "backend", "databases", "hardware"];
