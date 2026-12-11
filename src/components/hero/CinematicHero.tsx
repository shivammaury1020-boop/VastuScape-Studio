import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { GENERATED_IMAGES } from '../../data/services';

export function CinematicHero() {
  return (
    <section
      aria-label="VastuScape Studio introduction"
      className="relative min-h-[100svh] w-full flex items-end bg-[#151515] text-[#FCFBF8] overflow-hidden"
    >
      {/* Full-bleed architectural photography with subtle reveal */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src={GENERATED_IMAGES.heroResidence}
          alt="Sunlit luxury contemporary residence living room with travertine hearth and walnut millwork"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim for WCAG AA text legibility across all luminance zones */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-[#151515]/42 to-[#151515]/35"
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-16 sm:pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-9"
          >
            <p className="text-[11px] sm:text-[13px] tracking-[0.18em] text-[#E6DDD0] mb-5">
              Architecture &amp; Interior Design · Delhi NCR
            </p>
            <h1 className="font-serif font-normal text-[clamp(2.5rem,5.6vw,4.75rem)] leading-[1.04] tracking-[-0.015em] text-[#FCFBF8] max-w-3xl">
              Spaces That Reflect{' '}
              <br />
              The Way You Live.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#EAE3D9] leading-relaxed max-w-xl font-normal">
              We create thoughtful, timeless interiors where architecture, functionality and
              aesthetics come together.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FCFBF8] text-[#151515] text-sm tracking-[0.04em] hover:bg-[#EAE3D9] transition-colors duration-200 whitespace-nowrap"
              >
                Explore Our Projects
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact#consultation"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#FCFBF8]/55 text-[#FCFBF8] text-sm tracking-[0.04em] hover:bg-[#FCFBF8]/10 hover:border-[#FCFBF8] transition-colors duration-200 whitespace-nowrap"
              >
                Discuss Your Project
              </Link>
            </div>
          </motion.div>

          {/* Subtle scroll indicator positioned cleanly above floating WhatsApp */}
          <div className="hidden lg:flex lg:col-span-3 justify-end mb-10">
            <a
              href="#studio-introduction"
              className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] text-[#E6DDD0]/85 hover:text-[#FCFBF8] transition-colors"
            >
              <span>Scroll to discover</span>
              <span className="w-9 h-9 border border-[#FCFBF8]/30 flex items-center justify-center group-hover:border-[#A58A66] transition-colors">
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
