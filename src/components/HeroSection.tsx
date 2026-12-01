import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { CVProfile, Locale, SocialLink } from '../types/cv';

interface HeroSectionProps {
  profile: CVProfile;
  locale: Locale;
  onOpenTerminalWithPrompt: (prompt: string) => void;
}

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  switch (platform) {
    case 'github':
      return <Github className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function HeroSection({
  profile,
  locale,
  onOpenTerminalWithPrompt,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.identity.email}`;
    }
  };

  const quickPrompts =
    locale === 'vi'
      ? [
          { label: 'Tóm tắt năng lực', cmd: '/summary' },
          { label: 'Tech Stack chính', cmd: '/skills' },
          { label: 'Dự án tiêu biểu', cmd: '/projects' },
          { label: 'Thông tin liên hệ', cmd: '/contact' },
        ]
      : [
          { label: 'Executive Summary', cmd: '/summary' },
          { label: 'Core Tech Stack', cmd: '/skills' },
          { label: 'Shipped Systems', cmd: '/projects' },
          { label: 'Contact Details', cmd: '/contact' },
        ];

  return (
    <section id="about" className="pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="hud-panel rounded-lg p-6 sm:p-8 lg:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="no-print absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-emerald" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wider text-accent-emerald uppercase">
              {profile.identity.availabilityBadge[locale]}
            </span>
          </div>

          <div className="font-mono text-xs text-text-muted">
            <span>SYS_ID: {profile.systemMeta.nodeId}</span>
            <span className="mx-2 text-border-strong">|</span>
            <span>REV: {profile.systemMeta.version}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-4">
              {profile.identity.avatarUrl ? (
                <img
                  src={profile.identity.avatarUrl}
                  alt={profile.identity.fullName[locale]}
                  width={68}
                  height={68}
                  className="h-17 w-17 shrink-0 rounded-lg border border-border-accent object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-border-accent/80 bg-bg-elevated font-display text-2xl font-bold tracking-wider text-accent-cyan"
                >
                  {profile.identity.avatarInitials}
                </div>
              )}

              <div>
                <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
                  // NEURAL DOSSIER · {profile.systemMeta.domain}
                </p>
                <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
                  {profile.identity.fullName[locale]}
                </h1>
              </div>
            </div>

            <p className="font-display text-lg font-semibold text-accent-cyan sm:text-2xl">
              {profile.identity.headline[locale]}
            </p>
            <p className="mt-1 font-mono text-xs text-text-muted sm:text-sm">
              {profile.identity.subHeadline[locale]}
            </p>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary">
              {profile.identity.summary[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-secondary">
                <MapPin className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                {profile.identity.location[locale]}
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border-accent/60 bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-primary transition-colors hover:bg-bg-muted hover:text-accent-cyan"
              >
                <Mail className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                <span>{profile.identity.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
                ) : (
                  <Copy className="no-print h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                )}
              </button>

              {profile.socials
                .filter((s) => Boolean(s.url))
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-surface px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-accent hover:text-accent-cyan"
                  >
                    <SocialIcon platform={social.platform} />
                    <span>{social.label}</span>
                    <ExternalLink className="no-print h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                ))}
            </div>

            <div aria-live="polite" className="sr-only">
              {copied
                ? locale === 'vi'
                  ? 'Đã sao chép địa chỉ email vào bộ nhớ tạm'
                  : 'Email copied to clipboard'
                : ''}
            </div>
          </div>

          <div className="rounded-lg border border-border-subtle bg-bg-base/70 p-5 lg:col-span-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-accent-cyan uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {locale === 'vi' ? 'Trọng tâm Kỹ thuật' : 'Core Vectors'}
              </span>
              <span className="font-mono text-[11px] text-text-muted">[03]</span>
            </div>

            <ul className="space-y-3">
              {profile.identity.focusAreas.map((area, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 border-l-2 border-accent-cyan/60 pl-3 text-sm leading-snug text-text-secondary"
                >
                  <span className="font-mono text-xs text-accent-cyan">
                    0{index + 1}
                  </span>
                  <span>{area[locale]}</span>
                </li>
              ))}
            </ul>

            <div className="no-print mt-5 border-t border-border-subtle pt-4">
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                <Terminal className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
                {locale === 'vi' ? 'Truy vấn nhanh bằng AI:' : 'Quick AI Inspector:'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => onOpenTerminalWithPrompt(item.cmd)}
                    className="cursor-pointer rounded border border-border-subtle bg-bg-elevated px-2 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-border-accent hover:text-accent-cyan"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-border-subtle pt-6 sm:grid-cols-4">
          {profile.metrics.map((metric) => (
            <div
              key={metric.id}
              className="rounded-md border border-border-subtle bg-bg-base/60 p-3.5"
            >
              <p className="font-display text-2xl font-bold text-accent-cyan sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-text-primary">
                {metric.label[locale]}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                {metric.sublabel[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
