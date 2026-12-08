import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export default function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  useDocumentMeta({
    title: isPrivacy
      ? 'Privacy Policy | Padi Harsha Vardhan'
      : 'Terms & Conditions | Padi Harsha Vardhan',
    canonicalPath: isPrivacy ? '/privacy' : '/terms',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [mode]);

  return (
    <section className="theme-surface bg-[var(--bg-primary)] py-16">
      <div className="site-container max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-display text-sm font-semibold text-[var(--text-primary)] no-underline hover:border-[var(--text-primary)]"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Portfolio
        </Link>

        <h1
          className="mt-8 font-display font-bold tracking-tight text-[var(--text-primary)]"
          style={{ fontSize: 'var(--text-section)', lineHeight: 1.08 }}
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">
          {PROFILE.fullName} · {PROFILE.portfolioUrl}
        </p>

        {isPrivacy ? (
          <div className="mt-10 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
            <p>
              This portfolio is a static frontend application. It does not operate a backend
              database, user accounts, or third-party advertising trackers.
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Local Browser Storage
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <code className="font-mono-tech text-xs">localStorage</code> key{' '}
                <code className="font-mono-tech text-xs">phv-theme</code> stores your selected Light
                or Dark theme locally.
              </li>
              <li>
                <code className="font-mono-tech text-xs">sessionStorage</code> key{' '}
                <code className="font-mono-tech text-xs">phv-intro-seen</code> ensures the opening
                animation plays once per browser session.
              </li>
            </ul>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Third-Party Hosting &amp; Fonts
            </h2>
            <p>
              Fonts are loaded via Google Fonts and the site is hosted on Vercel. Standard network
              request logs are governed by those providers&apos; platform policies. External links
              leave this site and follow their own policies.
            </p>
            <p>
              For questions, email{' '}
              <a href={`mailto:${PROFILE.email}`} className="font-semibold text-[var(--accent-primary)] underline">
                {PROFILE.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
            <p>
              This website presents the engineering portfolio, verified project archive, and resume
              of {PROFILE.fullName}.
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Project Demonstrations
            </h2>
            <p>
              Linked live demos and repositories span deployed full-stack apps, frontend
              prototypes, and in-progress concepts, each labeled with its verified status.
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Ownership &amp; Usage
            </h2>
            <p>
              Portfolio design, 3D scene code, and written case studies belong to{' '}
              {PROFILE.fullName} unless covered by licenses inside linked GitHub repositories.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
