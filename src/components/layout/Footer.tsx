import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, RESUME_CONFIG } from '../../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-[#B7C9B1]/20 bg-[#152521] py-14 text-[#F1E9D2]">
      <div className="site-container">
        <div className="grid gap-10 border-b border-[#B7C9B1]/20 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-11 items-center justify-center rounded-lg border border-[#6B8E7B] bg-[#243B35] font-display text-sm font-bold text-[#F1E9D2]">
                {PROFILE.monogram}
              </span>
              <div>
                <p className="font-display text-lg font-bold">{PROFILE.fullName}</p>
                <p className="text-sm text-[#B7C9B1]">{PROFILE.location}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B7C9B1]">
              Computer Science &amp; Engineering undergraduate building full-stack applications,
              REST APIs, and real-time digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="font-display text-sm font-bold text-[#F1E9D2]">Explore</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a href="/#about" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    About
                  </a>
                </li>
                <li>
                  <a href="/#work" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="/#skills" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="/#experience" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    Experience
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display text-sm font-bold text-[#F1E9D2]">Connect</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#B7C9B1] no-underline hover:text-[#F1E9D2]"
                  >
                    GitHub <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#B7C9B1] no-underline hover:text-[#F1E9D2]"
                  >
                    LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 text-[#B7C9B1] no-underline hover:text-[#F1E9D2]"
                  >
                    Email <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={RESUME_CONFIG.downloadHref}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-1.5 text-[#F1E9D2] no-underline hover:text-[#6B8E7B]"
                  >
                    <Download size={13} aria-hidden="true" />
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display text-sm font-bold text-[#F1E9D2]">Legal</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link to="/privacy" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-[#B7C9B1] no-underline hover:text-[#F1E9D2]">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-sm text-[#B7C9B1] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. Built with React, TypeScript &amp; Three.js.</p>
          <p>B.Tech CSE (2024–2028) · Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}
