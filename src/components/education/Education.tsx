import { useI18n } from "../../i18n/LanguageProvider";
import { RevealGroup, RevealItem } from "../ui/Reveal";

export function Education() {
  const { dictionary } = useI18n();
  const { education } = dictionary;

  return (
    <RevealGroup trigger="view" className="grid gap-4 lg:grid-cols-2">
      <RevealItem className="flex flex-col justify-between gap-8 border border-line bg-carbon p-6 md:p-8">
        <div>
          <p className="font-mono text-sm text-accent">{education.period}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-paper">{education.school}</h3>
          <p className="mt-1 text-muted">{education.field}</p>
        </div>
        <p className="inline-flex w-fit items-center gap-2 border border-line px-3 py-1.5 font-mono text-xs text-paper">
          <span aria-hidden="true" className="h-2 w-2 bg-accent" />
          {education.status}
        </p>
      </RevealItem>

      <RevealItem className="border border-line bg-carbon p-6 md:p-8">
        <h3 className="eyebrow mb-6">{education.languagesTitle}</h3>
        <dl className="divide-y divide-line">
          {education.languages.map((spoken) => (
            <div key={spoken.name} className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-paper">{spoken.name}</dt>
              <dd className="text-right font-mono text-xs text-muted">{spoken.level}</dd>
            </div>
          ))}
        </dl>
      </RevealItem>
    </RevealGroup>
  );
}
