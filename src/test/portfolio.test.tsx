import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PROJECTS, ROADMAP_PROJECTS } from '../data/projects';
import { PROFILE, RESUME_CONFIG } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { getInitialTheme } from '../hooks/useTheme';
import CinematicIntro from '../components/intro/CinematicIntro';
import Navbar from '../components/layout/Navbar';
import ProjectsShowcase from '../components/sections/ProjectsShowcase';
import SkillsEcosystem from '../components/sections/SkillsEcosystem';
import ResumeSection from '../components/sections/ResumeSection';
import ContactSection from '../components/sections/ContactSection';
import CaseStudyPage from '../pages/CaseStudyPage';
import NotFoundPage from '../pages/NotFoundPage';
import { shouldPlayIntro } from '../utils/introSession';

describe('Portfolio Upgrade White-Box & Component Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('includes all 22 active/archived projects and 6 roadmap items without duplicates', () => {
    expect(PROJECTS).toHaveLength(22);
    expect(ROADMAP_PROJECTS).toHaveLength(6);
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(22);
  });

  it('organizes technical skills into all 8 verified categories', () => {
    expect(SKILL_CATEGORIES).toHaveLength(8);
  });

  it('persists and reads theme preference and falls back to system preference', () => {
    expect(getInitialTheme()).toBe('light');
    window.localStorage.setItem('phv-theme', 'dark');
    expect(getInitialTheme()).toBe('dark');
    window.localStorage.setItem('phv-theme', 'light');
    expect(getInitialTheme()).toBe('light');
  });

  it('plays intro once per session and skips on reduced motion', () => {
    expect(shouldPlayIntro(false)).toBe(true);
    expect(shouldPlayIntro(true)).toBe(false);

    const onComplete = vi.fn();
    render(<CinematicIntro reducedMotion={false} onComplete={onComplete} />);
    const skipBtn = screen.getByRole('button', { name: /skip opening sequence/i });
    fireEvent.click(skipBtn);
    expect(window.sessionStorage.getItem('phv-intro-seen')).toBe('1');
  });

  it('supports search, category filter, and development status filter in project archive', () => {
    render(
      <MemoryRouter>
        <ProjectsShowcase reducedMotion />
      </MemoryRouter>
    );

    expect(screen.getByText(/Showing 22 of 22 projects/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Full-Stack' }));
    expect(screen.getByText(/Showing 5 of 22 projects in Full-Stack/i)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search projects by name, technology, or description/i);
    fireEvent.change(searchInput, { target: { value: 'Java' } });
    expect(screen.getByText(/Showing 1 of 22 projects in Full-Stack/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /reset filters/i }));
    expect(screen.getByText(/Showing 22 of 22 projects/i)).toBeInTheDocument();
  });

  it('omits unverified external links where deployments or repos are unavailable', () => {
    const liveQuiz = PROJECTS.find((p) => p.slug === 'livequiz');
    const smartDine = PROJECTS.find((p) => p.slug === 'smartdine');
    const pixShift = PROJECTS.find((p) => p.slug === 'pixshift');

    expect(liveQuiz?.liveUrl).toBe('https://livequiz-seven.vercel.app/');
    expect(liveQuiz?.repoUrl).toBeUndefined();
    expect(smartDine?.liveUrl).toBeUndefined();
    expect(smartDine?.repoUrl).toBeUndefined();
    expect(pixShift?.liveUrl).toBeUndefined();
    expect(pixShift?.repoUrl).toBe('https://github.com/padi-harsha/image-format-converter');
  });

  it('exposes verified same-origin PDF resume download and inline preview', () => {
    expect(RESUME_CONFIG.isAvailable).toBe(true);
    render(<ResumeSection />);

    const downloadLink = screen.getByRole('link', { name: /download resume/i });
    expect(downloadLink).toHaveAttribute('href', expect.stringContaining('resume/Padi_Harsha_Vardhan_Resume.pdf'));
    expect(downloadLink).toHaveAttribute('download', 'Padi_Harsha_Vardhan_Resume.pdf');

    const viewBtn = screen.getByRole('button', { name: /view resume/i });
    fireEvent.click(viewBtn);
    expect(screen.getByLabelText(/resume pdf preview/i)).toBeInTheDocument();
  });

  it('handles mobile navigation toggle and Escape key closing', () => {
    render(
      <MemoryRouter>
        <Navbar theme="light" onToggleTheme={() => {}} reducedMotion />
      </MemoryRouter>
    );

    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    fireEvent.click(menuBtn);
    expect(screen.getByRole('region', { name: /mobile navigation/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('region', { name: /mobile navigation/i })).not.toBeInTheDocument();
  });

  it('updates skills ecosystem node inspector on selection', () => {
    render(
      <MemoryRouter>
        <SkillsEcosystem />
      </MemoryRouter>
    );

    const socketBtn = screen.getByRole('button', { name: 'Socket.IO' });
    fireEvent.click(socketBtn);

    const inspector = screen.getByLabelText(/selected technology details and connections/i);
    expect(within(inspector).getByRole('heading', { name: 'Socket.IO' })).toBeInTheDocument();
    expect(within(inspector).getByRole('link', { name: /LiveQuiz/i })).toBeInTheDocument();
  });

  it('copies email to clipboard and announces feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(<ContactSection />);
    const copyBtn = screen.getByRole('button', { name: /copy email address/i });
    fireEvent.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    await waitFor(() => {
      expect(screen.getByText('Copied')).toBeInTheDocument();
    });
  });

  it('renders verified case study route and 404 fallback for unknown slug', () => {
    render(
      <MemoryRouter initialEntries={['/work/smartdine']}>
        <Routes>
          <Route path="/work/:slug" element={<CaseStudyPage reducedMotion />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'SmartDine' })).toBeInTheDocument();
    expect(screen.getByText(/13 MongoDB data models/i)).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/work/does-not-exist']}>
        <Routes>
          <Route path="/work/:slug" element={<CaseStudyPage reducedMotion />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /this page doesn't exist/i })).toBeInTheDocument();
  });
});
