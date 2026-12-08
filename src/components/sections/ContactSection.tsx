import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement('input');
        input.value = PROFILE.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-band bg-[#243B35] text-[#F1E9D2]"
    >
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#B7C9B1]/35 bg-[#1B2E29] px-3.5 py-1.5 text-sm font-medium text-[#B7C9B1]">
              <MapPin size={15} className="text-[#B86443]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <h2
              id="contact-heading"
              className="mt-5 font-display font-bold tracking-tight text-[#F1E9D2]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.05 }}
            >
              Let&apos;s build something{' '}
              <span className="font-editorial font-normal italic text-[#B7C9B1]">meaningful.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B7C9B1] sm:text-lg">
              Seeking entry-level software engineering roles and collaborative projects where I can
              contribute full-stack skills, learn rapidly, and ship dependable software.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
            <div className="flex flex-wrap items-stretch gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="magnetic"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F1E9D2] px-5 py-3.5 font-display text-sm font-semibold text-[#152521] no-underline transition-opacity hover:opacity-90"
              >
                <Mail size={16} aria-hidden="true" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B7C9B1]/45 bg-[#1B2E29] px-4 py-3.5 font-display text-sm font-semibold text-[#F1E9D2] transition-colors hover:border-[#F1E9D2]"
              >
                {copied ? (
                  <Check size={15} className="text-[#B7C9B1]" aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="sr-only" role="status" aria-live="polite">
              {copied ? `Copied ${PROFILE.email} to clipboard.` : ''}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B7C9B1]/35 bg-[#1B2E29] px-4 py-3 font-display text-sm font-semibold text-[#F1E9D2] no-underline transition-colors hover:border-[#F1E9D2]"
              >
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B7C9B1]/35 bg-[#1B2E29] px-4 py-3 font-display text-sm font-semibold text-[#F1E9D2] no-underline transition-colors hover:border-[#F1E9D2]"
              >
                LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
