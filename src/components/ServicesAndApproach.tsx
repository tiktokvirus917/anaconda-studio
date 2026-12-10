import {motion, useReducedMotion} from 'motion/react';
import {SERVICES_LIST, STUDIO_PILLARS} from '../data/portfolio';

export function ServicesAndApproach() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <section
        id="services"
        className="border-t border-white/10 bg-[#050505] py-16 sm:py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#E50914]">
              Services
            </p>
            <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              Core capabilities.
            </h2>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-px bg-white/10 border border-white/10 md:grid-cols-2">
            {SERVICES_LIST.map((service, idx) => (
              <motion.article
                key={service.index}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between bg-[#101010] p-6 sm:p-10 transition-colors duration-200 hover:bg-[#141414]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#E50914] tabular-nums">
                    {service.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-8 bg-white/15 transition-all duration-200 group-hover:w-14 group-hover:bg-[#E50914]"
                  />
                </div>

                <div className="mt-8 sm:mt-10">
                  <h3 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#929292]">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101010]/40 py-16 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#E50914]">
              Why ANACONDA STUDIO
            </p>
            <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Standard of craft.
            </h2>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {STUDIO_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-6 sm:py-8 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#929292]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 sm:mt-4 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#929292]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
