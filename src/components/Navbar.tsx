import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  OFFICIAL_TIKTOK_HANDLE,
  OFFICIAL_TIKTOK_URL,
  STUDIO_LOGO_SRC,
} from '../data/portfolio';

const NAV_ITEMS = [
  {id: 'home', label: 'Home', href: '#home'},
  {id: 'about', label: 'About', href: '#about'},
  {id: 'work', label: 'Work', href: '#work'},
  {id: 'services', label: 'Services', href: '#services'},
  {id: 'contact', label: 'Contact', href: '#contact'},
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -55% 0px', threshold: 0.01}
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#050505]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 sm:h-16 md:h-20 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-sm py-1"
            aria-label="ANACONDA STUDIO Home"
          >
            <img
              src={STUDIO_LOGO_SRC}
              alt="ANACONDA STUDIO"
              className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 object-contain mix-blend-lighten shrink-0"
            />
            <span className="font-display text-xs sm:text-sm md:text-base font-semibold tracking-[0.16em] sm:tracking-[0.22em] text-white uppercase">
              ANACONDA STUDIO
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                    isActive ? 'text-white' : 'text-[#929292] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E50914]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={OFFICIAL_TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 border border-white/20 bg-[#101010]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:border-[#E50914] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <span>TikTok</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center text-white border border-white/15 bg-[#101010] hover:border-[#E50914] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050505] pt-24 pb-10 px-6 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{opacity: 0, x: -12}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.2, delay: idx * 0.04}}
                    className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-[#929292] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-[2px] w-6 bg-[#E50914]" />}
                  </motion.a>
                );
              })}
            </nav>

            <a
              href={OFFICIAL_TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white border border-white/20 bg-[#101010] hover:border-[#E50914] transition-colors"
            >
              <span>TikTok · {OFFICIAL_TIKTOK_HANDLE}</span>
              <ArrowUpRight className="h-4 w-4 text-[#E50914]" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
