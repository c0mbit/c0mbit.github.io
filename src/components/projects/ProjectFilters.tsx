import type { ProjectCategoryId } from "../../i18n/types";
import { useI18n } from "../../i18n/LanguageProvider";

export type ProjectFilter = ProjectCategoryId | "all";

interface FilterOption {
  id: ProjectFilter;
  label: string;
  count: number;
}

interface ProjectFiltersProps {
  options: readonly FilterOption[];
  active: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

export function ProjectFilters({ options, active, onChange }: ProjectFiltersProps) {
  const { dictionary } = useI18n();

  return (
    <div role="group" aria-label={dictionary.projects.filterLabel} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={active === option.id}
          onClick={() => onChange(option.id)}
          className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors duration-150 ${
            active === option.id
              ? "border-accent bg-accent text-obsidian"
              : "border-line text-muted hover:border-zinc-600 hover:text-paper"
          }`}
        >
          {option.label}
          <span className={active === option.id ? "text-obsidian/70" : "text-zinc-600"}>{option.count}</span>
        </button>
      ))}
    </div>
  );
}
