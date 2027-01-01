import { useEffect, useState } from 'react';
import { Play, ExternalLink, Film, X } from 'lucide-react';
import { VIDEO_SAMPLES, type VideoSample } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface VideoReelSectionProps {
  onModalStateChange: (open: boolean) => void;
}

export function VideoReelSection({ onModalStateChange }: VideoReelSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoSample | null>(null);
  const [posterFailed, setPosterFailed] = useState<Record<string, boolean>>({});
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    onModalStateChange(Boolean(activeVideo));
    setVideoError(false);
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo, onModalStateChange]);

  return (
    <section id="motion" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.22em] text-amber-300">
              03 / Motion &amp; Video Direction
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Cut with{' '}
              <span className="font-serif-accent text-glow-amber font-normal italic text-amber-200">
                Rhythm
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-200 sm:text-base">
            Selected video edits crafted for institutional storytelling and commercial energy.
            Stream natively inside the cinema player or open the original source in Google Drive.
          </p>
        </div>

        {/* Video Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {VIDEO_SAMPLES.map((video) => {
            const isAmber = video.accent === 'amber';
            const missingPoster = posterFailed[video.id];
            return (
              <article
                key={video.id}
                className="reveal-item glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Real Poster Stage Thumbnail */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveVideo(video);
                  }}
                  data-cursor="PLAY"
                  aria-label={`Play ${video.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/12 bg-zinc-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {!missingPoster ? (
                    <img
                      src={video.posterSrc}
                      alt={`Poster frame for ${video.title}`}
                      loading="lazy"
                      onError={() =>
                        setPosterFailed((prev) => ({ ...prev, [video.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                      style={{
                        background: isAmber
                          ? 'radial-gradient(circle at 30% 35%, rgba(245,158,11,0.42) 0%, rgba(180,83,9,0.2) 42%, #090707 82%)'
                          : 'radial-gradient(circle at 70% 35%, rgba(99,102,241,0.46) 0%, rgba(56,189,248,0.2) 42%, #070812 82%)',
                      }}
                    />
                  )}

                  {/* Scrim overlay for readable reticle & metadata */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45"
                    aria-hidden="true"
                  />

                  {/* Corner metadata */}
                  <div className="absolute left-6 right-6 top-5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md">
                      <Film className={`h-3 w-3 ${isAmber ? 'text-amber-300' : 'text-indigo-300'}`} />
                      {video.fileName}
                    </span>
                    <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[9px] text-zinc-100 backdrop-blur-md">
                      {video.durationHint}
                    </span>
                  </div>

                  {/* Center Play Reticle */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div
                      className={`flex h-18 w-18 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 group-hover:scale-110 ${
                        isAmber
                          ? 'border-amber-300/75 bg-amber-400/25 text-white group-hover:bg-amber-400/40'
                          : 'border-indigo-300/75 bg-indigo-400/25 text-white group-hover:bg-indigo-400/40'
                      }`}
                    >
                      <Play className="h-7 w-7 fill-current pl-1" />
                    </div>
                  </div>

                  {/* Bottom bar */}
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                    <span>REEL {video.index}</span>
                    <span>CLICK TO PLAY</span>
                  </div>
                </button>

                {/* Card Copy (aligned heights) */}
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p
                    className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                      isAmber ? 'text-amber-300' : 'text-indigo-300'
                    }`}
                  >
                    {video.category}
                  </p>
                  <h3 className="font-display mt-2 min-h-[3.5rem] text-2xl font-bold leading-tight text-white sm:min-h-[4rem] sm:text-3xl">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {video.description}
                  </p>

                  <div className="mb-7 mt-5 flex flex-wrap gap-2">
                    {video.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveVideo(video);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:text-amber-300"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Open Cinema Player</span>
                    </button>

                    <a
                      href={video.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-white"
                    >
                      <span>Google Drive</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Native HTML5 Cinema Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          data-lenis-prevent
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="animate-modal-in glass-panel relative w-full max-w-5xl overflow-hidden rounded-3xl border-white/15 bg-[#08080c]/98"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
                  {activeVideo.fileName} · {activeVideo.category}
                </p>
                <h3
                  id="video-modal-title"
                  className="font-display text-lg font-bold text-white sm:text-xl"
                >
                  {activeVideo.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={activeVideo.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:border-amber-400/50 hover:bg-amber-400/15"
                >
                  <span>Open in Google Drive</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Native Video Player with clean Drive fallback */}
            <div className="relative aspect-video w-full bg-black">
              {!videoError ? (
                <video
                  src={activeVideo.videoSrc}
                  poster={posterFailed[activeVideo.id] ? undefined : activeVideo.posterSrc}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => setVideoError(true)}
                  className="h-full w-full bg-black object-contain"
                />
              ) : (
                <iframe
                  src={activeVideo.previewUrl}
                  title={activeVideo.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>

            {/* Edit Notes Strip */}
            <div className="grid gap-4 border-t border-white/12 px-6 py-5 md:grid-cols-3">
              {activeVideo.editNotes.map((note, idx) => (
                <div key={idx} className="text-xs leading-relaxed text-zinc-200">
                  <span className="font-mono-tech mr-2 text-amber-300">0{idx + 1}.</span>
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
