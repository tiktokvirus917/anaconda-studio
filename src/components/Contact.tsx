import {ArrowUpRight} from 'lucide-react';
import {
  OFFICIAL_TIKTOK_HANDLE,
  OFFICIAL_TIKTOK_URL,
  STUDIO_MEDIA,
  VERIFIED_CHANNELS,
} from '../data/portfolio';

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-16 sm:py-24 md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src={STUDIO_MEDIA.cobraGlide}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-40 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#E50914]">
              BIG UPDATE · 2027
            </p>
            <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance">
              NEW YEAR. NEW VISION. NEW ANACONDA.
            </h2>
          </div>

          <div className="border-t border-white/10 lg:col-span-5">
            <a
              href={OFFICIAL_TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:border-[#E50914]"
            >
              <div>
                <span className="block text-xs uppercase tracking-[0.18em] text-[#929292]">
                  Official TikTok
                </span>
                <span className="mt-1.5 block font-display text-xl font-semibold text-white group-hover:text-[#E50914] transition-colors">
                  {OFFICIAL_TIKTOK_HANDLE}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#929292] group-hover:text-white transition-colors" />
            </a>

            {VERIFIED_CHANNELS.instagramUrl && (
              <a
                href={VERIFIED_CHANNELS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:border-[#E50914]"
              >
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#929292]">
                    Instagram
                  </span>
                  <span className="mt-1.5 block font-display text-xl font-semibold text-white">
                    ANACONDA STUDIO
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#929292] group-hover:text-white transition-colors" />
              </a>
            )}

            {VERIFIED_CHANNELS.email && (
              <a
                href={`mailto:${VERIFIED_CHANNELS.email}`}
                className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:border-[#E50914]"
              >
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#929292]">
                    Email
                  </span>
                  <span className="mt-1.5 block font-display text-xl font-semibold text-white">
                    {VERIFIED_CHANNELS.email}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#929292] group-hover:text-white transition-colors" />
              </a>
            )}

            {VERIFIED_CHANNELS.whatsappUrl && (
              <a
                href={VERIFIED_CHANNELS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:border-[#E50914]"
              >
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#929292]">
                    WhatsApp
                  </span>
                  <span className="mt-1.5 block font-display text-xl font-semibold text-white">
                    Direct Line
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#929292] group-hover:text-white transition-colors" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
