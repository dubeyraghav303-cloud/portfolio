import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Menu, X, FileText, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#uiux', label: 'UI/UX' },
  { href: '#motion', label: 'Motion' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenContact, onOpenResume }: NavbarProps) {
  const [soundOn, setSoundOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#070709]/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand + Live Availability Pill */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-display text-xl font-extrabold tracking-tight text-white transition-colors hover:text-amber-300"
          >
            {PROFILE.monogram}
          </a>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenContact();
            }}
            className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200 transition-colors hover:border-emerald-400/45 hover:bg-emerald-500/15 sm:inline-flex"
            aria-label="Open project inquiry modal"
          >
            <span className="relative flex h-2 w-2">
              <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em]">
              Available
            </span>
          </button>
        </div>

        {/* Center nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => soundEngine.playClick()}
              className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white md:inline-flex"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenResume();
            }}
            className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-100 transition-colors hover:border-amber-400/50 hover:bg-amber-400/12 hover:text-amber-100 md:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-amber-300" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient sound' : 'Unmute ambient sound'}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] transition-all sm:px-3.5 ${
              soundOn
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                : 'border-white/15 bg-white/5 text-zinc-200 hover:border-white/30 hover:bg-white/10'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-zinc-300" />
            )}
            <span className="font-mono-tech hidden sm:inline">
              {soundOn ? 'Sound On' : 'Sound Off'}
            </span>
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[0.1, 0.35, 0.2, 0.5].map((delay, idx) => (
                <span
                  key={idx}
                  className={`w-[2px] rounded-full transition-colors ${
                    soundOn ? 'eq-bar h-3 bg-amber-300' : 'h-1 bg-zinc-400'
                  }`}
                  style={soundOn ? { animationDelay: `${delay}s` } : undefined}
                />
              ))}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-100 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      </header>

      {/* Full-Height Mobile Drawer (rendered outside <header> so backdrop-blur never traps fixed positioning) */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-[60] flex flex-col justify-between overflow-y-auto bg-[#070709]/98 px-6 py-8 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  soundEngine.playClick();
                  setMobileOpen(false);
                }}
                className="flex items-baseline justify-between border-b border-white/10 pb-4 font-display text-2xl font-bold text-white transition-colors hover:text-amber-300"
              >
                <span>{link.label}</span>
                <span className="font-mono-tech text-xs text-zinc-400">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              <FileText className="h-4 w-4 text-amber-300" />
              <span>View Resume / CV</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="rounded-full bg-amber-400 px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-zinc-950"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
