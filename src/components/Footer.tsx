import {ArrowUpRight} from 'lucide-react';
import {
  OFFICIAL_TIKTOK_HANDLE,
  OFFICIAL_TIKTOK_URL,
  STUDIO_LOGO_SRC,
} from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-10 sm:py-12 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8 px-4 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={STUDIO_LOGO_SRC}
            alt="ANACONDA STUDIO"
            className="h-10 w-10 object-contain mix-blend-lighten shrink-0"
          />
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white">
              ANACONDA STUDIO
            </p>
            <p className="mt-0.5 text-xs text-[#929292]">
              Creative Vision. Precise Execution.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-[#929292]"
        >
          <a href="#home" className="py-2 hover:text-white transition-colors">
            Home
          </a>
          <a href="#about" className="py-2 hover:text-white transition-colors">
            About
          </a>
          <a href="#work" className="py-2 hover:text-white transition-colors">
            Work
          </a>
          <a href="#services" className="py-2 hover:text-white transition-colors">
            Services
          </a>
          <a href="#partners" className="py-2 hover:text-white transition-colors">
            Partners
          </a>
          <a href="#contact" className="py-2 hover:text-white transition-colors">
            Contact
          </a>
          <a
            href={OFFICIAL_TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-2 text-white hover:text-[#E50914] transition-colors"
          >
            <span>TikTok {OFFICIAL_TIKTOK_HANDLE}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <p className="text-xs text-[#929292] tabular-nums">
          © {currentYear} ANACONDA STUDIO
        </p>
      </div>
    </footer>
  );
}
