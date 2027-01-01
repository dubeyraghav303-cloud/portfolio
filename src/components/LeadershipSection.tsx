import { Award, Clock, Code2, Compass, Film, GraduationCap, PenTool } from 'lucide-react';
import { CRAFT_DISCIPLINES, LEADERSHIP_PILLARS, PROFILE } from '../data/portfolio';

const DISCIPLINE_ICONS = [Code2, Compass, PenTool, Film];

export function LeadershipSection() {
  return (
    <section id="leadership" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Leadership Spotlight (sticky left column removes vertical void) */}
        <div className="reveal-item glass-panel relative rounded-[2rem] border-amber-400/25 p-7 sm:p-11 lg:p-14">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-[110px]"
            style={{ background: 'rgba(245, 158, 11, 0.2)' }}
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/12 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-amber-200">
                <Award className="h-3.5 w-3.5" />
                <span>04 / Extra-Curricular Leadership</span>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                President,{' '}
                <span className="font-serif-accent text-glow-amber font-normal italic text-amber-200">
                  Student Council
                </span>
              </h2>
              <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-zinc-300">
                School of Information Technology · RGPV, Bhopal
              </p>
              <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                Beyond shipping software and directing visual work, I lead the Student Council at
                SoIT RGPV — bridging students, faculty leadership, and visiting industry teams to
                build a sharper, more ambitious campus culture.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {LEADERSHIP_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-white/12 bg-black/35 p-5 transition-colors hover:border-amber-400/35"
                >
                  <span className="font-mono-tech text-[11px] text-amber-300">
                    {pillar.index}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Discipline Craft Matrix */}
        <div className="reveal-item mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.22em] text-zinc-300">
                Capabilities Matrix
              </p>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Four disciplines, one direction.
              </h3>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_DISCIPLINES.map((discipline, idx) => {
              const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
              return (
                <div
                  key={discipline.id}
                  className="glass-panel flex flex-col rounded-2xl p-6 transition-colors hover:border-white/25"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-amber-300">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="font-display min-h-[3.25rem] text-lg font-bold leading-snug text-white">
                    {discipline.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-300">{discipline.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {discipline.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-1 font-mono-tech text-[9px] uppercase tracking-[0.06em] text-zinc-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education Timeline & Client Engagements Row */}
        <div className="reveal-item mt-10 grid gap-6 lg:grid-cols-12">
          {/* Education & Campus Roles */}
          <div className="glass-panel rounded-3xl p-7 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-sky-300">
              <GraduationCap className="h-4 w-4" />
              <span>Education &amp; Campus Track</span>
            </div>
            <h4 className="font-display text-xl font-bold text-white">
              {PROFILE.education.institution}
            </h4>
            <p className="mt-1 font-mono-tech text-xs text-amber-200">
              {PROFILE.education.degree}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-zinc-200">
              {PROFILE.education.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Engagement & Turnaround */}
          <div className="glass-panel rounded-3xl p-7 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
              <Clock className="h-4 w-4" />
              <span>How I Work · Typical Turnarounds</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {PROFILE.engagements.map((eng) => (
                <div
                  key={eng.index}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-amber-300">{eng.index}</span>
                    <span className="text-emerald-300">{eng.turnaround}</span>
                  </div>
                  <h5 className="font-display mt-2.5 text-sm font-bold text-white">
                    {eng.title}
                  </h5>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {eng.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
