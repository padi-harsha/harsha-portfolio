import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  PROJECTS,
  ROADMAP_PROJECTS,
  type ProjectCategory,
  type ProjectDevelopmentStatus,
  type ProjectEntry,
} from '../../data/projects';
import {
  PixShiftInteractivePreview,
  SmartDineInteractivePreview,
} from './InteractiveProjectMockups';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsShowcaseProps {
  reducedMotion: boolean;
}

function BrowserStage3D({
  project,
  reducedMotion,
}: {
  project: ProjectEntry;
  reducedMotion: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !frameRef.current) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(1200px) rotateY(${relX * 7}deg) rotateX(${-relY * 5}deg) translateZ(6px)`;
  };

  const handleMouseLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform =
      'perspective(1200px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
  };

  const displayUrl = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.slug}.project.local`;

  const renderVisual = () => {
    if (project.screenshot) {
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
          <img
            src={project.screenshot}
            alt={project.screenshotAlt || `${project.name} application screenshot`}
            loading="lazy"
            width={1280}
            height={800}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      );
    }
    if (project.interactivePreviewType === 'smartdine') {
      return <SmartDineInteractivePreview />;
    }
    return <PixShiftInteractivePreview />;
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="preview"
      className="theme-surface group overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] transition-transform duration-300 ease-out"
      style={{
        boxShadow: 'var(--shadow-stage)',
        borderTopColor: project.accentColor,
        borderTopWidth: '4px',
      }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#B86443]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#6B8E7B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#243B35] dark:bg-[#B7C9B1]" />
        </div>
        <div className="max-w-[260px] truncate rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
          {displayUrl}
        </div>
        <span className="font-mono-tech text-xs font-medium text-[var(--text-muted)]">
          {project.status}
        </span>
      </div>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} live website in a new tab`}
          className="block no-underline"
        >
          {renderVisual()}
        </a>
      ) : (
        renderVisual()
      )}
    </div>
  );
}

export default function ProjectsShowcase({ reducedMotion }: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectDevelopmentStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);

  const filteredArchive = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus;
      const matchesQuery =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query)) ||
        (project.teamInfo?.toLowerCase().includes(query) ?? false);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedStatus]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.featured-project-block').forEach((block) => {
        gsap.fromTo(
          block,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: block, start: 'top 82%', once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const hasActiveFilters =
    selectedCategory !== 'All' || selectedStatus !== 'All' || searchQuery.trim() !== '';

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="site-container">
        {/* Featured Showcase Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
              Featured Projects
            </span>
            <h2
              id="work-heading"
              className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              Applications built with real-time logic and{' '}
              <span className="font-editorial font-normal italic text-[var(--accent-primary)]">
                structured architecture.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
            Live deployments, full-stack MERN + Socket.IO builds, and interactive frontend systems
            followed by the complete 22-project archive and 6-item roadmap.
          </p>
        </div>

        {/* Featured Alternating Showcases */}
        <div className="mt-14 space-y-16">
          {featuredProjects.map((project, index) => {
            const flipLayout = index % 2 === 1;
            return (
              <article
                key={project.slug}
                className="featured-project-block grid items-center gap-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className={`min-w-0 lg:col-span-7 ${flipLayout ? 'lg:order-2' : ''}`}>
                  <BrowserStage3D project={project} reducedMotion={reducedMotion} />
                </div>

                <div className={`min-w-0 lg:col-span-5 ${flipLayout ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-md px-3 py-1 font-display text-xs font-bold text-[#FAF7EF]"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {project.classification}
                    </span>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                      {project.status}
                    </span>
                  </div>

                  <h3
                    className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
                    style={{ fontSize: 'var(--text-project)', lineHeight: 1.12 }}
                  >
                    {project.indexLabel}. {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {project.teamInfo && (
                    <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
                      {project.teamInfo}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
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

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor="magnetic"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-contrast)] px-4 py-2.5 font-display text-sm font-semibold text-[var(--text-on-contrast)] no-underline transition-transform hover:-translate-y-0.5"
                    >
                      Case Study
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="magnetic"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 font-display text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--text-primary)]"
                      >
                        Live Demo
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="magnetic"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 font-display text-sm font-semibold text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                      >
                        GitHub
                        <Code2 size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Interactive Project Archive (01–22) */}
        <div id="project-archive" className="mt-24 border-t border-[var(--border-strong)] pt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
                Complete Project Archive
              </span>
              <h3
                className="mt-3 font-display font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: 'var(--text-project)', lineHeight: 1.12 }}
              >
                All {PROJECTS.length} Projects — Search, Category &amp; Status Filters
              </h3>
            </div>

            {/* Search & Status Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project or stack..."
                  aria-label="Search projects by name, technology, or description"
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] sm:w-64"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>

              <label className="flex items-center gap-2 text-sm">
                <span className="sr-only">Filter by development status</span>
                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as 'All' | ProjectDevelopmentStatus)
                  }
                  aria-label="Filter by development status"
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  {PROJECT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status === 'All' ? 'All Statuses' : status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 font-display text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--bg-contrast)] text-[var(--text-on-contrast)]'
                      : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStatus('All');
                  setSearchQuery('');
                }}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold text-[var(--accent-warm)] hover:border-[var(--accent-warm)]"
              >
                Reset Filters
              </button>
            )}
          </div>

          <p className="mt-4 text-sm font-medium text-[var(--text-muted)]" aria-live="polite">
            Showing {filteredArchive.length} of {PROJECTS.length} projects
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            {selectedStatus !== 'All' ? ` · Status: ${selectedStatus}` : ''}.
          </p>

          {/* Archive Cards Grid */}
          {filteredArchive.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
              <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                No projects match those filters
              </p>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Try clearing the search query or switching category/status filters.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArchive.map((project) => (
                <article
                  key={project.slug}
                  className="theme-surface flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    boxShadow: 'var(--shadow-card)',
                    borderTopColor: project.accentColor,
                    borderTopWidth: '3px',
                  }}
                >
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted)]">
                        {project.indexLabel} · {project.category}
                      </span>
                      <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                        {project.status}
                      </span>
                    </div>

                    {project.screenshot && (
                      <div className="mt-4 aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                        <img
                          src={project.screenshot}
                          alt={project.screenshotAlt || project.name}
                          loading="lazy"
                          width={1280}
                          height={800}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    )}

                    <h4 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                      {project.name}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--accent-primary)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    {project.teamInfo && (
                      <p className="mt-2 text-xs text-[var(--text-muted)]">{project.teamInfo}</p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-3.5 font-display text-sm font-semibold">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] no-underline hover:text-[var(--accent-primary)]"
                    >
                      Case Study <ArrowRight size={14} aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-primary)] no-underline hover:underline"
                      >
                        Live <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                      >
                        GitHub <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Planned & On-Hold Project Roadmap (23–28) */}
        <div
          id="project-roadmap"
          className="mt-20 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--accent-warm)]">
                <Compass size={17} aria-hidden="true" />
                <span>Future Exploration</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                Planned &amp; On-Hold Project Roadmap
              </h3>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Upcoming ideas and paused concepts tracked separately from completed or active builds.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_PROJECTS.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      #{item.number}
                    </span>
                    <span className="rounded-md border border-[var(--border-strong)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.name}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
