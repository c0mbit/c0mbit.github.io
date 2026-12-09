import { profile } from "../../data/content";
import { useI18n } from "../../i18n/LanguageProvider";
import { MagneticButton } from "../ui/MagneticButton";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { StatusWidget } from "./StatusWidget";
import { Terminal } from "./Terminal";

export function Hero() {
  const { dictionary } = useI18n();
  const { hero } = dictionary;

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-surface pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="container-grid relative grid gap-10 py-10 md:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14 lg:pt-11 lg:pb-14">
        <RevealGroup className="flex flex-col items-start gap-5">
          <RevealItem>
            <p className="inline-flex items-center gap-2.5 border border-line bg-carbon px-3 py-1.5 font-mono text-xs text-paper">
              <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              {hero.badge}
            </p>
          </RevealItem>
          <RevealItem>
            <h1
              id="hero-heading"
              className="text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl lg:text-[4rem]"
            >
              {hero.greeting}
            </h1>
            <p className="mt-3 font-mono text-base text-accent md:text-lg">{hero.headline}</p>
          </RevealItem>
          <RevealItem>
            <p className="max-w-xl text-base leading-relaxed text-muted md:text-[17px]">{hero.summary}</p>
            <p className="mt-2.5 font-mono text-xs text-muted">
              {hero.location} <span className="text-line">/</span> {hero.remote}
            </p>
          </RevealItem>
          <RevealItem className="flex flex-wrap gap-3">
            <MagneticButton href={profile.resumePath} download={profile.resumeFileName}>
              {hero.downloadCv}
            </MagneticButton>
            <MagneticButton href="#projects" variant="secondary">
              {hero.viewProjects}
            </MagneticButton>
          </RevealItem>
          <RevealItem className="w-full">
            <dl className="grid grid-cols-1 border border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
              {hero.metrics.map((metric) => (
                <div key={metric.label} className="border-b border-line px-4 py-2.5 last:border-b-0 sm:border-b-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{metric.label}</dt>
                  <dd className="mt-0.5 font-mono text-sm text-paper">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="flex flex-col gap-3.5">
          <RevealItem>
            <Terminal />
          </RevealItem>
          <RevealItem>
            <StatusWidget />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
