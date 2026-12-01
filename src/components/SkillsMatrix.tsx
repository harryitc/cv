import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { Locale, SkillGroup } from '../types/cv';

interface SkillsMatrixProps {
  skillGroups: SkillGroup[];
  locale: Locale;
}

export function SkillsMatrix({ skillGroups, locale }: SkillsMatrixProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const visibleGroups =
    selectedGroupId === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroupId);

  return (
    <section id="skills" className="py-8 sm:py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
            // SECTION 01 · CAPABILITY MATRIX
          </p>
          <h2 className="mt-1 flex items-center gap-2.5 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            <Layers className="h-6 w-6 text-accent-cyan" aria-hidden="true" />
            {locale === 'vi' ? 'Ma trận Công nghệ & Kỹ năng' : 'Tech Stack & Neural Capabilities'}
          </h2>
        </div>

        <div
          role="group"
          aria-label={locale === 'vi' ? 'Lọc theo nhóm kỹ năng' : 'Filter by skill domain'}
          className="no-print flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedGroupId('all')}
            aria-pressed={selectedGroupId === 'all'}
            className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              selectedGroupId === 'all'
                ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                : 'border-border-subtle bg-bg-surface text-text-secondary hover:border-border-accent'
            }`}
          >
            {locale === 'vi' ? 'Tất cả' : 'All'}
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              aria-pressed={selectedGroupId === group.id}
              className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedGroupId === group.id
                  ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                  : 'border-border-subtle bg-bg-surface text-text-secondary hover:border-border-accent'
              }`}
            >
              {group.code}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleGroups.map((group) => (
          <article
            key={group.id}
            className="hud-panel hud-panel-interactive rounded-lg p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-border-accent/50 bg-bg-elevated px-2 py-0.5 font-mono text-[11px] font-medium text-accent-cyan">
                {group.code}
              </span>
              <span className="font-mono text-[11px] text-text-muted">
                {group.items.length} {locale === 'vi' ? 'công nghệ' : 'modules'}
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
              {group.category[locale]}
            </h3>
            <p className="mt-1 text-sm text-text-muted">{group.summary[locale]}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs ${
                    skill.highlight
                      ? 'border-border-accent/60 bg-bg-elevated text-text-primary'
                      : 'border-border-subtle bg-bg-base/60 text-text-secondary'
                  }`}
                >
                  <span>{skill.name}</span>
                  <span className="rounded bg-bg-muted px-1.5 py-0.5 text-[10px] text-accent-cyan">
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
