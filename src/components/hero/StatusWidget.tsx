import { useEffect, useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import type { Language } from "../../i18n/types";

const timeZone = "Europe/Prague";

const localeByLanguage: Record<Language, string> = {
  en: "en-GB",
  cs: "cs-CZ",
  ru: "ru-RU",
};

function createFormatter(language: Language): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat(localeByLanguage[language], {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function StatusWidget() {
  const { language, dictionary } = useI18n();
  const { status } = dictionary.terminal;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const rows: readonly { label: string; value: string }[] = [
    { label: status.locationLabel, value: dictionary.hero.location },
    { label: status.stackLabel, value: "Java · Python · PHP · SQL" },
    { label: status.timeLabel, value: `${createFormatter(language).format(now)} · ${timeZone}` },
  ];

  return (
    <section aria-label={status.label} className="border border-line bg-carbon font-mono text-xs">
      <header className="flex items-center justify-between border-b border-line px-4 py-2">
        <h2 className="uppercase tracking-wider text-muted">{status.label}</h2>
        <span className="flex items-center gap-2 text-accent">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 bg-accent" />
          </span>
          {status.online}
        </span>
      </header>
      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4 px-4 py-2">
            <dt className="text-muted">{row.label}</dt>
            <dd className="text-right tabular-nums text-paper">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
