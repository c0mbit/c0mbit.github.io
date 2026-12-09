import { Contact } from "./components/contact/Contact";
import { Education } from "./components/education/Education";
import { Experience } from "./components/experience/Experience";
import { Hero } from "./components/hero/Hero";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Section } from "./components/layout/Section";
import { Projects } from "./components/projects/Projects";
import { Stack } from "./components/stack/Stack";
import { useI18n } from "./i18n/LanguageProvider";

export function App() {
  const { dictionary } = useI18n();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-obsidian"
      >
        {dictionary.common.skipToContent}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Section id="experience" eyebrow={dictionary.experience.eyebrow} title={dictionary.experience.title}>
          <Experience />
        </Section>
        <Section id="projects" eyebrow={dictionary.projects.eyebrow} title={dictionary.projects.title}>
          <Projects />
        </Section>
        <Section id="stack" eyebrow={dictionary.stack.eyebrow} title={dictionary.stack.title}>
          <Stack />
        </Section>
        <Section id="education" eyebrow={dictionary.education.eyebrow} title={dictionary.education.title}>
          <Education />
        </Section>
        <Section id="contact" eyebrow={dictionary.contact.eyebrow} title={dictionary.contact.title}>
          <Contact />
        </Section>
      </main>
      <Footer />
    </>
  );
}
