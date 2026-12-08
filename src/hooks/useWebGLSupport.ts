import { useEffect, useState } from 'react';

export interface WebGLCapabilities {
  supported: boolean;
  lowPower: boolean;
}

export function detectWebGL(): WebGLCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, lowPower: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, lowPower: true };
    }
    const cores = navigator.hardwareConcurrency || 4;
    const isNarrow = window.innerWidth < 768;
    return {
      supported: true,
      lowPower: cores <= 4 || isNarrow,
    };
  } catch {
    return { supported: false, lowPower: true };
  }
}

export function useWebGLSupport(): WebGLCapabilities {
  const [capabilities, setCapabilities] = useState<WebGLCapabilities>({
    supported: true,
    lowPower: false,
  });

  useEffect(() => {
    setCapabilities(detectWebGL());
  }, []);

  return capabilities;
}
