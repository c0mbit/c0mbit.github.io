import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-20 md:py-28">
      <div className="container-grid">
        <header className="mb-12 grid gap-3 md:grid-cols-[12rem_1fr] md:items-baseline md:gap-10">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-paper md:text-5xl">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
