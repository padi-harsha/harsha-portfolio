import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import {
  SKILL_CATEGORIES,
  SKILL_NODES,
  type SkillCategoryId,
  type SkillNode,
} from '../../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsEcosystem() {
  const [activeSkillId, setActiveSkillId] = useState<string>('react');
  const [expandedCategory, setExpandedCategory] = useState<SkillCategoryId | null>('frontend');
  const sectionRef = useRef<HTMLElement>(null);

  const activeSkill: SkillNode = useMemo(
    () => SKILL_NODES.find((s) => s.id === activeSkillId) ?? SKILL_NODES[0],
    [activeSkillId]
  );

  const activeCategoryMeta = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === activeSkill.category) ?? SKILL_CATEGORIES[0],
    [activeSkill]
  );

  const relatedProjects = useMemo(
    () => PROJECTS.filter((p) => activeSkill.relatedProjects.includes(p.slug)),
    [activeSkill]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-category-panel',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectSkill = (skill: SkillNode) => {
    setActiveSkillId(skill.id);
    setExpandedCategory(skill.category);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="section-band theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-display text-sm font-semibold text-[var(--accent-primary)]">
              Technical Skills
            </span>
            <h2
              id="skills-heading"
              className="mt-4 font-display font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              Eight disciplines across full-stack engineering and{' '}
              <span className="font-editorial font-normal italic text-[var(--accent-primary)]">
                core computer science.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
            Select or focus any skill to inspect how it connects across the architecture and which
            verified projects implement it—without arbitrary proficiency scores.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: 8 Structured Category Accordions / Interactive Matrix */}
          <div className="min-w-0 space-y-3.5 lg:col-span-8">
            {SKILL_CATEGORIES.map((category, idx) => {
              const skills = SKILL_NODES.filter((node) => node.category === category.id);
              const isHighlighted = activeSkill.category === category.id;
              const isExpanded = expandedCategory === category.id;
              const categoryProjects = PROJECTS.filter((proj) =>
                skills.some((s) => s.relatedProjects.includes(proj.slug))
              );

              return (
                <div
                  key={category.id}
                  className={`skill-category-panel theme-surface rounded-xl border transition-colors ${
                    isHighlighted
                      ? 'border-[var(--text-primary)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                  }`}
                  style={{
                    borderLeftColor: category.accentColor,
                    borderLeftWidth: '4px',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {category.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedCategory((prev) => (prev === category.id ? null : category.id))
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-display text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                    >
                      {isExpanded ? 'Hide Context' : `Applied (${categoryProjects.length})`}
                      {isExpanded ? (
                        <ChevronUp size={13} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 p-5">
                    {skills.map((skill) => {
                      const isSelected = activeSkill.id === skill.id;
                      const isConnected = activeSkill.connections.includes(skill.id);

                      return (
                        <button
                          key={skill.id}
                          type="button"
                          aria-label={skill.label}
                          aria-pressed={isSelected}
                          onMouseEnter={() => setActiveSkillId(skill.id)}
                          onFocus={() => setActiveSkillId(skill.id)}
                          onClick={() => handleSelectSkill(skill)}
                          className={`rounded-md border px-3.5 py-2 font-display text-sm font-semibold transition-all ${
                            isSelected
                              ? 'border-[var(--text-primary)] bg-[var(--bg-contrast)] text-[var(--text-on-contrast)]'
                              : isConnected
                                ? 'border-[var(--accent-secondary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {skill.label}
                        </button>
                      );
                    })}
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3.5">
                      <p className="text-sm text-[var(--text-secondary)]">{category.description}</p>
                      {categoryProjects.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                            Used in:
                          </span>
                          {categoryProjects.map((proj) => (
                            <Link
                              key={proj.slug}
                              to={`/work/${proj.slug}`}
                              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-display text-xs font-semibold text-[var(--text-primary)] no-underline hover:border-[var(--text-primary)]"
                            >
                              {proj.name}
                              <ArrowRight size={11} aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Interactive Connection & Project Inspector */}
          <aside
            aria-label="Selected technology details and connections"
            className="min-w-0 lg:col-span-4"
          >
            <div
              className="theme-surface sticky top-24 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-7"
              style={{
                boxShadow: 'var(--shadow-card)',
                borderTopColor: activeCategoryMeta.accentColor,
                borderTopWidth: '4px',
              }}
            >
              <span className="font-mono-tech text-xs font-medium text-[var(--accent-primary)]">
                {activeCategoryMeta.title}
              </span>
              <h4 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeSkill.label}
              </h4>

              {/* Architectural Connection SVG */}
              <div className="my-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                <svg
                  viewBox="0 0 320 140"
                  className="h-32 w-full"
                  role="img"
                  aria-label={`Connections from ${activeSkill.label} to ${activeSkill.connections.length} related technologies`}
                >
                  {activeSkill.connections.map((connId, idx) => {
                    const count = Math.max(activeSkill.connections.length, 1);
                    const y = 24 + ((idx + 0.5) * 92) / count;
                    return (
                      <g key={connId}>
                        <path
                          d={`M 118 70 C 160 70, 175 ${y}, 212 ${y}`}
                          fill="none"
                          stroke="var(--accent-secondary)"
                          strokeWidth="1.6"
                          strokeDasharray="4 3"
                        />
                        <circle cx="212" cy={y} r="3.5" fill="var(--accent-secondary)" />
                        <text
                          x="222"
                          y={y + 4}
                          fill="var(--text-primary)"
                          fontSize="11"
                          fontFamily="var(--font-mono)"
                        >
                          {SKILL_NODES.find((s) => s.id === connId)?.label ?? connId}
                        </text>
                      </g>
                    );
                  })}
                  <rect x="8" y="52" width="110" height="36" rx="6" fill="var(--bg-contrast)" />
                  <text
                    x="63"
                    y="74"
                    textAnchor="middle"
                    fill="var(--text-on-contrast)"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    {activeSkill.label.length > 13
                      ? `${activeSkill.label.slice(0, 12)}…`
                      : activeSkill.label}
                  </text>
                </svg>
              </div>

              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {activeSkill.summary}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                  Connected Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeSkill.connections.map((connId) => {
                    const node = SKILL_NODES.find((s) => s.id === connId);
                    if (!node) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => handleSelectSkill(node)}
                        className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 font-display text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                  Verified Projects
                </p>
                {relatedProjects.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-contrast)] px-3 py-1.5 font-display text-xs font-semibold text-[var(--text-on-contrast)] no-underline"
                      >
                        {project.name}
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Foundational coursework and systems problem solving.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
