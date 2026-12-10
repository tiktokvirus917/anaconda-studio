import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';
import {STUDIO_LOGO_SRC} from '../data/portfolio';

export function StudioIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-intro"
          initial={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          onClick={() => setVisible(false)}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] pointer-events-auto cursor-pointer select-none"
        >
          <div className="relative flex flex-col items-center justify-center">
            <div className="absolute h-56 w-56 rounded-full bg-[#E50914]/20 blur-[90px]" />
            <motion.img
              src={STUDIO_LOGO_SRC}
              alt="ANACONDA STUDIO"
              initial={{opacity: 0, scale: 0.92}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="relative h-28 w-28 sm:h-36 sm:w-36 object-contain mix-blend-lighten"
            />
            <motion.div
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <span className="font-display text-sm tracking-[0.38em] text-white font-semibold uppercase">
                ANACONDA STUDIO
              </span>
              <span className="h-[1px] w-12 bg-[#E50914]" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
