import { Component, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import ArchitectureSculpture from './ArchitectureSculpture';
import { StaticArchitectureFallback } from './StaticArchitectureFallback';
import type { ThemeMode } from '../../hooks/useTheme';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

interface CanvasErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class CanvasErrorBoundary extends Component<CanvasErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ArchitectureOfCodeCanvasProps {
  theme: ThemeMode;
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
  scrollProgress: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export default function ArchitectureOfCodeCanvas({
  theme,
  activeLayerId,
  onSelectLayer,
  scrollProgress,
  reducedMotion,
}: ArchitectureOfCodeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inViewport, setInViewport] = useState(true);
  const { supported, lowPower } = useWebGLSupport();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = <StaticArchitectureFallback theme={theme} />;

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      {!supported ? (
        fallback
      ) : (
        <CanvasErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              shadows={!lowPower}
              dpr={lowPower ? [1, 1.25] : [1, 1.75]}
              frameloop={inViewport ? 'always' : 'demand'}
              camera={{ position: [0, 0.3, 5.4], fov: 40 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ArchitectureSculpture
                theme={theme}
                activeLayerId={activeLayerId}
                onSelectLayer={onSelectLayer}
                scrollProgress={scrollProgress}
                reducedMotion={reducedMotion}
                lowPower={lowPower}
              />
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
