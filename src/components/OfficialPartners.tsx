import {useEffect, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {OFFICIAL_PARTNERS, OfficialPartner} from '../data/portfolio';

function PartnerLogoCard({
  partner,
  order,
  isSpotlight,
  onActivate,
  onHoverChange,
}: {
  partner: OfficialPartner;
  order: number;
  isSpotlight: boolean;
  onActivate: () => void;
  onHoverChange: (hovered: boolean) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const active = hovered || isSpotlight;

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? {opacity: 1}
          : {opacity: 0, y: 24, scale: 0.96}
      }
      whileInView={{opacity: 1, y: 0, scale: 1}}
      whileHover={prefersReducedMotion ? undefined : {y: -4}}
      viewport={{once: true, amount: 0.2}}
      transition={{
        duration: 0.55,
        delay: prefersReducedMotion ? 0 : order * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={onActivate}
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverChange(false);
      }}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
      tabIndex={0}
      className={`group relative flex w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.7rem)] lg:w-auto flex-col overflow-hidden border bg-[#0A0A0A] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E50914] cursor-pointer ${
        active ? 'border-[#E50914]/60' : 'border-white/10'
      }`}
    >
      {/* Top animated crimson hairline bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#E50914] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'scale-x-100' : 'scale-x-0'
        }`}
      />

      {/* Ambient spotlight glow behind active tile */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#E50914]/15 via-transparent to-transparent transition-opacity duration-500 ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Calibrated logo frame preserving exact brand colors and proportions */}
      <div className="relative z-10 p-3 sm:p-4">
        <div
          className={`relative flex aspect-square w-full items-center justify-center overflow-hidden border border-white/10 p-4 sm:p-5 ${
            partner.surfaceTone === 'light' ? 'bg-white' : 'bg-black'
          }`}
        >
          <img
            src={partner.logoSrc}
            alt={partner.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              active && !prefersReducedMotion ? 'scale-[1.06]' : 'scale-100'
            }`}
          />
        </div>
      </div>

      {/* Clean unboxed typographic label row */}
      <div className="relative z-10 mt-auto flex items-center justify-between gap-2 border-t border-white/10 px-3.5 py-3 sm:px-4">
        <span className="truncate font-display text-xs sm:text-sm font-semibold tracking-wide text-white">
          {partner.name}
        </span>
        <span
          className={`shrink-0 font-mono text-[11px] tabular-nums transition-colors duration-300 ${
            active ? 'text-[#E50914]' : 'text-[#929292]'
          }`}
        >
          {partner.index}
        </span>
      </div>
    </motion.article>
  );
}

export function OfficialPartners() {
  const prefersReducedMotion = useReducedMotion();
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % OFFICIAL_PARTNERS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section
      id="partners"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#E50914]">
              Official Partners
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Trusted Studios &amp; Creative Partners
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#929292]">
            Official creative alliances collaborating with ANACONDA STUDIO on
            visual direction and production.
          </p>
        </div>

        {/* Staggered animated partner gallery — centered wrap on mobile/tablet, 5 cols on desktop */}
        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-4 lg:grid lg:grid-cols-5 lg:gap-5">
          {OFFICIAL_PARTNERS.map((partner, idx) => (
            <PartnerLogoCard
              key={partner.id}
              partner={partner}
              order={idx}
              isSpotlight={spotlightIndex === idx}
              onActivate={() => setSpotlightIndex(idx)}
              onHoverChange={setIsPaused}
            />
          ))}
        </div>
      </div>

      {/* Continuous kinetic marquee strip with pause-on-hover and gradient edge fades */}
      <div className="group/marquee relative mt-10 sm:mt-14 overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-4 sm:py-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#050505] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#050505] to-transparent"
        />
        <div className="animate-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1}
              className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {OFFICIAL_PARTNERS.map((partner) => (
                <div
                  key={`${partner.id}-${copyIndex}`}
                  className="flex shrink-0 items-center gap-3 sm:gap-4"
                >
                  <div
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center overflow-hidden border border-white/15 p-1 ${
                      partner.surfaceTone === 'light' ? 'bg-white' : 'bg-black'
                    }`}
                  >
                    <img
                      src={partner.logoSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#929292] whitespace-nowrap transition-colors group-hover/marquee:text-white">
                    {partner.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-2 text-xs text-[#E50914]/70"
                  >
                    /
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
