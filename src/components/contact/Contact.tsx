import { profile } from "../../data/content";
import { useI18n } from "../../i18n/LanguageProvider";
import { MagneticButton } from "../ui/MagneticButton";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { CopyEmailButton } from "./CopyEmailButton";

interface ChannelRow {
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export function Contact() {
  const { dictionary } = useI18n();
  const { contact } = dictionary;

  const channels: readonly ChannelRow[] = [
    { label: contact.phoneLabel, value: profile.phone, href: profile.phoneHref, external: false },
    { label: contact.linkedinLabel, value: "oleksandr-holovanov", href: profile.linkedin, external: true },
    { label: contact.githubLabel, value: profile.handle, href: profile.github, external: true },
  ];

  return (
    <RevealGroup trigger="view" className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <RevealItem className="flex flex-col gap-8 border border-line bg-carbon p-6 md:p-10">
        <p className="max-w-xl text-lg text-muted">{contact.lead}</p>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{contact.emailLabel}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 block break-all text-2xl font-bold tracking-tight text-paper transition-colors duration-150 hover:text-accent md:text-3xl"
          >
            {profile.email}
          </a>
          <div className="mt-4 flex flex-wrap gap-2">
            <CopyEmailButton />
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-3">
          <MagneticButton href={`mailto:${profile.email}`}>{contact.sendEmail}</MagneticButton>
          <MagneticButton href={profile.resumePath} download={profile.resumeFileName} variant="secondary">
            {contact.downloadCv}
          </MagneticButton>
        </div>
      </RevealItem>

      <RevealItem className="border border-line bg-carbon">
        <ul className="divide-y divide-line">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 px-6 py-6 transition-colors duration-150 hover:bg-obsidian md:px-8"
              >
                <span>
                  <span className="block font-mono text-xs uppercase tracking-wider text-muted">{channel.label}</span>
                  <span className="mt-1 block text-paper transition-colors duration-150 group-hover:text-accent">{channel.value}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none"
                >
                  {channel.external ? "↗" : "→"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </RevealItem>
    </RevealGroup>
  );
}
