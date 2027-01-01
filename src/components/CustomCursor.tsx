import { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../lib/sound';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    document.body.classList.add('has-custom-cursor');
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasMoved = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      if (!hasMoved) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target.closest('a, button');

      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
        soundEngine.playHover();
      } else if (interactiveEl) {
        setLabel('•');
        soundEngine.playHover();
      } else {
        setLabel('');
      }
    };

    const onLeaveWindow = () => {
      setLabel('');
      setVisible(false);
      hasMoved = false;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeaveWindow);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const expanded = Boolean(label && label !== '•');
  const dotHover = label === '•';

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-amber-400 mix-blend-difference transition-opacity duration-200 lg:block"
        style={{ opacity: visible && !expanded ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[99] hidden items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 lg:flex ${
          expanded
            ? 'h-16 w-16 border-amber-300/75 bg-amber-400/18 backdrop-blur-md'
            : dotHover
              ? 'h-11 w-11 border-white/45 bg-white/5'
              : 'h-8 w-8 border-white/25 bg-transparent'
        }`}
        style={{ opacity: visible ? 1 : 0 }}
      >
        {expanded && (
          <span className="font-mono-tech text-[9px] font-medium tracking-[0.14em] text-amber-100">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
