import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import type { CVProfile, Locale } from '../types/cv';

interface ContactFooterProps {
  profile: CVProfile;
  locale: Locale;
}

export function ContactFooter({ profile, locale }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.identity.email}`;
    }
  };

  return (
    <footer id="contact" className="pt-8 pb-14 sm:pt-10">
      <div className="hud-panel rounded-lg p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
              // SECTION 05 · DIRECT UPLINK
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-text-primary sm:text-3xl">
              {locale === 'vi'
                ? 'Sẵn sàng Kết nối & Trao đổi Kỹ thuật'
                : 'Initialize Direct Communication'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
              {locale === 'vi'
                ? 'Bạn đang tìm kiếm kỹ sư đồng hành xây dựng nền tảng Web, Backend hoặc ứng dụng AI thực chiến? Hãy gửi email trực tiếp hoặc kết nối qua các kênh bên dưới.'
                : 'Looking for an engineer to architect and ship resilient web platforms, backend systems, or AI workflows? Reach out directly via email or social channels.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={`mailto:${profile.identity.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent-cyan px-4 py-2.5 font-display text-sm font-bold text-bg-base transition-colors hover:bg-accent-cyan-strong"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Gửi Email Ngay' : 'Send Email'}</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="no-print inline-flex cursor-pointer items-center gap-2 rounded-md border border-border-accent/60 bg-bg-elevated px-4 py-2.5 font-mono text-xs text-text-primary transition-colors hover:bg-bg-muted hover:text-accent-cyan"
            >
              <Mail className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
              <span>
                {copied
                  ? locale === 'vi'
                    ? 'Đã chép Email!'
                    : 'Copied!'
                  : profile.identity.email}
              </span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
              )}
            </button>

            {profile.identity.phone && (
              <a
                href={`tel:${profile.identity.phone}`}
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-4 py-2.5 font-mono text-xs text-text-secondary hover:border-border-accent hover:text-accent-cyan"
              >
                <Phone className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                <span>{profile.identity.phone}</span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
          <div className="font-mono text-xs text-text-muted">
            <span>© {new Date().getFullYear()} {profile.identity.fullName[locale]}</span>
            <span className="mx-2 text-border-strong">·</span>
            <span>EDGE HOSTED ON CLOUDFLARE ({profile.systemMeta.domain})</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {profile.socials
              .filter((s) => Boolean(s.url))
              .map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary transition-colors hover:text-accent-cyan"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="no-print h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
