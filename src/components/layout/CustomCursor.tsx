import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

type CursorVariant = 'default' | 'magnetic' | 'preview' | 'hidden';

export default function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => {
      const active = finePointer.matches;
      setEnabled(active);
      if (active) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    update();
    finePointer.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setVariant('hidden');
        return;
      }

      if (target.closest('[data-cursor="preview"]')) {
        setVariant('preview');
        return;
      }

      if (target.closest('[data-cursor="magnetic"], a, button')) {
        setVariant('magnetic');
        return;
      }

      setVariant('default');
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.24;
      pos.y += (mouse.y - pos.y) * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible || variant === 'hidden') return null;

  const isPreview = variant === 'preview';
  const isMagnetic = variant === 'magnetic';

  return (
    <div ref={ringRef} className="phv-cursor" aria-hidden="true">
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-200 ${
          isPreview
            ? 'h-16 w-16 border-[#B7C9B1] bg-[#243B35] font-display text-xs font-semibold text-[#F1E9D2]'
            : isMagnetic
              ? 'h-9 w-9 border-[#B86443] bg-transparent'
              : 'h-6 w-6 border-[#6B8E7B] bg-transparent'
        }`}
      >
        {isPreview ? (
          <span>Open</span>
        ) : (
          <span
            className={`h-1.5 w-1.5 rounded-full transition-transform duration-200 ${
              isMagnetic ? 'scale-125 bg-[#B86443]' : 'scale-100 bg-[#6B8E7B]'
            }`}
          />
        )}
      </div>
    </div>
  );
}
