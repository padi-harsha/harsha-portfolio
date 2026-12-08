import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import CinematicIntro from './components/intro/CinematicIntro';
import { shouldPlayIntro } from './utils/introSession';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/layout/CustomCursor';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

export function PortfolioAppContent() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState<boolean>(() => !shouldPlayIntro(reducedMotion));

  useLenis(!reducedMotion);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <CinematicIntro reducedMotion={reducedMotion} onComplete={handleIntroComplete} />
      <CustomCursor reducedMotion={reducedMotion} />

      <div className="flex min-h-screen flex-col">
        <Navbar theme={theme} onToggleTheme={toggleTheme} reducedMotion={reducedMotion} />

        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  theme={theme}
                  reducedMotion={reducedMotion}
                  introDone={introDone}
                />
              }
            />
            <Route
              path="/work/:slug"
              element={<CaseStudyPage reducedMotion={reducedMotion} />}
            />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioAppContent />
    </BrowserRouter>
  );
}
