import { useEffect } from 'react';

interface MetaOptions {
  title: string;
  description?: string;
  canonicalPath?: string;
}

const BASE_URL = 'https://harsha-portfolio-beta.vercel.app';

export function useDocumentMeta({ title, description, canonicalPath = '/' }: MetaOptions): void {
  useEffect(() => {
    document.title = title;

    if (description) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${BASE_URL}${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);
}
