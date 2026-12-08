import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download, Layers, Mail, MapPin } from 'lucide-react';
import { PROFILE, RESUME_CONFIG } from '../../data/profile';
import type { ThemeMode } from '../../hooks/useTheme';
import { StaticArchitectureFallback } from '../three/StaticArchitectureFallback';
import { SYSTEM_LAYERS } from '../../data/systemLayers';

gsap.registerPlugin(ScrollTrigger);

const ArchitectureOfCodeCanvas = lazy(() => import('../three/ArchitectureOfCodeCanvas'));

interface HeroSectionProps {
  theme: ThemeMode;
  reducedMotion: boolean;
  introDone: boolean;
}

export default function HeroSection({ theme, reducedMotion, introDone }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [activeLayerId, setActiveLayerId] = useState<string>(SYSTEM_LAYERS[0].id);

  const activeLayer = SYSTEM_LAYERS.find((l) => l.id === activeLayerId) ?? SYSTEM_LAYERS[0];

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (introDone) {
        gsap.fromTo(
          '.hero-animate',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="theme-surface arch-grid-bg relative overflow-hidden bg-[var(--bg-primary)] pt-10 pb-16 sm:pt-14 lg:min-h-[calc(100vh-4.5rem)] lg:py-16"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Expressive Editorial Typography */}
        <div className="min-w-0 lg:col-span-6">
          <div className="hero-animate inline-flex max-w-full items-center gap-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] sm:px-4 sm:text-sm">
            <span className="h-2.5 w-2.5 shrink-0 bg-[#6B8E7B]" aria-hidden="true" />
            <span>{PROFILE.identity}</span>
          </div>

          <h1
            id="hero-heading"
            className="hero-animate mt-6 font-display font-bold tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ fontSize: 'var(--text-hero)', lineHeight: 0.96 }}
          >
            {PROFILE.firstName}{' '}
            <span className="font-editorial font-normal italic text-[var(--accent-primary)]">
              {PROFILE.lastName}.
            </span>
          </h1>

          <p className="hero-animate mt-5 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            {PROFILE.heroHeadline}
          </p>

          <p className="hero-animate mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.heroSubheadline}
          </p>

          {/* Primary CTAs: View Projects, Download Resume, Contact */}
          <div className="hero-animate mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
              data-cursor="magnetic"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-5 py-3.5 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              View Projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <a
              href={RESUME_CONFIG.downloadHref}
              download={RESUME_CONFIG.fileName}
              data-cursor="magnetic"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 font-display text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--text-primary)] sm:text-base"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              data-cursor="magnetic"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-3.5 font-display text-sm font-semibold text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] sm:text-base"
            >
              <Mail size={16} aria-hidden="true" />
              Contact
            </a>
          </div>

          {/* Verified Social & Location Row */}
          <div className="hero-animate mt-8 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)] pt-6 text-sm font-medium text-[var(--text-secondary)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
            >
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
            >
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <MapPin size={15} className="text-[#B86443]" aria-hidden="true" />
              {PROFILE.shortLocation}
            </span>
          </div>
        </div>

        {/* Right: Interactive Real-Time 3D System Stage */}
        <div className="min-w-0 lg:col-span-6">
          <div
            className="theme-surface overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]"
            style={{ boxShadow: 'var(--shadow-stage)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                <Layers size={16} style={{ color: activeLayer.color }} aria-hidden="true" />
                <span>Interactive 3D System Stack</span>
              </div>
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                Click or hover layers
              </span>
            </div>

            <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[420px]">
              <Suspense fallback={<StaticArchitectureFallback theme={theme} />}>
                <ArchitectureOfCodeCanvas
                  theme={theme}
                  activeLayerId={activeLayerId}
                  onSelectLayer={setActiveLayerId}
                  scrollProgress={scrollProgressRef}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </div>

            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SYSTEM_LAYERS.map((layer) => {
                  const selected = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      aria-pressed={selected}
                      className={`rounded-md border px-3 py-2 text-left transition-all ${
                        selected
                          ? 'border-[var(--text-primary)] bg-[var(--bg-surface)]'
                          : 'border-transparent bg-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 shrink-0"
                          style={{ backgroundColor: layer.color }}
                          aria-hidden="true"
                        />
                        <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
                          {layer.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-center font-mono-tech text-xs text-[var(--text-secondary)]">
                {activeLayer.index} · {activeLayer.label}: {activeLayer.tech}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="site-container mt-10 flex justify-center lg:mt-12">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={15} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
