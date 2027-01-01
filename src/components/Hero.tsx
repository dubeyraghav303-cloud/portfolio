import { useState } from 'react';
import { ArrowDownRight, Check, Copy, FileText, Github, Play, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const repeatedTicker = [...PROFILE.tickerItems, ...PROFILE.tickerItems];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      soundEngine.playClick();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-between px-5 pb-6 pt-24 sm:px-8"
    >
      {/* Top telemetry line */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-7 bg-amber-400/80" />
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-200">
            {PROFILE.name}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.15em] text-zinc-300">
          <span>{PROFILE.location}</span>
          <span className="hidden text-white/25 sm:inline">/</span>
          <span className="hidden text-zinc-400 sm:inline">{PROFILE.education.degree}</span>
        </div>
      </div>

      {/* Monumental Hero Headline */}
      <div className="mx-auto my-auto flex w-full max-w-7xl flex-col items-center py-8 text-center md:py-10">
        <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/12 px-3.5 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
          <span className="font-mono-tech whitespace-nowrap text-[9px] uppercase tracking-[0.14em] text-amber-100 sm:text-[10px] sm:tracking-[0.18em]">
            {PROFILE.leadershipBadge}
          </span>
        </div>

        <h1 className="font-display max-w-5xl text-[clamp(2.55rem,6.8vw,5.85rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
          <span className="block">Engineering</span>
          <span className="font-serif-accent text-glow-amber block font-normal italic tracking-[-0.01em] text-amber-200">
            cinematic
          </span>
          <span className="block">web systems.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-100 [text-shadow:0_2px_18px_rgba(0,0,0,0.9)] sm:text-base md:text-lg">
          I build AI-powered full-stack platforms, offline-first litigation suites, institutional
          web flagships, pre-launch mobile UI/UX systems, and rhythm-driven motion edits.
        </p>

        {/* Core Stack Pills for 10-second recruiter scan */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {PROFILE.coreStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-zinc-100 backdrop-blur-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Primary Action Row */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#work"
            onClick={() => soundEngine.playClick()}
            data-cursor="EXPLORE"
            className="group inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 shadow-[0_0_40px_-8px_rgba(245,158,11,0.6)] transition-all hover:bg-amber-300"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#motion"
            onClick={() => soundEngine.playClick()}
            data-cursor="WATCH"
            className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md transition-all hover:border-white/45 hover:bg-white/[0.1]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-amber-300 transition-transform group-hover:scale-110">
              <Play className="h-2.5 w-2.5 fill-current pl-[1px]" />
            </span>
            <span>Watch Motion Reel</span>
          </a>
        </div>

        {/* Recruiter & Client Quick Links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-white/10 bg-black/45 px-5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <span className="text-white/20">·</span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenResume();
            }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume / CV</span>
          </button>
          <span className="text-white/20">·</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Ticker + Scroll Cue */}
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-300">
          <span>Scroll to explore</span>
          <span className="flex items-center gap-2 text-zinc-200">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
            3 Flagship Builds · 2 Films · Pre-Launch App
          </span>
        </div>

        <div className="overflow-hidden border-y border-white/12 py-2.5">
          <div className="animate-marquee flex items-center gap-10">
            {repeatedTicker.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-10"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-zinc-200">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-amber-400/80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
