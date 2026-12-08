import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ThemeMode } from '../hooks/useTheme';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ProjectsShowcase from '../components/sections/ProjectsShowcase';
import SkillsEcosystem from '../components/sections/SkillsEcosystem';
import ExperienceSection from '../components/sections/ExperienceSection';
import EducationSection from '../components/sections/EducationSection';
import CredentialsSection from '../components/sections/CredentialsSection';
import ResumeSection from '../components/sections/ResumeSection';
import ContactSection from '../components/sections/ContactSection';

interface HomePageProps {
  theme: ThemeMode;
  reducedMotion: boolean;
  introDone: boolean;
}

export default function HomePage({ theme, reducedMotion, introDone }: HomePageProps) {
  const location = useLocation();

  useDocumentMeta({
    title: 'Padi Harsha Vardhan | Full-Stack Developer Portfolio',
    description:
      'Portfolio of Padi Harsha Vardhan — Computer Science & Engineering undergraduate in Hyderabad building full-stack web applications, REST APIs, and real-time interactive digital experiences.',
    canonicalPath: '/',
  });

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash, reducedMotion]);

  return (
    <>
      <HeroSection theme={theme} reducedMotion={reducedMotion} introDone={introDone} />
      <AboutSection reducedMotion={reducedMotion} />
      <ProjectsShowcase reducedMotion={reducedMotion} />
      <SkillsEcosystem />
      <ExperienceSection reducedMotion={reducedMotion} />
      <EducationSection reducedMotion={reducedMotion} />
      <CredentialsSection reducedMotion={reducedMotion} />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
