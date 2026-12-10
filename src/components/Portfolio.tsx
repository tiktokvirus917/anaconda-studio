import {motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight, Play} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  OFFICIAL_TIKTOK_HANDLE,
  OFFICIAL_TIKTOK_URL,
  PORTFOLIO_CATEGORIES,
  PortfolioFilter,
  PortfolioProject,
  STUDIO_LOGO_SRC,
} from '../data/portfolio';

interface PortfolioProps {
  projects: PortfolioProject[];
  totalVideoCount: number | null;
  loading: boolean;
  onSelectProject: (project: PortfolioProject) => void;
}

const INITIAL_VISIBLE_COUNT = 4;

export function Portfolio({
  projects,
  totalVideoCount,
  loading,
  onSelectProject,
}: PortfolioProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All');
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const availableCategories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return PORTFOLIO_CATEGORIES.filter(
      (cat) => cat === 'All' || present.has(cat)
    );
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter((item) => item.category === activeFilter);
  }, [projects, activeFilter]);

  const visibleProjects = useMemo(() => {
    if (showAll) {
      return filteredProjects;
    }
    return filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredProjects, showAll]);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE_COUNT;

  return (
    <section
      id="work"
      className="border-t border-white/10 bg-[#050505] py-16 sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Portfolio Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#E50914]">
              Selected Work
            </p>
            <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              Official TikTok Showcase.
            </h2>
          </div>

          <a
            href={OFFICIAL_TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 border border-white/20 bg-[#101010] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap shrink-0"
          >
            <span>{OFFICIAL_TIKTOK_HANDLE}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
          </a>
        </div>

        {/* Functional Category Filter Tabs */}
        {availableCategories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="-mx-4 px-4 sm:mx-0 sm:px-0 mt-8 sm:mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/10 pb-4"
          >
            {availableCategories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(category);
                    setShowAll(false);
                  }}
                  className={`min-h-[42px] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                    isActive
                      ? 'bg-[#E50914] text-white'
                      : 'bg-[#101010] text-[#929292] hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Loading State */}
        {loading && projects.length === 0 ? (
          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {[true, false, false, true].map((isWide, idx) => (
              <div
                key={idx}
                className={`${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } aspect-[16/10] border border-white/10 bg-[#101010] animate-pulse`}
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mt-8 sm:mt-12 flex flex-col items-start justify-between gap-6 border border-white/10 bg-[#101010] p-6 sm:p-8 sm:flex-row sm:items-center">
            <p className="font-display text-lg font-semibold text-white">
              Official productions are available on {OFFICIAL_TIKTOK_HANDLE}.
            </p>
            <a
              href={OFFICIAL_TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 bg-[#E50914] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#c80710] transition-colors whitespace-nowrap"
            >
              <span>Open TikTok</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          /* Individual Asymmetric Video Showcase Grid */
          <>
            <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
              {visibleProjects.map((project, index) => {
                // Alternating asymmetric rhythm: wide cinematic frames paired with compact editorial frames
                const pattern = index % 4;
                const isWide = pattern === 0 || pattern === 3;
                const colClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
                const aspectClass =
                  project.aspectRatio === '9:16' && !isWide
                    ? 'aspect-[4/3] sm:aspect-[4/5]'
                    : 'aspect-[16/10]';
                const imageFailed = failedImages[project.id];

                return (
                  <motion.article
                    key={project.id}
                    initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, margin: '-40px'}}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.05, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`${colClass} group relative flex flex-col overflow-hidden border border-white/10 bg-[#101010] transition-colors duration-200 hover:border-[#E50914]/75`}
                  >
                    {/* Thumbnail Stage (opens full-screen interactive player modal) */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Play ${project.title}`}
                      className="relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-[#0a0a0a] ${aspectClass}`}
                      >
                        {project.thumbnailUrl && !imageFailed ? (
                          <img
                            src={project.thumbnailUrl}
                            alt={project.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141414] via-[#0a0a0a] to-[#050505] p-6">
                            <img
                              src={STUDIO_LOGO_SRC}
                              alt=""
                              className="h-14 w-14 object-contain mix-blend-lighten opacity-60"
                            />
                          </div>
                        )}

                        {/* Contrast Scrim & Subtle Crimson Rim on Hover */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-black/20 to-transparent" />
                        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-tr from-[#E50914]/15 via-transparent to-transparent" />

                        {/* Play Trigger */}
                        <span className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center border border-white/25 bg-black/75 text-white transition-colors duration-150 group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                      </div>
                    </button>

                    {/* Card Footer: Category, Title & Direct Individual TikTok URL */}
                    <div className="flex flex-1 items-end justify-between gap-3 sm:gap-4 p-4 sm:p-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="min-w-0 flex-1 text-left focus-visible:outline-none py-1"
                      >
                        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#929292]">
                          <span className="uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#E50914] truncate">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{project.isVideo ? 'Video' : 'Visual'}</span>
                        </div>
                        <h3 className="mt-1.5 sm:mt-2 truncate font-display text-base sm:text-xl font-semibold tracking-tight text-white group-hover:text-white">
                          {project.title}
                        </h3>
                      </button>

                      <a
                        href={project.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on TikTok`}
                        title="Open original on TikTok"
                        className="inline-flex h-11 sm:h-10 items-center gap-1.5 border border-white/15 bg-[#050505] px-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#929292] transition-colors hover:border-[#E50914] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                      >
                        <span>TikTok</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {(hasMore || (totalVideoCount !== null && totalVideoCount > projects.length)) && (
              <div className="mt-8 sm:mt-10 flex flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-6 sm:pt-8 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#929292] tabular-nums">
                  Showing {visibleProjects.length} of {filteredProjects.length}{' '}
                  featured works
                  {totalVideoCount !== null
                    ? ` · ${totalVideoCount.toLocaleString('en-US')} total on TikTok`
                    : ''}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#E50914] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#c80710] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>
                        {showAll
                          ? 'Show Less'
                          : `Show All (${filteredProjects.length})`}
                      </span>
                    </button>
                  )}

                  {showAll && (
                    <a
                      href={OFFICIAL_TIKTOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/20 bg-[#101010] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap shrink-0"
                    >
                      <span>
                        Full Archive (
                        {totalVideoCount?.toLocaleString('en-US') || 'TikTok'})
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
