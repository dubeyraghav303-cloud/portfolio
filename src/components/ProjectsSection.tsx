import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X, CheckCircle2, Cpu, Github } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface ProjectsSectionProps {
  onModalStateChange: (open: boolean) => void;
}

const ACCENT_STYLES: Record<
  Project['accent'],
  {
    badge: string;
    glow: string;
    number: string;
    button: string;
    dot: string;
  }
> = {
  indigo: {
    badge: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
    glow: 'hover:border-indigo-400/45 hover:shadow-[0_24px_80px_-28px_rgba(99,102,241,0.45)]',
    number: 'text-indigo-300',
    button: 'bg-indigo-500/18 border-indigo-400/40 text-indigo-100 hover:bg-indigo-500/28',
    dot: 'bg-indigo-400',
  },
  cyan: {
    badge: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    glow: 'hover:border-sky-400/45 hover:shadow-[0_24px_80px_-28px_rgba(56,189,248,0.4)]',
    number: 'text-sky-300',
    button: 'bg-sky-500/18 border-sky-400/40 text-sky-100 hover:bg-sky-500/28',
    dot: 'bg-sky-400',
  },
  amber: {
    badge: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    glow: 'hover:border-amber-400/45 hover:shadow-[0_24px_80px_-28px_rgba(245,158,11,0.4)]',
    number: 'text-amber-300',
    button: 'bg-amber-500/18 border-amber-400/40 text-amber-100 hover:bg-amber-500/28',
    dot: 'bg-amber-400',
  },
};

export function ProjectsSection({ onModalStateChange }: ProjectsSectionProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Sync deep-link hash on initial load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#case-study/')) {
      const id = hash.replace('#case-study/', '');
      const match = PROJECTS.find((p) => p.id === id);
      if (match) setSelected(match);
    }
  }, []);

  useEffect(() => {
    onModalStateChange(Boolean(selected));
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.history.replaceState(null, '', `#case-study/${selected.id}`);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, onModalStateChange]);

  const closeModal = () => {
    setSelected(null);
    if (window.location.hash.startsWith('#case-study/')) {
      window.history.replaceState(null, '', '#work');
    }
  };

  return (
    <section
      id="work"
      className="relative px-5 py-24 sm:px-8 md:py-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(7,7,9,0) 0%, rgba(7,12,28,0.58) 18%, rgba(7,12,28,0.58) 82%, rgba(7,7,9,0) 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header (always visible for Cmd+F & fast scroll) */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.22em] text-indigo-300">
              01 / Selected Engineering Work
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Production{' '}
              <span className="font-serif-accent text-glow-cool font-normal italic text-sky-200">
                Flagships
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-200 sm:text-base">
            Three deployed platforms spanning AI interview engineering, offline-first Indian
            legal technology, and official university infrastructure.
          </p>
        </div>

        {/* Project Cards with Real Screenshots */}
        <div className="flex flex-col gap-9">
          {PROJECTS.map((project) => {
            const accent = ACCENT_STYLES[project.accent];
            const imgFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className={`reveal-item glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-9 ${accent.glow}`}
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Real Live Browser Screenshot Preview */}
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelected(project);
                      }}
                      data-cursor="VIEW"
                      aria-label={`Inspect ${project.title} case study`}
                      className="block w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0a0c12] text-left transition-transform duration-500 group-hover:scale-[1.015]"
                    >
                      {/* Minimal Browser Chrome Bar */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                        </div>
                        <span className="font-mono-tech truncate text-[10px] text-zinc-300">
                          {project.displayUrl}
                        </span>
                        <span className="font-mono-tech text-[9px] text-zinc-400">
                          {project.year}
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                        {!imgFailed ? (
                          <img
                            src={project.image}
                            alt={`Live screenshot of ${project.title} (${project.displayUrl})`}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-zinc-950 to-amber-950 p-6 text-center font-mono-tech text-xs text-zinc-300">
                            {project.displayUrl}
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Details Column */}
                  <div className="flex flex-col lg:col-span-7">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className={`font-mono-tech text-sm font-medium ${accent.number}`}>
                        {project.index}
                      </span>
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${accent.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                      {project.title}{' '}
                      <span className="font-serif-accent font-normal italic text-zinc-200">
                        — {project.subtitle}
                      </span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                      {project.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/90">
                      {project.summary}
                    </p>

                    {/* Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Metrics Row (single-line aligned) */}
                    <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-black/35 p-3.5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-left">
                          <div className="font-display whitespace-nowrap text-sm font-bold text-white sm:text-base">
                            {metric.value}
                          </div>
                          <div className="font-mono-tech mt-0.5 whitespace-nowrap text-[9px] uppercase tracking-[0.1em] text-zinc-300">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setSelected(project);
                        }}
                        data-cursor="VIEW"
                        className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${accent.button}`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Case Study</span>
                      </button>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playClick()}
                        data-cursor="LIVE ↗"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-950 transition-all hover:bg-amber-300"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundEngine.playClick()}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-100 transition-colors hover:border-white/35 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal (Lenis-safe scrolling!) */}
      {selected && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          data-lenis-prevent
          onClick={closeModal}
        >
          <div
            className="animate-modal-in glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border-white/15 bg-[#0a0c14]/96 p-6 sm:p-9"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/12 pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-sky-300">
                  Case Study {selected.index} · {selected.category}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl"
                >
                  {selected.title}{' '}
                  <span className="font-serif-accent font-normal italic text-zinc-200">
                    {selected.subtitle}
                  </span>
                </h3>
                <p className="mt-1 font-mono-tech text-[11px] text-zinc-300">
                  Role: {selected.role}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close case study modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Screenshot inside modal */}
            {!failedImages[selected.id] && (
              <div className="mb-6 overflow-hidden rounded-2xl border border-white/12 bg-zinc-950">
                <img
                  src={selected.image}
                  alt={`${selected.title} live application preview`}
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>
            )}

            <p className="text-sm leading-relaxed text-zinc-100 sm:text-base">
              {selected.summary}
            </p>

            {/* Architecture Box */}
            <div className="mt-6 rounded-2xl border border-indigo-400/25 bg-indigo-500/[0.08] p-5">
              <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-indigo-300">
                <Cpu className="h-3.5 w-3.5" />
                <span>System Architecture</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-200">
                {selected.architecture}
              </p>
            </div>

            {/* Key Capabilities */}
            <div className="mt-7">
              <h4 className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                Key Features &amp; Engineering Highlights
              </h4>
              <ul className="space-y-3">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div className="mt-7 flex flex-wrap gap-2">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-zinc-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
              <button
                type="button"
                onClick={closeModal}
                className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:text-white"
              >
                Close Preview
              </button>
              <div className="flex flex-wrap items-center gap-3">
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View GitHub</span>
                  </a>
                )}
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-colors hover:bg-amber-300"
                >
                  <span>Open {selected.displayUrl}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
