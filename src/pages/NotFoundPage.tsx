import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: '404 — Page Not Found | Padi Harsha Vardhan',
    canonicalPath: '/404',
  });

  return (
    <section className="theme-surface arch-grid-bg flex min-h-[70vh] items-center bg-[var(--bg-primary)] py-20">
      <div className="site-container max-w-2xl">
        <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-warm)]">
          404 · Not Found
        </span>
        <h1
          className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
          style={{ fontSize: 'var(--text-section)', lineHeight: 1.05 }}
        >
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          The route you opened doesn&apos;t match a portfolio section or project case study.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
