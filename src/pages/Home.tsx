import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { CinematicHero } from '../components/hero/CinematicHero';
import { ServicesPreview } from '../components/services/ServicesPreview';
import { PortfolioGrid } from '../components/portfolio/PortfolioGrid';
import { StudioImage } from '../components/layout/StudioImage';
import {
  filterProjectsByCategory,
  INSTAGRAM_GALLERY,
  PROJECTS,
} from '../data/projects';
import { GENERATED_IMAGES } from '../data/services';
import {
  PROCESS_STEPS,
  STUDIO_CONFIG,
  WHY_CHOOSE_US_PILLARS,
} from '../data/studioConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectCategory } from '../types/studio';
import { buildWhatsAppUrl } from '../utils/validation';

const PHILOSOPHY_POINTS = [
  {
    title: 'Functionality',
    detail: 'Intuitive movement, thoughtful storage, and ergonomics resolved before aesthetics.',
  },
  {
    title: 'Spatial Harmony',
    detail: 'Balanced proportions, clear sightlines, and Vastu-conscious directional poise.',
  },
  {
    title: 'Material Selection',
    detail: 'Honest natural stone, warm timber, lime plaster, and muted bronze that age gracefully.',
  },
  {
    title: 'Natural Lighting',
    detail: 'Choreographing daylight, shadow play, and warm low-glare evening illumination.',
  },
  {
    title: 'Personalization',
    detail: 'Interiors shaped around the rituals, art, and character of the people who inhabit them.',
  },
  {
    title: 'Timeless Design',
    detail: 'Quiet architectural restraint designed to feel relevant and calm decades from now.',
  },
] as const;

