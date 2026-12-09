import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useI18n } from "../../i18n/LanguageProvider";
import { profile } from "../../data/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ScrollProgress } from "./ScrollProgress";

export const navigationSectionIds = ["experience", "projects", "stack", "education", "contact"] as const;

type NavigationSectionId = (typeof navigationSectionIds)[number];

function linkClasses(isActive: boolean): string {
  return [
    "relative py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-150",
    isActive ? "text-accent" : "text-muted hover:text-paper",
  ].join(" ");
}

export function Navbar() {
  const { dictionary } = useI18n();
  const activeId = useScrollSpy(navigationSectionIds);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/90 backdrop-blur-sm">
      <div className="container-grid flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={closeMenu}
          className="flex items-center gap-2 font-mono text-sm font-medium text-paper"
          aria-label={profile.name}
        >
          <span className="text-accent">&gt;</span>
          <span>{profile.handle}</span>
          <span className="h-4 w-2 animate-pulse bg-accent motion-reduce:animate-none" aria-hidden="true" />
        </a>

        <nav aria-label={dictionary.common.primaryNavigation} className="hidden items-center gap-6 lg:flex">
          {navigationSectionIds.map((id: NavigationSectionId) => (
            <a key={id} href={`#${id}`} aria-current={activeId === id ? "location" : undefined} className={linkClasses(activeId === id)}>
              {dictionary.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? dictionary.common.closeMenu : dictionary.common.openMenu}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center border border-line text-paper lg:hidden"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
              {isMenuOpen ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label={dictionary.common.primaryNavigation}
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-obsidian lg:hidden"
          >
            <ul className="container-grid flex flex-col py-2">
              {navigationSectionIds.map((id) => (
                <li key={id} className="border-b border-line last:border-b-0">
                  <a href={`#${id}`} onClick={closeMenu} className={`${linkClasses(activeId === id)} block py-3`}>
                    {dictionary.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <ScrollProgress />
    </header>
  );
}
