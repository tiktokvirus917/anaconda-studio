import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, Film, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {extractTikTokVideoId, PortfolioProject} from '../data/portfolio';

interface ProjectLightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectLightboxModal({
  project,
  onClose,
}: ProjectLightboxModalProps) {
  const [embedBlocked, setEmbedBlocked] = useState(false);

  useEffect(() => {
    setEmbedBlocked(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const resolvedVideoId = project
    ? project.id || extractTikTokVideoId(project.tiktokUrl)
    : undefined;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md p-0 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 12}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto grid-cols-1 border-t sm:border border-white/15 bg-[#050505] lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#101010] text-white transition-colors hover:border-[#E50914] hover:text-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center justify-center bg-[#0a0a0a] px-4 pt-16 pb-6 sm:p-8 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10">
              {resolvedVideoId && !embedBlocked ? (
                <div className="relative w-full max-w-[280px] sm:max-w-[340px] max-h-[54svh] sm:max-h-none aspect-[9/16] overflow-hidden border border-white/10 bg-black">
                  <iframe
                    src={`https://www.tiktok.com/embed/v2/${resolvedVideoId}?lang=en-US`}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    onError={() => setEmbedBlocked(true)}
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-[4/3] overflow-hidden border border-white/10 bg-[#101010]">
                  {project.thumbnailUrl ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <Film className="h-10 w-10 text-[#E50914]" />
                      <p className="font-display text-lg font-medium text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#929292]">
                  <span className="uppercase tracking-[0.2em] text-[#E50914]">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>@anaconda.studio</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 sm:mt-4 sm:pr-8 font-display text-xl sm:text-3xl font-bold tracking-tight text-white text-balance"
                >
                  {project.title}
                </h3>

                {project.description && (
                  <p className="mt-3 sm:mt-5 text-sm leading-relaxed text-[#929292]">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="mt-6 sm:mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 sm:pt-6">
                <a
                  href={project.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#E50914] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#c80710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Watch on TikTok</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] items-center justify-center border border-white/15 bg-[#101010] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#929292] transition-colors hover:border-white/40 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
