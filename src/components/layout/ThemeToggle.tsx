import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  reducedMotion: boolean;
}

export default function ThemeToggle({ theme, onToggle, reducedMotion }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      data-cursor="magnetic"
      className="theme-surface inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 font-display text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] sm:text-sm"
    >
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <motion.span
          key={theme}
          initial={reducedMotion ? false : { y: isDark ? -14 : 14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={15} className="text-[#F1E9D2]" aria-hidden="true" />
          ) : (
            <Sun size={15} className="text-[#B86443]" aria-hidden="true" />
          )}
        </motion.span>
      </span>
      <span className="hidden sm:inline">{isDark ? 'Forest' : 'Ivory'}</span>
    </button>
  );
}
