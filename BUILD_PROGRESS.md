# BUILD_PROGRESS

Project: portfolio of Oleksandr Holovanov (c0mbit)
Stack: Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion, self-hosted @fontsource fonts
Palette: obsidian #09090B, carbon #111113, line #27272A, paper #FAFAFA, muted #A1A1AA, accent emerald #10B981
Rules: no comments in any file; approved dependencies only (react, react-dom, framer-motion, tailwindcss, @tailwindcss/vite, @fontsource-variable/plus-jakarta-sans, @fontsource-variable/jetbrains-mono, vite, @vitejs/plugin-react, typescript, @types/react, @types/react-dom)
Resume rule: on "continue" or "продолжай", read this file, inspect code, resume at the first unchecked item.

## Architectural decisions
- i18n: typed `Dictionary` interface in `src/i18n/types.ts`; `en`, `cs`, `ru` all typed as `Dictionary`, so missing keys fail compilation.
- Language state: `LanguageProvider` reads/validates `localStorage` key `portfolio.language`, default `en`, updates `<html lang>`, title, description and og meta.
- Non-translatable data (links, stack tags, project ids/names, categories) lives in `src/data/content.ts`; translated copy is keyed by `ProjectId` in the dictionaries.
- Projects: only Ruxel Studio has a source link; the others show "Source not public". Global CTA points to the GitHub profile.
- Terminal: scripted, no network calls (help, whoami, stack, projects, contact, lang, clear).
- Tailwind theme tokens defined in `src/index.css` (`bg-obsidian`, `bg-carbon`, `border-line`, `text-paper`, `text-muted`, `text-accent`, `font-sans`, `font-mono`).

## File tree (target)
```
index.html
vite.config.ts
tsconfig.json
package.json
public/
  Oleksandr_Holovanov_Resume.pdf
  favicon.svg
  media/
    ruxel-studio.png
    talk2escape.jpeg
    token-calculate.png
src/
  main.tsx
  App.tsx
  index.css
  data/content.ts
  i18n/{types,en,cs,ru,languages}.ts, LanguageProvider.tsx
  components/layout/   (Navbar, LanguageSwitcher, ScrollProgress, Footer, Section)
  components/ui/       (MagneticButton, Toast, Badge, Reveal)
  components/hero/     (Hero, Terminal, StatusWidget)
  components/experience/
  components/projects/ (Projects, ProjectCard, ProjectMediaStage, ProjectFilters, ArchitectureFlow)
  components/stack/    (Stack)
  components/education/(Education)
  components/contact/  (Contact, CopyEmailButton)
  hooks/               (useMagnetic, useCopyToClipboard, useScrollSpy)
```

