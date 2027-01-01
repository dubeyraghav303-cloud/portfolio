import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, VIDEO_SAMPLES } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface ContactFooterProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onOpenResume: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactFooter({
  modalOpen,
  onOpenModal,
  onCloseModal,
  onOpenResume,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Full-Stack Web Product');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') resetAndClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${scope} — ${name || 'Hello'}`
  )}&body=${encodeURIComponent(
    `Hi Raghav,\n\nName: ${name}\nEmail: ${email}\nFocus: ${scope}\n\n${message}\n`
  )}`;

  const formattedBrief = `Focus: ${scope}\nFrom: ${name} <${email}>\n\n${message}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      soundEngine.playClick();
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // no-op fallback
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    soundEngine.playClick();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setCopiedBrief(false);
    setName('');
    setEmail('');
    setMessage('');
    onCloseModal();
  };

  return (
    <footer
      id="contact"
      className="relative px-5 pb-12 pt-24 sm:px-8 md:pt-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(7,7,9,0) 0%, rgba(20,11,7,0.52) 55%, rgba(7,7,9,0.94) 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Finale CTA */}
        <div className="border-y border-white/12 py-16 text-center md:py-22">
          <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-amber-300">
            05 / Let&apos;s Build Next
          </p>
          <h2 className="font-display mx-auto max-w-4xl text-[clamp(2.35rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white">
            Have an ambitious{' '}
            <span className="font-serif-accent text-glow-amber font-normal italic text-amber-200">
              product
            </span>{' '}
            or role in mind?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            Open to creative full-stack engineering roles, flagship product builds, UI/UX design
            systems, and high-impact video editing collaborations.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenModal();
              }}
              data-cursor="HELLO"
              className="inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-zinc-950 shadow-[0_0_48px_-8px_rgba(245,158,11,0.6)] transition-all hover:bg-amber-300"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Start a Conversation</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-4 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:border-amber-400/50 hover:bg-amber-400/12"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-200">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-amber-300" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-2xl font-extrabold text-white">
              {PROFILE.monogram}
            </div>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-300">
              {PROFILE.roleLine}. {PROFILE.location}.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-200">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-amber-300"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 hover:text-amber-300"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-300">
              Deployed Work
            </h4>
            <ul className="space-y-2 text-sm text-zinc-200">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
                  >
                    <span>{p.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-300">
              Motion Reels
            </h4>
            <ul className="space-y-2 text-sm text-zinc-200">
              {VIDEO_SAMPLES.map((v) => (
                <li key={v.id}>
                  <a
                    href={v.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
                  >
                    <span>{v.fileName}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-300">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-zinc-200">
              <li><a href="#work" className="hover:text-amber-300">Selected Work</a></li>
              <li><a href="#uiux" className="hover:text-amber-300">TnP RGPV UI/UX</a></li>
              <li><a href="#motion" className="hover:text-amber-300">Motion Reel</a></li>
              <li><a href="#leadership" className="hover:text-amber-300">Leadership</a></li>
            </ul>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-400">
          <span>© 2027 {PROFILE.name} · Built with Three.js &amp; React 19</span>
          <span>{PROFILE.coordinates}</span>
        </div>
      </div>

      {/* Contact Inquiry Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          data-lenis-prevent
          onClick={resetAndClose}
        >
          <div
            className="animate-modal-in glass-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-white/15 bg-[#0b0c12]/96 p-7 sm:p-9"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
                  Project / Hiring Inquiry
                </p>
                <h3
                  id="contact-modal-title"
                  className="font-display mt-1 text-2xl font-bold text-white"
                >
                  Let&apos;s build something unforgettable.
                </h3>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-300 hover:text-amber-300"
                >
                  <Mail className="h-3.5 w-3.5 text-amber-300" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close inquiry modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="font-display text-xl font-bold text-white">
                  Brief ready to send, {name}.
                </h4>
                <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-200">
                  Your <span className="text-amber-200">{scope}</span> brief is formatted and ready.
                  Open it directly in your email client or copy it to your clipboard.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-950 hover:bg-amber-300"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/10"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="inq-name" className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    Your Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    className={`w-full rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none ${
                      errors.name
                        ? 'border-rose-400 focus:border-rose-300'
                        : 'border-white/15 focus:border-amber-400/70'
                    }`}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-email" className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className={`w-full rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none ${
                      errors.email
                        ? 'border-rose-400 focus:border-rose-300'
                        : 'border-white/15 focus:border-amber-400/70'
                    }`}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-scope" className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    Inquiry Focus *
                  </label>
                  <select
                    id="inq-scope"
                    required
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0f1119] px-4 py-3 text-sm text-white focus:border-amber-400/70 focus:outline-none"
                  >
                    <option>Full-Stack Web Product</option>
                    <option>Full-Time / Intern Engineering Role</option>
                    <option>Creative WebGL / Portfolio Site</option>
                    <option>UI/UX Design System</option>
                    <option>Video Editing &amp; Motion</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-msg" className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    Project or Role Details *
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={4}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-msg' : undefined}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about the timeline, goals, or team..."
                    className={`w-full resize-none rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none ${
                      errors.message
                        ? 'border-rose-400 focus:border-rose-300'
                        : 'border-white/15 focus:border-amber-400/70'
                    }`}
                  />
                  {errors.message && (
                    <p id="err-msg" className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-950 transition-colors hover:bg-amber-300"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Prepare Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
