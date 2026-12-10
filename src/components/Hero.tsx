import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {MouseEvent, useEffect, useRef, useState} from 'react';
import {
  formatCompactCount,
  HERO_VIDEO_SRC,
  OFFICIAL_TIKTOK_HANDLE,
  OFFICIAL_TIKTOK_URL,
  STUDIO_MEDIA,
  TikTokProfileData,
} from '../data/portfolio';

interface HeroProps {
  profile: TikTokProfileData;
}

export function Hero({profile}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, {stiffness: 55, damping: 22});
  const smoothY = useSpring(mouseY, {stiffness: 55, damping: 22});

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2, -2]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scrollYShift = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [prefersReducedMotion]);

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-20 pb-6 sm:pt-28 sm:pb-10 md:pt-36 md:pb-12"
    >
      {/* Full-Bleed Official Cinematic Intro Video Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden [perspective:1200px]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: scrollYShift,
                  scale: scrollScale,
                  x: translateX,
                  rotateX,
                  rotateY,
                }
          }
          className="h-full w-full will-change-transform"
        >
          {!videoFailed && !prefersReducedMotion ? (
            <video
              ref={videoRef}
              src={HERO_VIDEO_SRC}
              poster={STUDIO_MEDIA.cobraHero}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover object-[50%_28%] md:object-center opacity-95"
            />
          ) : (
            <img
              src={STUDIO_MEDIA.cobraHero}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-85 mix-blend-lighten"
            />
          )}
        </motion.div>

        {/* Mobile bottom-heavy scrim + Desktop left-heavy scrim for unobstructed cobra/emblem */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/40 md:bg-gradient-to-r md:from-[#050505]/95 md:via-[#050505]/45 md:to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/65" />
      </div>

      {/* Subtle Crimson Rim Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 z-0 h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] rounded-full bg-[#E50914]/15 blur-[130px] animate-ambient-red"
      />

      {/* Main Hero Stage (Anchored cleanly at bottom on phones so top video eyes/cobra shine) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end pb-6 pt-36 sm:pt-20 md:justify-center md:pb-0 px-4 sm:px-8">
        <div className="max-w-xl">
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="mb-3.5 sm:mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] sm:tracking-[0.26em]"
          >
            <span className="text-[#E50914] font-semibold">BIG UPDATE</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-[#929292]">ANACONDA STUDIO · 2027</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="font-display text-[2.25rem] sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-bold tracking-[-0.03em] leading-[1.0] text-white text-balance"
          >
            NEW YEAR.
            <br />
            NEW VISION.
            <br />
            NEW ANACONDA.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="mt-4 sm:mt-5 text-[11px] sm:text-sm font-medium uppercase tracking-[0.2em] sm:tracking-[0.24em] text-white/75"
          >
            WE CREATE. YOU STAND OUT.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6 sm:mt-9 flex items-center"
          >
            <a
              href="#work"
              className="group inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-3 bg-[#E50914] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-150 hover:bg-[#c80710] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Mobile-symmetric 3-column metrics + 44px touch video controls */}
      <div className="relative z-10 mx-auto mt-4 sm:mt-10 w-full max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-5 border-t border-white/10 pt-5 sm:pt-6 md:flex-row md:items-center md:justify-between">
          <div className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3 text-xs text-[#929292]">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
              <span className="font-mono text-sm sm:text-base font-medium text-white tabular-nums">
                {formatCompactCount(profile.followerCount)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                Followers
              </span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              /
            </span>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
              <span className="font-mono text-sm sm:text-base font-medium text-white tabular-nums">
                {formatCompactCount(profile.heartCount)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                Likes
              </span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              /
            </span>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
              <span className="font-mono text-sm sm:text-base font-medium text-white tabular-nums">
                {profile.videoCount !== null
                  ? profile.videoCount.toLocaleString('en-US')
                  : '—'}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                Works
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {!videoFailed && !prefersReducedMotion && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                  className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center border border-white/15 bg-[#101010]/85 text-[#929292] hover:border-[#E50914] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  ) : (
                    <Play className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                  className="inline-flex h-11 sm:h-9 items-center gap-1.5 border border-white/15 bg-[#101010]/85 px-3.5 sm:px-3 text-xs uppercase tracking-[0.14em] text-[#929292] hover:border-[#E50914] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  ) : (
                    <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-[#E50914]" />
                  )}
                  <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
                </button>
              </div>
            )}

            <a
              href={OFFICIAL_TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 pl-2 text-xs font-medium uppercase tracking-[0.16em] text-white hover:text-[#E50914] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <span>{OFFICIAL_TIKTOK_HANDLE}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
