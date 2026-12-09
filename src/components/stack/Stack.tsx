import { stackGroupOrder, stackGroups } from "../../data/content";
import { useI18n } from "../../i18n/LanguageProvider";
import { RevealGroup, RevealItem } from "../ui/Reveal";

export function Stack() {
  const { dictionary } = useI18n();

  return (
    <RevealGroup trigger="view" className="grid border-l border-t border-line sm:grid-cols-2">
      {stackGroupOrder.map((groupId, index) => (
        <RevealItem key={groupId} className="border-b border-r border-line p-6 md:p-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-bold tracking-tight text-paper">{dictionary.stack.groups[groupId]}</h3>
            <span className="font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")} / {String(stackGroups[groupId].length).padStart(2, "0")}
            </span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {stackGroups[groupId].map((item) => (
              <li
                key={item}
                className="border border-line bg-obsidian px-2.5 py-1 font-mono text-xs text-paper transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
