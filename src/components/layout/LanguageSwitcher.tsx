import { useI18n } from "../../i18n/LanguageProvider";
import { supportedLanguages } from "../../i18n/languages";

export function LanguageSwitcher() {
  const { language, dictionary, setLanguage } = useI18n();

  return (
    <div
      role="group"
      aria-label={dictionary.common.languageSwitcher}
      className="flex items-center border border-line font-mono text-xs"
    >
      {supportedLanguages.map((code, index) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={[
            "px-2.5 py-1.5 uppercase tracking-wider transition-colors duration-150",
            index > 0 ? "border-l border-line" : "",
            language === code ? "bg-accent text-obsidian" : "text-muted hover:text-paper",
          ].join(" ")}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
