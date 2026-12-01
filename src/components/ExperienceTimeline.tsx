import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import type { ExperienceItem, Locale } from '../types/cv';

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  locale: Locale;
}

export function ExperienceTimeline({ experiences, locale }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="py-8 sm:py-10">
      <div className="mb-6">
        <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
          // SECTION 02 · EXECUTION LOG
        </p>
        <h2 className="mt-1 flex items-center gap-2.5 font-display text-2xl font-bold text-text-primary sm:text-3xl">
          <Briefcase className="h-6 w-6 text-accent-cyan" aria-hidden="true" />
          {locale === 'vi' ? 'Kinh nghiệm Làm việc' : 'Professional Experience'}
        </h2>
      </div>

      <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-border-strong sm:before:left-4">
        {experiences.map((item) => (
          <div key={item.id} className="relative pl-9 sm:pl-12">
            <span
              aria-hidden="true"
              className={`absolute top-6 left-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-2.5 ${
                item.current
                  ? 'border-accent-emerald bg-accent-emerald/30'
                  : 'border-accent-cyan bg-bg-base'
              }`}
            />

            <article className="hud-panel hud-panel-interactive rounded-lg p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-bold text-text-primary">
                      {item.role[locale]}
                    </h3>
                    {item.current && (
                      <span className="rounded border border-accent-emerald/50 bg-accent-emerald/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent-emerald uppercase">
                        {locale === 'vi' ? 'HIỆN TẠI' : 'ACTIVE'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-display text-base font-medium text-accent-cyan">
                    {item.company[locale]}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 font-mono text-xs text-text-muted sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded border border-border-subtle bg-bg-elevated px-2.5 py-1 text-text-secondary">
                    <Calendar className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                    {item.period[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {item.location[locale]} · {item.employmentType[locale]}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {item.summary[locale]}
              </p>

              <ul className="mt-4 space-y-2">
                {item.achievements.map((ach, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald"
                      aria-hidden="true"
                    />
                    <span>{ach[locale]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border-subtle bg-bg-base/70 px-2 py-0.5 font-mono text-[11px] text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