export function Home() {
  useDocumentMeta({
    title: 'VastuScape Studio — Architecture & Interior Design in Delhi NCR',
    description:
      'VastuScape Studio creates thoughtful, timeless residential architecture, bespoke modular kitchens, living rooms, bedrooms, and commercial interiors in Delhi NCR.',
    ogImage: GENERATED_IMAGES.heroResidence,
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const visibleProjects = filterProjectsByCategory(PROJECTS, activeCategory);

  return (
    <div>
      {/* SECTION 2 — CINEMATIC HERO */}
      <CinematicHero />

      {/* SECTION 3 — STUDIO INTRODUCTION */}
      <section
        id="studio-introduction"
        className="py-20 sm:py-28 lg:py-36 bg-[#F5F2EC] border-b border-[#20201E]/10"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <StudioImage
                src={GENERATED_IMAGES.livingLounge}
                alt="Architectural interior corner with bouclé armchair, honed travertine table, and walnut timber louvers"
                containerClassName="aspect-[4/5] w-full"
                fallbackLabel="VastuScape Studio"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:pl-6"
            >
              <p className="text-xs tracking-[0.2em] text-[#858078]">THE STUDIO</p>
              <h2 className="mt-4 font-serif font-normal text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#151515]">
                Designing Spaces.{' '}
                <br />
                Creating Experiences.
              </h2>
              <div className="mt-8 space-y-5 text-[15px] sm:text-base text-[#4D4A45] leading-[1.75] max-w-xl">
                <p>
                  At VastuScape Studio, we approach every home and commercial space as an exercise
                  in architectural calm. Rather than layering fleeting decor onto generic layouts, we
                  begin with proportion, natural light, circulation, and honest materiality.
                </p>
                <p>
                  From intimate residential interiors and bespoke modular kitchens to contemporary
                  architecture and executive workspaces across {STUDIO_CONFIG.regionDisplay}, each
                  commission is crafted with patience, technical rigor, and deep respect for the way
                  you live.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#20201E]/12 flex flex-wrap items-center justify-between gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm tracking-[0.06em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors"
                >
                  Explore About Us
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="text-xs tracking-[0.14em] text-[#858078]">
                  Architecture · Interiors · Turnkey Detail
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SERVICES */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] text-[#858078]">CAPABILITIES</p>
              <h2 className="mt-3 font-serif font-normal text-4xl sm:text-5xl text-[#151515] leading-[1.1]">
                Comprehensive Architecture &amp; Interior Disciplines
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm tracking-[0.06em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors whitespace-nowrap"
            >
              View All Services
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ServicesPreview />
        </div>
      </section>

      {/* SECTION 5 — FEATURED PROJECTS */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EC] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] text-[#858078]">PORTFOLIO</p>
              <h2 className="mt-3 font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] text-[#151515] leading-[1.08]">
                Selected Works
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#57544E] leading-relaxed max-w-xl">
                Curated spatial studies across residential interiors, bespoke modular kitchens,
                restful bedrooms, commercial studios, and contemporary architecture.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm tracking-[0.06em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors whitespace-nowrap"
            >
              Explore Full Portfolio
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <PortfolioGrid
            projects={visibleProjects}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>
      </section>

      {/* SECTION 6 — DESIGN PHILOSOPHY */}
      <section className="py-20 sm:py-28 lg:py-36 bg-[#151515] text-[#F5F2EC]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs tracking-[0.2em] text-[#A58A66]">DESIGN PHILOSOPHY</p>
              <h2 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#FCFBF8]">
                Good Design Is Felt,{' '}
                <br />
                Not Just Seen.
              </h2>
              <p className="text-[15px] text-[#CFC7BC] leading-[1.75]">
                The measure of an interior is never how loudly it announces itself in a photograph,
                but how effortlessly it holds silence, daylight, conversation, and everyday life
                years after handover.
              </p>

              <div className="pt-4">
                <StudioImage
                  src={GENERATED_IMAGES.masterBedroom}
                  alt="Warm minimalist master bedroom bathed in diffused afternoon daylight"
                  containerClassName="aspect-[4/3] w-full"
                  fallbackLabel="Material Serenity"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6 space-y-10">
              <StudioImage
                src={GENERATED_IMAGES.modernVilla}
                alt="Contemporary cantilevered sandstone and concrete villa glowing at twilight"
                containerClassName="aspect-[16/9] w-full"
                fallbackLabel="Architectural Poise"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-2">
                {PHILOSOPHY_POINTS.map((point, index) => (
                  <div
                    key={point.title}
                    className="border-t border-[#FCFBF8]/15 pt-5"
                  >
                    <p className="text-xs tracking-[0.14em] text-[#A58A66] tabular-nums">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#FCFBF8]">{point.title}</h3>
                    <p className="mt-2 text-sm text-[#B9AA98] leading-relaxed">{point.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHY CHOOSE US */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14 lg:mb-16">
            <p className="text-xs tracking-[0.2em] text-[#858078]">THE VASTUSCAPE APPROACH</p>
            <h2 className="mt-3 font-serif font-normal text-4xl sm:text-5xl text-[#151515] leading-[1.1]">
              Crafted With Discipline, Clarity, and Quiet Restraint
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WHY_CHOOSE_US_PILLARS.map((pillar) => (
              <div key={pillar.index} className="border-t border-[#20201E]/14 pt-6">
                <p className="text-xs tracking-[0.14em] text-[#A58A66] tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="mt-3 font-serif text-2xl sm:text-[26px] text-[#151515]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#57544E] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — DESIGN PROCESS */}
      <section
        id="process"
        className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EC] border-b border-[#20201E]/10 scroll-mt-20"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs tracking-[0.2em] text-[#858078]">HOW WE WORK</p>
              <h2 className="mt-3 font-serif font-normal text-4xl sm:text-5xl text-[#151515] leading-[1.08]">
                A Measured Six-Stage Process
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#57544E] leading-relaxed">
                Every commission moves through clear creative and technical milestones—so you always
                know what is being decided, drawn, and crafted next.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact#consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-[0.04em] hover:bg-[#2E2D2A] transition-colors whitespace-nowrap"
                >
                  Begin Step 01 — Consultation
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-8 divide-y divide-[#20201E]/12 border-t border-b border-[#20201E]/12">
              {PROCESS_STEPS.map((item) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-serif text-3xl sm:text-4xl text-[#A58A66] tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#151515]">{item.title}</h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#57544E] leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-4 text-xs tracking-[0.1em] text-[#858078]">
                      Deliverable · {item.deliverable}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 9 — DESIGN STATEMENT (HONEST ALTERNATIVE TO FABRICATED TESTIMONIALS) */}
      <section className="py-20 sm:py-28 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs tracking-[0.2em] text-[#858078]">CLIENT TRUST &amp; DISCRETION</p>
          <blockquote className="mt-6 font-serif italic font-normal text-3xl sm:text-4xl lg:text-[44px] leading-[1.24] text-[#151515]">
            “Architecture is a quiet pact of trust—we measure our work by the lasting serenity of
            the homes our clients live in, never by invented claims.”
          </blockquote>
          <p className="mt-6 text-sm text-[#6E6961] max-w-xl mx-auto leading-relaxed">
            VastuScape Studio publishes client testimonials only with explicit written client
            approval. Verified client perspectives and commissioned walkthroughs are shared directly
            during private studio consultations.
          </p>
        </div>
      </section>

      {/* SECTION 10 — INSTAGRAM GALLERY */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EC] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">STUDIO JOURNAL</p>
              <h2 className="mt-3 font-serif font-normal text-3xl sm:text-5xl text-[#151515]">
                Follow {STUDIO_CONFIG.instagramHandle}
              </h2>
            </div>
            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm tracking-[0.06em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Visit Instagram Profile
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_GALLERY.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.projectSlug}`}
                className="group block overflow-hidden bg-[#E7E1D7]"
                aria-label={`${item.caption} — View project study`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#151515]/0 group-hover:bg-[#151515]/45 transition-colors duration-300 flex items-end p-4">
                    <span className="text-xs text-[#FCFBF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.caption}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="py-24 sm:py-32 bg-[#20201E] text-[#FCFBF8]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.2em] text-[#A58A66]">START A CONVERSATION</p>
            <h2 className="mt-4 font-serif font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#FCFBF8]">
              Let&apos;s Create Something Beautiful.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#D9D2C7] leading-relaxed max-w-xl">
              Have a space in mind? Let&apos;s discuss how we can transform it.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact#consultation"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#FCFBF8] text-[#151515] text-sm tracking-[0.04em] hover:bg-[#EAE3D9] transition-colors whitespace-nowrap"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#FCFBF8]/35 text-[#FCFBF8] text-sm tracking-[0.04em] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap"
              >
                WhatsApp Us
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
