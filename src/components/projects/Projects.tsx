import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { profile, projectCategoryOrder, projects } from "../../data/content";
import { useI18n } from "../../i18n/LanguageProvider";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters, type ProjectFilter } from "./ProjectFilters";

export function Projects() {
  const { dictionary } = useI18n();
  const labels = dictionary.projects;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const options = useMemo(
    () => [
      { id: "all" as const, label: labels.filterAll, count: projects.length },
      ...projectCategoryOrder.map((id) => ({
        id,
        label: labels.categories[id],
        count: projects.filter((project) => project.category === id).length,
      })),
    ],
    [labels],
  );

  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "all" || project.category === activeFilter),
    [activeFilter],
  );

  return (
    <div className="space-y-8">
      <ProjectFilters options={options} active={activeFilter} onChange={setActiveFilter} />

      <ul className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </ul>

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-6 border border-line bg-carbon p-6 transition-colors duration-200 hover:border-accent"
      >
        <span>
          <span className="block text-xl font-bold tracking-tight text-paper">{labels.ctaTitle}</span>
          <span className="mt-1 block font-mono text-sm text-accent">{labels.ctaLink}</span>
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-2xl text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none"
        >
          →
        </span>
      </a>
    </div>
  );
}
