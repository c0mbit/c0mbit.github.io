import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { forwardRef, useState } from "react";
import type { ProjectRecord } from "../../data/content";
import { useI18n } from "../../i18n/LanguageProvider";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { CollapsedProjectPreview, ExpandedProjectMedia, type MediaTab } from "./ProjectMediaStage";

interface ProjectCardProps {
  project: ProjectRecord;
  index: number;
}

export const ProjectCard = forwardRef<HTMLLIElement, ProjectCardProps>(function ProjectCard({ project, index }, ref) {
  const { dictionary } = useI18n();
  const labels = dictionary.projects;
  const copy = labels.items[project.id];
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [activeMediaTab, setActiveMediaTab] = useState<MediaTab>("image");
  const detailId = `project-${project.id}-detail`;

  const handleToggle = () => {
    setIsOpen((open) => {
      if (open) {
        setActiveMediaTab("image");
      }
      return !open;
    });
  };

  const handleOpenVideo = () => {
    setActiveMediaTab("video");
    setIsOpen(true);
  };

  return (
    <motion.li
      ref={ref}
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col border bg-carbon transition-colors duration-200 ${
        isOpen ? "border-accent md:col-span-2" : "border-line hover:border-zinc-600"
      }`}
    >
      <article className="flex flex-1 flex-col gap-5 p-6">
        <header className="flex items-center justify-between gap-4 font-mono text-xs">
          <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
          <span className="border border-line px-2 py-0.5 uppercase tracking-wider text-muted">
            {labels.categories[project.category]}
          </span>
        </header>

        <div>
          <h3 className="text-2xl font-bold tracking-tight text-paper">{project.name}</h3>
          <p className="mt-1 font-mono text-xs text-accent">{copy.category}</p>
        </div>

        {!isOpen ? (
          <CollapsedProjectPreview
            project={project}
            copy={copy}
            labels={labels}
            onExpand={() => setIsOpen(true)}
            onOpenVideo={handleOpenVideo}
          />
        ) : null}

        <p className="leading-relaxed text-muted">{copy.summary}</p>

        {!isOpen ? (
          <p className="border-l-2 border-accent pl-3 text-xs leading-relaxed text-paper/90">
            <span className="font-mono uppercase tracking-wider text-accent">{labels.impactBadgeLabel}: </span>
            <span>{copy.impact}</span>
          </p>
        ) : null}

        <ul aria-label={labels.stackLabel} className="flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <li key={tag} className="border border-line bg-obsidian/60 px-2 py-0.5 font-mono text-[11px] text-muted">
              {tag}
            </li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              id={detailId}
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-8 border-t border-line pt-6">
                {project.media !== null ? (
                  <ExpandedProjectMedia
                    project={project}
                    media={project.media}
                    copy={copy}
                    labels={labels}
                    activeTab={activeMediaTab}
                    onTabChange={setActiveMediaTab}
                  />
                ) : null}

                <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
                  <div className="bg-obsidian p-5">
                    <h4 className="eyebrow mb-2.5">01 — {labels.challengeLabel}</h4>
                    <p className="text-sm leading-relaxed text-muted">{copy.challenge}</p>
                  </div>
                  <div className="bg-obsidian p-5">
                    <h4 className="eyebrow mb-2.5">02 — {labels.solutionLabel}</h4>
                    <p className="text-sm leading-relaxed text-paper">{copy.solution}</p>
                  </div>
                  <div className="bg-obsidian p-5">
                    <h4 className="eyebrow mb-2.5">03 — {labels.impactLabel}</h4>
                    <p className="text-sm leading-relaxed text-paper">{copy.impact}</p>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <h4 className="eyebrow mb-4">{labels.highlightsLabel}</h4>
                    <ul className="space-y-2.5">
                      {copy.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm text-paper">
                          <span aria-hidden="true" className="select-none font-mono text-accent">
                            ›
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="eyebrow mb-4">{labels.architectureLabel}</h4>
                    <ArchitectureFlow steps={copy.architecture} />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={detailId}
            onClick={handleToggle}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-paper transition-colors duration-150 hover:text-accent"
          >
            {isOpen ? labels.hideDetails : labels.viewDetails}
            <svg
              viewBox="0 0 12 12"
              width="10"
              height="10"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            >
              <path d="M2 4l4 4 4-4" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center gap-4">
            {project.media?.videoUrl ? (
              <a
                href={project.media.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-paper underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
              >
                ▶ {labels.watchDemo} ↗
              </a>
            ) : null}

            {project.sourceUrl === null ? (
              <span className="font-mono text-xs text-zinc-500">{labels.noPublicSource}</span>
            ) : (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-accent underline-offset-4 hover:underline"
              >
                {labels.viewSource} ↗
              </a>
            )}
          </div>
        </footer>
      </article>
    </motion.li>
  );
});
