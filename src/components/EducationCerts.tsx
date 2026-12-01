import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import type { CertificationItem, EducationItem, Locale } from '../types/cv';

interface EducationCertsProps {
  education: EducationItem[];
  certifications: CertificationItem[];
  locale: Locale;
}

export function EducationCerts({
  education,
  certifications,
  locale,
}: EducationCertsProps) {
  return (
    <section id="education" className="py-8 sm:py-10">
      <div className="mb-6">
        <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
          // SECTION 04 · KNOWLEDGE BASE & CREDENTIALS
        </p>
        <h2 className="mt-1 flex items-center gap-2.5 font-display text-2xl font-bold text-text-primary sm:text-3xl">
          <GraduationCap className="h-6 w-6 text-accent-cyan" aria-hidden="true" />
          {locale === 'vi' ? 'Học vấn & Chứng chỉ' : 'Education & Certifications'}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {education.map((edu) => (
            <article key={edu.id} className="hud-panel rounded-lg p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent-cyan">
                  {locale === 'vi' ? 'ĐÀO TẠO CHÍNH QUY' : 'ACADEMIC DEGREE'}
                </span>
                <span className="rounded border border-border-subtle bg-bg-elevated px-2.5 py-0.5 font-mono text-xs text-text-secondary">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-text-primary">
                {edu.degree[locale]}
              </h3>
              <p className="mt-1 font-display text-sm font-medium text-accent-cyan">
                {edu.institution[locale]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {edu.details[locale]}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-3 lg:col-span-5">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="hud-panel hud-panel-interactive flex items-start gap-3.5 rounded-lg p-4 sm:p-5"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-accent/50 bg-bg-elevated text-accent-cyan">
                <Award className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-text-muted">{cert.issuer}</span>
                  <span className="font-mono text-xs font-semibold text-accent-emerald">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-base font-semibold text-text-primary">
                  {cert.name[locale]}
                </h3>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="no-print mt-2 inline-flex items-center gap-1 font-mono text-xs text-accent-cyan hover:underline"
                  >
                    <span>{locale === 'vi' ? 'Xác thực chứng chỉ' : 'Verify Credential'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
