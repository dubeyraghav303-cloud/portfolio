import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ThreeScene } from './components/ThreeScene';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { TnpDesignSection } from './components/TnpDesignSection';
import { VideoReelSection } from './components/VideoReelSection';
import { LeadershipSection } from './components/LeadershipSection';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';
import { soundEngine } from './lib/sound';

export default function App() {
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const anyModalOpen = contactOpen || resumeOpen || projectModalOpen || videoModalOpen;

  const handleProjectModalChange = useCallback((open: boolean) => {
    setProjectModalOpen(open);
  }, []);

  const handleVideoModalChange = useCallback((open: boolean) => {
    setVideoModalOpen(open);
  }, []);

  // Sync Lenis smooth scroll + scroll progress into Three.js and Web Audio
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateProgress = (scrollY: number, velocity = 0) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      scrollProgressRef.current = progress;
      scrollVelocityRef.current = velocity;
      soundEngine.setScrollProgress(progress);
    };

    if (prefersReducedMotion) {
      const onScroll = () => updateProgress(window.scrollY, 0);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { scroll: number; velocity: number }) => {
      updateProgress(e.scroll, e.velocity);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while any modal is open so native wheel scrolling inside modals always works
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (anyModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [anyModalOpen]);

  // Body scroll lock for contact modal
  useEffect(() => {
    if (!contactOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [contactOpen]);

  // Generous scroll reveal observer
  useEffect(() => {
    const items = document.querySelectorAll('.reveal-item');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-[#f4f4f6]">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-zinc-950"
      >
        Skip to selected work
      </a>

      {/* Persistent Three.js WebGL Atmosphere */}
      <ThreeScene
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />

      {/* Subtle cinema film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Magnetic contextual cursor on hover-capable desktops only */}
      <CustomCursor />

      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection onModalStateChange={handleProjectModalChange} />
        <TnpDesignSection />
        <VideoReelSection onModalStateChange={handleVideoModalChange} />
        <LeadershipSection />
      </main>

      <div className="relative">
        <ContactFooter
          modalOpen={contactOpen}
          onOpenModal={() => setContactOpen(true)}
          onCloseModal={() => setContactOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
