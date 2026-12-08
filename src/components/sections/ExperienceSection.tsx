import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

export default function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-progress-line',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 76%', once: true },
        }
      );

      gsap.fromTo(
        '.exp-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 74%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="site-container">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-warm)]">
            Experience
          </span>
          <h2
            id="experience-heading"
            className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
          >
            Team coordination and applied web development.
          </h2>
        </div>

        <div className="relative mt-12 pl-8 sm:pl-12">
          <div
            className="exp-progress-line absolute top-0 bottom-0 left-3 w-0.5 bg-[#B86443] sm:left-4"
            aria-hidden="true"
          />

          {EXPERIENCE.map((entry) => (
            <article
              key={entry.id}
              className="exp-card theme-surface relative rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-9"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <span
                className="absolute top-9 -left-[29px] flex h-5 w-5 items-center justify-center rounded-md bg-[#B86443] text-[#FAF7EF] sm:-left-[41px]"
                aria-hidden="true"
              >
                <Briefcase size={11} />
              </span>

              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-warm)]">
                    {entry.period}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--text-secondary)]">
                    {entry.organization}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {entry.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 font-display text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-base font-medium text-[var(--text-secondary)]">
                {entry.summary}
              </p>

              <ul className="mt-5 space-y-3 text-base text-[var(--text-secondary)]">
                {entry.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-[#B86443]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
