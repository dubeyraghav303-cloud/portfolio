import { useState, type MouseEvent } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { TNP_SCREENS, type TnpScreen } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

export function TnpDesignSection() {
  const [activeId, setActiveId] = useState<TnpScreen['id']>('dashboard');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeScreen = TNP_SCREENS.find((s) => s.id === activeId) ?? TNP_SCREENS[0];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 9, ry: px * 11 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="uiux"
      className="relative px-5 py-24 sm:px-8 md:py-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(7,7,9,0) 0%, rgba(16,10,14,0.52) 25%, rgba(10,16,32,0.52) 75%, rgba(7,7,9,0) 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.22em] text-rose-300">
              02 / UI/UX Product Design
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              TnP RGPV{' '}
              <span className="font-serif-accent font-normal italic text-rose-200 [text-shadow:0_0_40px_rgba(190,18,60,0.42)]">
                App System
              </span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-400/35 bg-amber-500/12 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-amber-200 md:self-auto">
            <Lock className="h-3 w-3" />
            <span>Pre-Launch · Actual UI Screens</span>
          </div>
        </div>

        {/* Split Editorial Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Narrative & Interactive 4-Screen Selector */}
          <div className="reveal-item lg:col-span-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              Lead UI/UX Designer · Training &amp; Placement Cell, RGPV
            </p>
            <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
              {activeScreen.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">
              {activeScreen.caption}
            </p>

            {/* Interactive Tab Switcher */}
            <div
              className="mt-8 flex flex-col gap-3"
              role="tablist"
              aria-label="TnP RGPV App UI screens"
            >
              {TNP_SCREENS.map((screen) => {
                const isActive = screen.id === activeId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveId(screen.id);
                    }}
                    className={`group flex items-center justify-between rounded-2xl border px-5 py-3.5 text-left transition-all ${
                      isActive
                        ? 'border-rose-400/55 bg-rose-500/14 shadow-[0_0_32px_-12px_rgba(225,29,72,0.45)]'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono-tech text-xs ${
                          isActive ? 'text-rose-300' : 'text-zinc-400'
                        }`}
                      >
                        {screen.index}
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-white sm:text-base">
                          {screen.label}
                        </div>
                        <div className="text-xs text-zinc-300">{screen.title}</div>
                      </div>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                        isActive ? 'bg-rose-400' : 'bg-white/20 group-hover:bg-white/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Design Rationale */}
            <div className="mt-7 rounded-2xl border border-white/12 bg-white/[0.03] p-5">
              <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                UX Rationale — Screen {activeScreen.index} ({activeScreen.label})
              </p>
              <ul className="space-y-2.5">
                {activeScreen.rationale.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-zinc-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: 3D-Tilting Real Mobile Screen Showcase + Thumbnail Strip */}
          <div className="reveal-item flex flex-col items-center lg:col-span-6">
            <div className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-200">
              Screen {activeScreen.index} / 04 · {activeScreen.label}
            </div>

            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="flex justify-center"
            >
              <div
                className="relative w-full max-w-[300px] rounded-[40px] border border-white/20 bg-gradient-to-b from-[#1e1518] via-[#0d0d12] to-[#09090d] p-2.5 shadow-[0_40px_110px_-24px_rgba(0,0,0,0.92),0_0_72px_-20px_rgba(159,18,57,0.45)] transition-transform duration-200 ease-out sm:max-w-[315px]"
                style={{
                  transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* Dynamic Island Notch */}
                <div className="mx-auto mb-2 flex h-5 w-24 items-center justify-center rounded-full bg-black">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                </div>

                {/* Real Uploaded App Screenshot */}
                <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white">
                  <img
                    key={activeScreen.id}
                    src={activeScreen.image}
                    alt={`TnP RGPV App UI screen — ${activeScreen.label}`}
                    className="block h-auto w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Direct 4-Screen Thumbnail Strip */}
            <div className="mt-6 grid w-full max-w-[380px] grid-cols-4 gap-2.5">
              {TNP_SCREENS.map((screen) => {
                const isActive = screen.id === activeId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveId(screen.id);
                    }}
                    aria-label={`Preview ${screen.label} screen`}
                    className={`overflow-hidden rounded-xl border transition-all ${
                      isActive
                        ? 'scale-[1.04] border-rose-400 ring-2 ring-rose-400/35'
                        : 'border-white/15 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={screen.image}
                      alt={`${screen.label} thumbnail`}
                      className="aspect-[9/16] w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
