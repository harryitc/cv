import { useState } from 'react';
import { Code2, ExternalLink, FolderGit2, Github } from 'lucide-react';
import type { Locale, ProjectItem } from '../types/cv';

interface ProjectsGridProps {
  projects: ProjectItem[];
  locale: Locale;
}

export function ProjectsGrid({ projects, locale }: ProjectsGridProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const filterTabs: { id: 'all' | ProjectItem['category']; label: string }[] = [
    { id: 'all', label: locale === 'vi' ? 'Tất cả' : 'All Systems' },
    { id: 'ai', label: 'AI & Agents' },
    { id: 'platform', label: 'Web Platform' },
    { id: 'cloud', label: 'Edge & Cloud' },
  ];

  return (
    <section id="projects" className="py-8 sm:py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-accent-cyan uppercase">
            // SECTION 03 · DEPLOYED ARCHITECTURES
          </p>
          <h2 className="mt-1 flex items-center gap-2.5 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            <FolderGit2 className="h-6 w-6 text-accent-cyan" aria-hidden="true" />
            {locale === 'vi' ? 'Dự án & Hệ thống Tiêu biểu' : 'Featured Systems & Projects'}
          </h2>
        </div>

        <div
          role="group"
          aria-label={locale === 'vi' ? 'Lọc loại dự án' : 'Filter projects by category'}
          className="no-print flex flex-wrap gap-1.5"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === tab.id
                  ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                  : 'border-border-subtle bg-bg-surface text-text-secondary hover:border-border-accent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="hud-panel rounded-lg p-8 text-center font-mono text-sm text-text-muted"
        >
          {locale === 'vi'
            ? 'Chưa có dự án nào thuộc nhóm bộ lọc này.'
            : 'No projects match the selected filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="hud-panel hud-panel-interactive flex flex-col justify-between rounded-lg p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-cyan">
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.code}
                  </span>
                  <span className="rounded border border-accent-emerald/40 bg-accent-emerald/10 px-2 py-0.5 font-mono text-[10px] font-medium text-accent-emerald">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-text-primary">
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-accent-cyan">
                  {project.role[locale]} · {project.period}
                </p>

                <p className="mt-3 text-sm font-medium text-text-primary">
                  {project.tagline[locale]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {project.description[locale]}
                </p>

                <ul className="mt-4 space-y-1.5 border-l-2 border-border-accent/60 pl-3">
                  {project.impactMetrics.map((metric, idx) => (
                    <li key={idx} className="text-xs leading-relaxed text-text-secondary">
                      {metric[locale]}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-border-subtle pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border-subtle bg-bg-base/70 px-2 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="no-print mt-4 flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-cyan hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{locale === 'vi' ? 'Truy cập Hệ thống' : 'Live System'}</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-cyan"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
