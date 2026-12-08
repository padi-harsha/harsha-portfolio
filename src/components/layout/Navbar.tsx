import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { NAV_ITEMS } from '../../data/navigation';
import { RESUME_CONFIG } from '../../data/profile';
import type { ThemeMode } from '../../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  reducedMotion: boolean;
}

export default function Navbar({ theme, onToggleTheme, reducedMotion }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname.startsWith('/work')) {
        setActiveSection('work');
      } else {
        setActiveSection('');
      }
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navigateToSection = (sectionId: string) => {
    setMenuOpen(false);
    if (isHomePage) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <header className="theme-surface sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="site-container flex h-[4.25rem] items-center justify-between gap-3">
        {/* PHV Monogram */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('home');
          }}
          aria-label="PHV — Padi Harsha Vardhan Home"
          data-cursor="magnetic"
          className="group flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] no-underline"
        >
          <span className="flex h-9 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[#243B35] font-display text-sm font-bold text-[#F1E9D2] transition-transform group-hover:scale-105">
            PHV
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-[var(--text-primary)] xl:inline">
            Harsha Vardhan
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-md px-2.5 py-2 font-display text-[13px] font-semibold no-underline transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-2.5 bottom-1 left-2.5 h-0.5 bg-[var(--accent-warm)] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} reducedMotion={reducedMotion} />

          <a
            href={RESUME_CONFIG.downloadHref}
            download={RESUME_CONFIG.fileName}
            data-cursor="magnetic"
            className="hidden items-center gap-1.5 rounded-lg bg-[var(--bg-contrast)] px-3.5 py-2 font-display text-xs font-semibold text-[var(--text-on-contrast)] no-underline transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="region"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden"
        >
          <div className="site-container flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-4 py-2.5 font-display text-base font-semibold no-underline ${
                    isActive
                      ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={RESUME_CONFIG.downloadHref}
              download={RESUME_CONFIG.fileName}
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-4 py-3 font-display text-base font-semibold text-[var(--text-on-contrast)] no-underline"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
