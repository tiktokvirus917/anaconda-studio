import {motion, useReducedMotion} from 'motion/react';
import {STUDIO_MEDIA} from '../data/portfolio';

const STUDIO_VALUES = [
  {index: '01', label: 'Extensive creative experience'},
  {index: '02', label: 'Precision and attention to detail'},
  {index: '03', label: 'Fast, reliable communication'},
] as const;

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative bg-[#050505] pt-2 pb-16 sm:pt-4 sm:pb-24 md:pb-32">
      {/* Architectural Marquee Chapter Ribbon with BIG UPDATE */}
      <div className="overflow-hidden border-y border-white/10 bg-[#101010]/70 py-3">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {Array.from({length: 2}).map((_, groupIdx) => (
            <div
              key={groupIdx}
              className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#929292]"
            >
              <span className="text-white">BIG UPDATE</span>
              <span aria-hidden="true" className="text-[#E50914]">
                ·
              </span>
              <span>NEW YEAR. NEW VISION. NEW ANACONDA</span>
              <span aria-hidden="true" className="text-[#E50914]">
                ·
              </span>
              <span>ANACONDA STUDIO · 2027</span>
              <span aria-hidden="true" className="text-[#E50914]">
                ·
              </span>
              <span>CREATIVE PRODUCTION</span>
              <span aria-hidden="true" className="text-[#E50914]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 sm:mt-20 md:mt-28 max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Official Brand Evolution Manifesto */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914]">
              ANACONDA STUDIO
            </p>
            <h2 className="mt-3 sm:mt-4 font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              A NEW IDENTITY. A DIFFERENT VISION. A NEW CHAPTER.
            </h2>

            <div className="mt-6 sm:mt-8 max-w-2xl space-y-4 sm:space-y-5 text-[15px] sm:text-[17px] leading-[1.7] text-[#929292]">
              <p>
                ANACONDA STUDIO has never been just a name in the world of design
                and video editing. It has always been a creative space dedicated
                to bringing ideas to life and transforming them into distinctive
                visual experiences.
              </p>
              <p>
                Today, we announce an entirely new era through a{' '}
                <strong className="font-semibold text-white">
                  massive and comprehensive brand transformation (BIG BRAND UPDATE)
                </strong>{' '}
                — a milestone that reflects the studio&apos;s growth, ambition,
                and vision for the future.
              </p>
              <p>
                This transformation is much more than a new logo or a fresh color
                palette. It represents a complete evolution of the ANACONDA STUDIO
                identity, including its visual language, creative direction,
                presentation style, and the overall experience we aim to deliver.
              </p>
              <p>
                We begin this new chapter with a clearer vision, a stronger
                identity, and higher standards of professionalism, while staying
                true to our creative essence and passion for detail and quality.
              </p>
              <p>
                We believe every project deserves a distinctive vision, every
                detail makes a difference, and true creativity knows no
                boundaries.
              </p>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="font-display text-base font-bold uppercase tracking-[0.2em] text-white">
                ANACONDA STUDIO
              </p>
              <p className="mt-1.5 text-sm text-[#929292]">
                An evolving vision. A renewed identity. An ambition without
                limits.
              </p>
              <p className="mt-5 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#E50914]">
                NEW YEAR. NEW ANACONDA. · A NEW CHAPTER BEGINS.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Hyper-Realistic 3D Coiled Black Cobra & Core Values */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#050505]">
              <img
                src={STUDIO_MEDIA.cobraCoil}
                alt="ANACONDA STUDIO 3D black cobra visual"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-5">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  BIG BRAND UPDATE
                </span>
                <span className="font-mono text-xs text-[#929292] tabular-nums">
                  2027
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10">
              {STUDIO_VALUES.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline gap-5 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-xs text-[#E50914] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-medium text-white">
                    {item.label}
                  </h3>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
