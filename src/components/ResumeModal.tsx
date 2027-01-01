import { useEffect } from 'react';
import { ArrowUpRight, Github, Mail, Printer, X } from 'lucide-react';
import { CRAFT_DISCIPLINES, PROFILE, PROJECTS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[92] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className="resume-print-surface animate-modal-in glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-white/15 bg-[#0a0c12]/95 p-6 sm:p-10"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-5">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
              Resume Snapshot
            </p>
            <h2
              id="resume-modal-title"
              className="font-display mt-1 text-3xl font-bold text-white"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              {PROFILE.roleLine} · {PROFILE.location}
            </p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-amber-300"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mb-6 flex flex-wrap gap-4 text-xs text-zinc-200">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-amber-300"
          >
            <Mail className="h-3.5 w-3.5 text-amber-300" />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber-300"
          >
            <Github className="h-3.5 w-3.5 text-amber-300" />
            <span>github.com/dubeyraghav303-cloud</span>
          </a>
        </div>

        {/* Education & Leadership */}
        <section className="mb-6">
          <h3 className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.2em] text-amber-300">
            Education &amp; Campus Leadership
          </h3>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-display text-base font-bold text-white">
                {PROFILE.education.institution}
              </div>
              <span className="font-mono-tech text-[11px] text-zinc-300">
                {PROFILE.education.degree}
              </span>
            </div>
            <ul className="mt-2.5 space-y-1 text-xs text-zinc-300">
              {PROFILE.education.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deployed Projects */}
        <section className="mb-6">
          <h3 className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-amber-300">
            Selected Production Builds
          </h3>
          <div className="space-y-3">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-display text-sm font-bold text-white">
                    {project.title} — {project.subtitle}{' '}
                    <span className="font-sans text-xs font-normal text-zinc-400">
                      ({project.role})
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-amber-200 hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white hover:underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  {project.tagline}
                </p>
                <p className="font-mono-tech mt-2 text-[10px] text-zinc-400">
                  {project.stack.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h3 className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-amber-300">
            Skills &amp; Disciplines
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {CRAFT_DISCIPLINES.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5"
              >
                <div className="font-display text-xs font-bold text-white">{d.title}</div>
                <div className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                  {d.tools.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
