import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Trophy } from 'lucide-react';
import { CERTIFICATIONS, LEADERSHIP_AND_ACHIEVEMENTS } from '../../data/profile';

gsap.registerPlugin(ScrollTrigger);

interface CredentialsSectionProps {
  reducedMotion: boolean;
}

export default function CredentialsSection({ reducedMotion }: CredentialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cred-animate',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 76%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="credentials-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="site-container">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
            Achievements &amp; Certifications
          </span>
          <h2
            id="credentials-heading"
            className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
          >
            Certified engineering tracks and campus leadership.
          </h2>
        </div>

        {/* Certifications */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="cred-animate theme-surface flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              style={{
                boxShadow: 'var(--shadow-card)',
                borderBottomColor: cert.accentColor,
                borderBottomWidth: '4px',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[var(--text-muted)]">
                    <Award size={15} style={{ color: cert.accentColor }} aria-hidden="true" />
                    {cert.issuer}
                  </span>
                  <span className="rounded-md bg-[var(--bg-contrast)] px-2.5 py-1 font-display text-xs font-bold text-[var(--text-on-contrast)]">
                    {cert.grade}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </div>

              <p className="mt-5 border-t border-[var(--border-subtle)] pt-3 text-xs font-medium text-[var(--text-muted)]">
                {cert.track}
              </p>
            </article>
          ))}
        </div>

        {/* Leadership & Achievements */}
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-3">
            <Trophy size={22} className="text-[#B86443]" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Leadership, Hackathons &amp; Programmes
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_AND_ACHIEVEMENTS.map((item) => (
              <article
                key={item.id}
                className="cred-animate theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                style={{
                  boxShadow: 'var(--shadow-card)',
                  borderLeftColor: item.accentColor,
                  borderLeftWidth: '4px',
                }}
              >
                <span className="inline-block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
                  {item.yearOrPeriod}
                </span>

                <h4 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                  {item.subtitle}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
