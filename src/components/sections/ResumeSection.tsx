import { useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { RESUME_CONFIG } from '../../data/profile';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
    >
      <div className="site-container">
        <div
          className="theme-surface rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-7 sm:p-10"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
                Resume
              </span>
              <h2
                id="resume-heading"
                className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: 'var(--text-project)', lineHeight: 1.12 }}
              >
                Download or preview the complete PDF resume
              </h2>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                Text-selectable PDF generated directly from the latest resume document—ready for
                instant browser download or inline preview.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => setPreviewOpen((prev) => !prev)}
                aria-expanded={previewOpen}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <Eye size={15} aria-hidden="true" />
                {previewOpen ? 'Hide Preview' : 'View Resume'}
              </button>

              <a
                href={RESUME_CONFIG.downloadHref}
                download={RESUME_CONFIG.fileName}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          {previewOpen && (
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <FileText size={15} aria-hidden="true" />
                  {RESUME_CONFIG.fileName}
                </span>
                <a
                  href={RESUME_CONFIG.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display font-semibold text-[var(--accent-primary)] underline"
                >
                  Open PDF in new tab
                </a>
              </div>
              <object
                data={RESUME_CONFIG.pdfPath}
                type="application/pdf"
                aria-label="Resume PDF Preview"
                className="h-[560px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
              >
                <p className="p-6 text-sm text-[var(--text-secondary)]">
                  Inline PDF preview is unavailable in this browser.{' '}
                  <a href={RESUME_CONFIG.pdfPath} target="_blank" rel="noreferrer" className="underline">
                    Open the PDF directly
                  </a>
                  .
                </p>
              </object>
            </div>
          )}

          <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
            <div className="rounded-lg bg-[var(--bg-subtle)] p-4">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                Education
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                B.Tech CSE, MLRITM (2024–2028) · CGPA 8.8/10
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-subtle)] p-4">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-warm)]">
                Internship
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                AI Engineer Intern · Kodera Infotech (July 2026 – Present)
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-subtle)] p-4">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                Core Stack
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                React · TypeScript · Node.js · MongoDB · Socket.IO
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
