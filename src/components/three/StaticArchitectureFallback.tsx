import type { ThemeMode } from '../../hooks/useTheme';

export function StaticArchitectureFallback({ theme }: { theme: ThemeMode }) {
  const cardBg = theme === 'dark' ? '#1B2E29' : '#FAF7EF';
  const strokeInk = theme === 'dark' ? '#F1E9D2' : '#243B35';

  return (
    <div className="relative flex h-full w-full items-center justify-center p-6" aria-hidden="true">
      <svg viewBox="0 0 420 380" className="h-full max-h-[380px] w-full max-w-[420px]" fill="none">
        <rect x="60" y="54" width="300" height="58" rx="8" fill={cardBg} stroke="#6B8E7B" strokeWidth="2.2" />
        <rect x="78" y="75" width="12" height="16" fill="#6B8E7B" />
        <text x="106" y="88" fill={strokeInk} fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          01 · Interface Layer
        </text>

        <rect x="60" y="132" width="300" height="58" rx="8" fill={cardBg} stroke="#B86443" strokeWidth="2.2" />
        <rect x="78" y="153" width="12" height="16" fill="#B86443" />
        <text x="106" y="166" fill={strokeInk} fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          02 · Real-Time Stream
        </text>

        <rect x="60" y="210" width="300" height="58" rx="8" fill={cardBg} stroke="#243B35" strokeWidth="2.2" />
        <rect x="78" y="231" width="12" height="16" fill="#6B8E7B" />
        <text x="106" y="244" fill={strokeInk} fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          03 · API &amp; Auth Core
        </text>

        <rect x="60" y="288" width="300" height="58" rx="8" fill={cardBg} stroke="#B7C9B1" strokeWidth="2.2" />
        <rect x="78" y="309" width="12" height="16" fill="#B7C9B1" />
        <text x="106" y="322" fill={strokeInk} fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          04 · Data Persistence
        </text>

        <line x1="210" y1="112" x2="210" y2="132" stroke="#6B8E7B" strokeWidth="2" />
        <line x1="210" y1="190" x2="210" y2="210" stroke="#B86443" strokeWidth="2" />
        <line x1="210" y1="268" x2="210" y2="288" stroke="#6B8E7B" strokeWidth="2" />
      </svg>
    </div>
  );
}