## Phase 1 — Project setup, assets, i18n
- [x] Move résumé to `public/Oleksandr_Holovanov_Resume.pdf`
- [x] `package.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, dependencies installed
- [x] `index.html` (meta, og tags), `public/favicon.svg`
- [x] `src/main.tsx`, `src/index.css` (theme tokens), temporary `src/App.tsx` (language switch smoke test)
- [x] `src/i18n/types.ts`, `en.ts`, `cs.ts`, `ru.ts`, `languages.ts`, `LanguageProvider.tsx`
- [x] `src/data/content.ts`
- [x] Build verification (`npm run build` passes, tsc strict clean)

## Phase 2 — Design system and layout shell
- [x] Global styles, grid utilities, focus styles, reduced-motion base (src/index.css: utilities grid-surface, container-grid, eyebrow)
- [x] Section wrapper, Navbar with scroll-spy and `EN / CS / RU` switcher, ScrollProgress, Footer (src/components/layout/{Section,Navbar,LanguageSwitcher,ScrollProgress,Footer}.tsx, src/hooks/useScrollSpy.ts)
- [x] MagneticButton (src/components/ui/MagneticButton.tsx, src/hooks/useMagnetic.ts; variants primary/secondary/ghost; anchor or action; disabled under reduced motion and for touch)
- [x] src/App.tsx shell: skip link, Navbar, placeholder hero, empty Sections for all five ids, Footer; build passes

## Phase 3 — Hero and terminal
- [x] Hero with availability badge, Download CV (`download` attribute), metrics, staggered reveal (`src/components/hero/Hero.tsx`, `src/components/ui/Reveal.tsx` with `RevealGroup`/`RevealItem`, trigger `mount` or `view`)
- [x] Scripted interactive Terminal and status widget (`src/components/hero/{Terminal,StatusWidget,terminalCommands}.tsx|ts`). Terminal history stores only inputs; outputs are recomputed from the current dictionary, so language switches never leave mixed-language output. Supports arrow-key recall, suggestion chips, `lang` switching the site language. Added `terminal.status.timeLabel` to all dictionaries.

## Phase 4 — Experience and projects
- [x] Experience timeline (`src/components/experience/Experience.tsx`)
- [x] Projects grid, category filters, architecture detail view, GitHub CTA card (`src/components/projects/{Projects,ProjectCard,ProjectFilters,ArchitectureFlow}.tsx`). Expanded card spans two columns and shows highlights plus a staged architecture flow; filters use `aria-pressed` and animated layout; Ruxel Studio is the only card with a source link.

## Phase 5 — Stack, education, contact
- [x] Stack groups (no percentage bars) (`src/components/stack/Stack.tsx`, 2x2 bordered Swiss grid)
- [x] Education and spoken languages (`src/components/education/Education.tsx`)
- [x] Contact: copy email with toast, `mailto:`, phone, LinkedIn, GitHub, Download CV (`src/components/contact/{Contact,CopyEmailButton}.tsx`, `src/components/ui/Toast.tsx`, `src/hooks/useCopyToClipboard.ts`; failure path shows a localized error toast instead of silently failing)

## Phase 6 — Animation, polish, audit
- [x] Staggered reveals, scroll-linked progress, 60fps check (`RevealGroup`/`RevealItem` on Hero, Experience, Stack, Education, Contact; `forwardRef` wired on `ProjectCard` for smooth `AnimatePresence mode="popLayout"` category transitions; spring `ScrollProgress` bar)
- [x] `prefers-reduced-motion` full support (verified under browser media emulation: zero stuck `opacity: 0` elements, instant `scroll-behavior: auto`, magnetic pull & pulse animations disabled)
- [x] Idiomatic proofreading of `src/i18n/cs.ts` and `src/i18n/ru.ts` (natural Czech and Russian engineering terminology, clean case inflections, zero English calques)
- [x] Responsive audit, accessibility audit, comment-free scan, production build (verified in headless Chrome across 1440px, 768px, and 375px in `en`/`cs`/`ru` with zero horizontal overflow, clean `lg:` navbar drawer breakpoint for tablet/mobile, emerald `:focus-visible` outline & skip-link, working terminal/filters/detail expansion/PDF download/copy-email toast, 0 console errors, 0 comments across all 39 project files, and clean `npm run build`)

## Post-Release Polish Pass
- [x] GitHub CTA card copy updated across all three dictionaries (`src/i18n/{en,cs,ru}.ts`): `"GitHub profile & activity"`, `"GitHub profil a aktivita"`, `"Профиль и активность на GitHub"` pointing to `https://github.com/c0mbit` (`github.com/c0mbit`)
- [x] Terminal initial state pre-populated (`src/components/hero/Terminal.tsx`, `src/i18n/{en,cs,ru}.ts`): starts with `$ whoami` output plus a concise command hint (`help`, `stack`, `projects`, `contact`, `lang cs|ru|en`), dynamically re-translates on language switch without mixed-language output, skips initial scroll jump on mount, and clears cleanly via `clear`
- [x] Russian `Token Calculate` copy refined (`src/i18n/ru.ts`): natural Russian engineering phrasing replacing `dry-run` / `минификация` calques while preserving `FinOps`, `SSE`, `payload`, and `circuit breaker`
- [x] Deterministic scroll-spy & URL hash synchronization (`src/hooks/useScrollSpy.ts`): replaces fragile narrow-band `IntersectionObserver` with `requestAnimationFrame` viewport-offset + bottom-of-page detection, syncs URL hashes cleanly via `history.replaceState` across `experience`, `projects`, `stack`, `education`, `contact`, clears active highlight and managed hash when returning to Hero/`#top`, and prevents intermediate flicker during smooth anchor scrolling while unlocking immediately on user wheel/touch/keyboard input
- [x] Verified zero comments across all 39 project files, passed headless Chrome polish audit (0 failures, 0 console errors), and freshly built `dist/` (`npm run build`)

