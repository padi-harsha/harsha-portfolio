import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface EducationSectionProps {
  reducedMotion: boolean;
}

export default function EducationSection({ reducedMotion }: EducationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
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
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
    >
      <div className="site-container">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
            Education
          </span>
          <h2
            id="education-heading"
            className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
          >
            Academic foundation in Computer Science.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="edu-item theme-surface flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7"
              style={{
                boxShadow: 'var(--shadow-card)',
                borderTopColor: edu.accentColor,
                borderTopWidth: '4px',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
                    {edu.period}
                    {edu.status ? ` · ${edu.status}` : ''}
                  </span>
                  <GraduationCap
                    size={18}
                    style={{ color: edu.accentColor }}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="text-sm font-medium text-[var(--text-muted)]">
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {edu.scoreValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
