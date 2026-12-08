const INTRO_SESSION_KEY = 'phv-intro-seen';

export function shouldPlayIntro(reducedMotion: boolean): boolean {
  if (reducedMotion || typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}