## Case Studies & Media Showcase Upgrade
- [x] Media assets organized in `public/media/` (`ruxel-studio.png` `1843x966`, `token-calculate.png` `1312x868`, `talk2escape.jpeg` `1379x752`) and wired in `src/data/content.ts` with explicit intrinsic dimensions, `object-contain` non-cropping viewport frames, and localized `en`/`cs`/`ru` `imageAlt` strings
- [x] Ruxel Studio demo video (`https://youtu.be/mgd78dEjhTI?si=SGDCVUB86LY9ROTo`) integrated via a zero-initial-cost click-to-load `youtube-nocookie.com` embed tab inside `ProjectMediaStage.tsx` plus direct external YouTube links on the card footer and embed fallback bar (0 third-party scripts or iframes on initial page load)
- [x] Ruxel Studio description, stack tags (`TypeScript`, `VS Code API`, `WebAssembly`, `.rux DSL`, `Rust / Go / Python Codegen`), and system pipeline reconciled accurately with the actual VS Code `.rux` visual editor screenshot and multi-framework desktop GUI codegen architecture
- [x] Structured 3-part Case Study schema (`Context & Challenge -> Solution & Architecture -> Outcome & Impact`) implemented across `src/i18n/{types,en,cs,ru}.ts`, `src/components/projects/{ProjectCard,ProjectMediaStage}.tsx`, and `src/components/layout/Section.tsx`, pairing framed screenshot previews on visual cards with compact System Flow topology panels on non-screenshot cards for balanced 2-column grid geometry
- [x] Verified 0 comments across all 40 project files, passed headless Chrome QA across `1440px`, `768px`, and `375px` in `en`/`cs`/`ru` (`0` overflow, `0` console warnings/errors), and freshly built `dist/` (`npm run build`)

## Hero Above-the-Fold Rhythm Polish
- [x] Tightened Hero vertical padding and typographic grouping (`src/components/hero/{Hero,Terminal,StatusWidget}.tsx`): grouped heading+role and summary+location cleanly, reduced container padding to `py-10 md:py-12 lg:pt-11 lg:pb-14`, and balanced `Terminal` (`h-56`) + `StatusWidget` density so `FOCUS / CORE / EDUCATION` metrics (`bottom: 570–598px`) and `StatusWidget` (`bottom: 592px`) align almost pixel-for-pixel and fit comfortably above the fold on standard desktop/laptop viewports (`>= 650px` inner height) across `EN`, `CS`, and `RU`
- [x] Verified zero horizontal overflow at `375px`, `768px`, and `1440px`, intact `prefers-reduced-motion` reveal behavior, `0` comments across all 40 project files, and rebuilt `dist/` (`npm run build`)

## Project Showcase Refinement (VoidEcho, Phrazle RU, repo links, Rust)
- [x] Removed the legacy travel-platform project entry entirely from `src/data/content.ts`, `src/i18n/types.ts` and all three dictionaries; `ProjectId` now lists `ruxelStudio`, `tokenCalculate`, `phrazleRu`, `naturioArt`, `talk2escape`, `voidEcho`, `excelToDbRourCheck`
- [x] VoidEcho is a standalone case study based only on verified mechanics (Java 17+, Spigot/Paper/Purpur 1.19+, 7-second Echo Pulse with 5 s concrete floor and 2 s void, snowball platforms for 10 s around Y=100, Knockback II fishing rods, elimination below Y=85, `/ve` and `/voidecho`); the unverified MongoDB and PaperMC-only claims were dropped from its card
- [x] Phrazle RU added as a standalone case study (Daily Phrase and Practice modes, per-word and cross-word letter feedback, hints, emoji sharing, PWA, Node.js/Express + PostgreSQL, profiles/streaks/achievements/leaderboard, `/api/spellcheck` proxy combining Russian Wiktionary and Yandex Speller)
- [x] Repository links wired for exactly four open-source projects: `ruxel-studio`, `token_calculate`, `phrazle-ru`, `VoidEcho`; private and client work (NaturioArt / OriginalMapy, ExcelToDB & RourCheck, Talk2Escape) keep "Source not public" and no invented URLs; Ruxel Studio YouTube demo link unchanged
- [x] `Rust` added to the languages stack group (also surfaced by the terminal `stack` command); it is not attributed to any project beyond the existing Ruxel Studio codegen target tag
- [x] Filters now count 7 / 2 / 3 / 1 / 1 (All / Web / Backend / Hardware / Enterprise); cards numbered 01-07
- [x] Verified in headless Chrome (1440, 768, 375 x en/cs/ru, zero overflow, zero console errors), 0 comments across 40 files, `npm run build` clean and `dist/` rebuilt

## Next exact step
All phases and polish passes complete. Fresh production bundle in `dist/` is ready for hosting.
