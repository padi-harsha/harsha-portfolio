import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFoundPage from './NotFoundPage';
import {
  PixShiftInteractivePreview,
  SmartDineInteractivePreview,
} from '../components/sections/InteractiveProjectMockups';

interface CaseStudyPageProps {
  reducedMotion: boolean;
}

export default function CaseStudyPage({ reducedMotion }: CaseStudyPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useDocumentMeta({
    title: project
      ? `${project.name} — Case Study | Padi Harsha Vardhan`
      : 'Project Not Found | Padi Harsha Vardhan',
    description: project?.summary,
    canonicalPath: project ? `/work/${project.slug}` : '/404',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="theme-surface bg-[var(--bg-primary)] py-12 sm:py-16"
    >
      <div className="site-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-display text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back
            </button>
            <Link
              to="/#project-archive"
              className="font-display text-sm font-semibold text-[var(--text-secondary)] no-underline hover:text-[var(--accent-primary)]"
            >
              All Projects
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md px-3 py-1 font-display text-xs font-bold text-[#FAF7EF]"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.classification}
            </span>
            <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-primary)]">
              {project.status}
            </span>
          </div>
        </div>

        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-display text-base font-semibold text-[var(--accent-primary)]">
              {project.indexLabel} · {project.category} · {project.subtitle}
            </p>
            <h1
              className="mt-2 font-display font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.05 }}
            >
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
            {project.teamInfo && (
              <p className="mt-3 text-sm font-semibold text-[var(--text-muted)]">
                {project.teamInfo}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5"
              >
                Live Demo <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--text-primary)]"
              >
                GitHub <Code2 size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Visual Frame (when screenshot or interactive mockup exists) */}
        {(project.screenshot || project.interactivePreviewType) && (
          <div
            className="mt-10 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]"
            style={{
              boxShadow: 'var(--shadow-stage)',
              borderTopColor: project.accentColor,
              borderTopWidth: '4px',
            }}
          >
            {project.screenshot ? (
              <img
                src={project.screenshot}
                alt={project.screenshotAlt || `${project.name} interface screenshot`}
                width={1280}
                height={800}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            ) : project.interactivePreviewType === 'smartdine' ? (
              <SmartDineInteractivePreview />
            ) : (
              <PixShiftInteractivePreview />
            )}
          </div>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section aria-labelledby="cs-problem">
              <h2 id="cs-problem" className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Problem Statement
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section aria-labelledby="cs-solution">
              <h2 id="cs-solution" className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.solution}
              </p>
            </section>

            <section aria-labelledby="cs-implementation">
              <h2 id="cs-implementation" className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Role, Contribution &amp; Architecture
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.implementation}
              </p>
              <ul className="mt-5 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-base text-[var(--text-secondary)]">
                {project.caseStudy.architecture.map((layer) => (
                  <li key={layer} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0"
                      style={{ color: project.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cs-outcome">
              <h2 id="cs-outcome" className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Actual Project Outcome
              </h2>
              <p className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-6 text-base leading-relaxed text-[var(--text-primary)]">
                {project.caseStudy.outcome}
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Verified Features
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                {project.verifiedFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: project.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Role &amp; Status
              </h2>
              <p className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                {project.status}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.contributionScope}
              </p>
              {project.alternateLiveUrls && project.alternateLiveUrls.length > 0 && (
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                  Alternate deployment URL: {project.alternateLiveUrls.join(', ')}
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">Next Project</p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {nextProject.indexLabel}. {nextProject.name}
            </p>
          </div>
          <Link
            to={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-5 py-3 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5"
          >
            Read Case Study <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
