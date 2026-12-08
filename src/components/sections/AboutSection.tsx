import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

export default function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
    >
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-6">
            <span className="about-stagger inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
              About Me
            </span>

            <h2
              id="about-heading"
              className="about-stagger mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              {PROFILE.aboutLead}
            </h2>

            <div className="about-stagger mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PROFILE.aboutPoints.map((point, idx) => (
                <p key={idx}>{point}</p>
              ))}
            </div>
          </div>

          <div className="min-w-0 grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PROFILE.aboutHighlights.map((item) => (
              <article
                key={item.label}
                className="about-stagger theme-surface flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  boxShadow: 'var(--shadow-card)',
                  borderLeftColor: item.accent,
                  borderLeftWidth: '4px',
                }}
              >
                <div>
                  <p className="font-mono-tech text-xs font-medium text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {item.value}
                  </h3>
                </div>
                <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
