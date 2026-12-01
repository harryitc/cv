import { useEffect, useState } from 'react';
import { cvData } from './data/cvData';
import type { Locale } from './types/cv';
import { HudNavbar } from './components/HudNavbar';
import { HeroSection } from './components/HeroSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectsGrid } from './components/ProjectsGrid';
import { EducationCerts } from './components/EducationCerts';
import { ContactFooter } from './components/ContactFooter';
import { AiTerminalModal } from './components/AiTerminalModal';

const STORAGE_LOCALE_KEY = 'harryitc-cv-locale';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LOCALE_KEY);
      if (saved === 'vi' || saved === 'en') return saved;
    } catch {
      return 'vi';
    }
    return 'vi';
  });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalPrompt, setTerminalPrompt] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, locale);
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  }, [locale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalPrompt(undefined);
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  const handleOpenTerminalWithPrompt = (prompt: string) => {
    setTerminalPrompt(prompt);
    setTerminalOpen(true);
  };

  return (
    <div className="bg-cyber-grid min-h-screen">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-bg-base"
      >
        {locale === 'vi' ? 'Chuyển tới nội dung chính' : 'Skip to main content'}
      </a>

      <HudNavbar
        profile={cvData}
        locale={locale}
        onToggleLocale={handleToggleLocale}
        onOpenTerminal={() => {
          setTerminalPrompt(undefined);
          setTerminalOpen(true);
        }}
      />

      <main id="main-content" className="mx-auto max-w-6xl px-4 sm:px-6">
        <HeroSection
          profile={cvData}
          locale={locale}
          onOpenTerminalWithPrompt={handleOpenTerminalWithPrompt}
        />

        <SkillsMatrix skillGroups={cvData.skillGroups} locale={locale} />

        <ExperienceTimeline experiences={cvData.experiences} locale={locale} />

        <ProjectsGrid projects={cvData.projects} locale={locale} />

        <EducationCerts
          education={cvData.education}
          certifications={cvData.certifications}
          locale={locale}
        />

        <ContactFooter profile={cvData} locale={locale} />
      </main>

      <AiTerminalModal
        isOpen={terminalOpen}
        initialPrompt={terminalPrompt}
        profile={cvData}
        locale={locale}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  );
}
