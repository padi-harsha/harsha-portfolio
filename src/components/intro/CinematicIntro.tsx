import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../../data/profile';
import { markIntroSeen, shouldPlayIntro } from '../../utils/introSession';

interface CinematicIntroProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

export default function CinematicIntro({ reducedMotion, onComplete }: CinematicIntroProps) {
  const [visible, setVisible] = useState<boolean>(() => shouldPlayIntro(reducedMotion));
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const finishIntro = () => {
    markIntroSeen();
    setVisible(false);
    onComplete();
  };

  const handleSkip = () => {
    markIntroSeen();
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  };

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finishIntro });
      timelineRef.current = tl;

      tl.fromTo(
        '.intro-bar',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.42, stagger: 0.07, ease: 'power3.out' }
      )
        .fromTo(
          '.intro-title-word',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          '-=0.22'
        )
        .fromTo(
          '.intro-sub',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' },
          '-=0.2'
        )
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.58,
          ease: 'power4.inOut',
          delay: 0.32,
        });
    }, overlayRef);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Opening portfolio sequence"
      className="fixed inset-0 z-[180] flex flex-col items-center justify-center overflow-hidden bg-[#243B35] px-6 text-[#F1E9D2]"
    >
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <div className="mb-8 flex items-center gap-2" aria-hidden="true">
          <span className="intro-bar h-1.5 w-14 bg-[#6B8E7B]" />
          <span className="intro-bar h-1.5 w-10 bg-[#B7C9B1]" />
          <span className="intro-bar h-1.5 w-8 bg-[#B86443]" />
        </div>

        <div className="overflow-hidden">
          <p className="intro-title-word font-display text-4xl font-bold tracking-tight text-[#F1E9D2] sm:text-6xl">
            {PROFILE.fullName}
          </p>
        </div>

        <p className="intro-sub mt-4 text-base font-medium text-[#B7C9B1] sm:text-lg">
          {PROFILE.identity}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        aria-label="Skip opening sequence"
        className="absolute right-6 bottom-6 z-20 rounded-md border border-[#B7C9B1]/45 bg-[#1B2E29] px-4 py-2 font-display text-sm font-semibold text-[#F1E9D2] transition-colors hover:border-[#F1E9D2] hover:bg-[#2A453E]"
      >
        Skip Intro
      </button>
    </div>
  );
}
