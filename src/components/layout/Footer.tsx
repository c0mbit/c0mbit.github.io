import { useI18n } from "../../i18n/LanguageProvider";
import { profile } from "../../data/content";

const linkClasses = "font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-150 hover:text-accent";

export function Footer() {
  const { dictionary } = useI18n();

  return (
    <footer className="border-t border-line bg-carbon">
      <div className="container-grid flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · {dictionary.contact.footerNote}
        </p>
        <ul className="flex items-center gap-6">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              {dictionary.contact.githubLabel}
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              {dictionary.contact.linkedinLabel}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
