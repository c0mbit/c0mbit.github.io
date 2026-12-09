import { useI18n } from "../../i18n/LanguageProvider";
import { RevealGroup, RevealItem } from "../ui/Reveal";

export function Experience() {
  const { dictionary } = useI18n();

  return (
    <RevealGroup trigger="view" stagger={0.14} className="relative">
      <ol className="space-y-0 border-l border-line">
        {dictionary.experience.items.map((item, index) => (
          <li key={`${item.company}-${item.period}`} className="relative pl-8 pb-14 last:pb-0 md:pl-12">
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-2 h-2.5 w-2.5 ${index === 0 ? "bg-accent" : "border border-line bg-obsidian"}`}
            />
            <RevealItem className="grid gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
              <p className="font-mono text-sm text-accent">{item.period}</p>
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-paper">{item.role}</h3>
                <p className="mt-1 font-mono text-sm text-muted">
                  {item.company} <span className="text-line">/</span> {item.location}
                </p>
                <ul className="mt-5 space-y-3">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-muted">
                      <span aria-hidden="true" className="select-none font-mono text-accent">
                        ›
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          </li>
        ))}
      </ol>
    </RevealGroup>
  );
}
