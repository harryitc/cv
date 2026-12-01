import { Cpu, Languages, Printer, Terminal } from 'lucide-react';
import type { CVProfile, Locale } from '../types/cv';

interface HudNavbarProps {
  profile: CVProfile;
  locale: Locale;
  onToggleLocale: () => void;
  onOpenTerminal: () => void;
}

export function HudNavbar({
  profile,
  locale,
  onToggleLocale,
  onOpenTerminal,
}: HudNavbarProps) {
  const navItems = [
    { href: '#about', label: locale === 'vi' ? 'Tổng quan' : 'Overview' },
    { href: '#skills', label: locale === 'vi' ? 'Công nghệ' : 'Tech Stack' },
    { href: '#experience', label: locale === 'vi' ? 'Kinh nghiệm' : 'Experience' },
    { href: '#projects', label: locale === 'vi' ? 'Dự án' : 'Systems' },
    { href: '#education', label: locale === 'vi' ? 'Học vấn' : 'Education' },
    { href: '#contact', label: locale === 'vi' ? 'Liên hệ' : 'Contact' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border-subtle bg-bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-text-primary transition-colors hover:text-accent-cyan"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-accent/60 bg-bg-elevated text-accent-cyan">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wider uppercase">
              {profile.identity.handle}
            </span>
            <span className="font-mono text-[10px] text-text-muted">
              {profile.systemMeta.domain}
            </span>
          </div>
        </a>

        <nav
          aria-label={locale === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:bg-bg-elevated hover:text-accent-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex cursor-pointer items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-2.5 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-accent hover:text-accent-cyan"
            aria-label={locale === 'vi' ? 'Mở cửa sổ lệnh AI CV' : 'Open AI CV Command Terminal'}
          >
            <Terminal className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === 'vi' ? 'Hỏi AI CV' : 'Ask AI'}
            </span>
            <kbd className="hidden rounded border border-border-strong bg-bg-elevated px-1.5 py-0.5 text-[10px] text-text-muted md:inline-block">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle bg-bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-text-primary transition-colors hover:border-border-accent hover:text-accent-cyan"
            aria-label={
              locale === 'vi' ? 'Switch language to English' : 'Chuyển sang Tiếng Việt'
            }
          >
            <Languages className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex cursor-pointer items-center gap-1.5 rounded-md bg-accent-cyan px-3 py-1.5 font-display text-xs font-semibold tracking-wide text-bg-base transition-colors hover:bg-accent-cyan-strong"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === 'vi' ? 'Xuất PDF' : 'Export PDF'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
