import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { StudioImage } from '../components/layout/StudioImage';
import { GENERATED_IMAGES, SERVICES } from '../data/services';
import { STUDIO_CONFIG } from '../data/studioConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl } from '../utils/validation';

const DESIGN_PRINCIPLES = [
  {
    index: '01',
    title: 'Proportion Before Ornament',
    body: 'When ceiling heights, window alignments, and furniture clearances are right, rooms feel serene without needing visual excess.',
  },
  {
    index: '02',
    title: 'Material Honesty',
    body: 'We favor tactile natural stone, matte lime plasters, fluted hardwoods, woven textiles, and muted metals that develop quiet patina over time.',
  },
  {
    index: '03',
    title: 'Daylight & Microclimate',
    body: 'Every layout responds to orientation, solar glare, cross-ventilation, and evening warm-dimming atmospheres tailored to Indian living.',
  },
  {
    index: '04',
    title: 'Spatial & Vastu Harmony',
    body: 'We thoughtfully integrate directional balance and calm spatial flow into modern architectural layouts without compromising contemporary form.',
  },
] as const;

export function About() {
  useDocumentMeta({
    title: 'About VastuScape Studio — Architecture & Interior Design',
    description:
      'Discover VastuScape Studio’s design philosophy, architectural approach, and spatial principles for contemporary residences and commercial spaces in Delhi NCR.',
    ogImage: GENERATED_IMAGES.modernVilla,
  });

  return (
    <div className="pt-24 lg:pt-32">
      {/* Studio Introduction */}
      <section className="pb-20 lg:pb-28 border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.2em] text-[#858078]">ABOUT VASTUSCAPE STUDIO</p>
            <h1 className="mt-4 font-serif font-normal text-4xl sm:text-6xl leading-[1.06] text-[#151515]">
              Thoughtful Architecture &amp; Timeless Interiors Rooted in How You Live.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#57544E] leading-relaxed">
              VastuScape Studio is a contemporary architecture and interior design practice serving
              homeowners and businesses across {STUDIO_CONFIG.regionDisplay}. Our work sits at the
              intersection of architectural discipline, warm tactile materiality, and effortless
              daily utility.
            </p>
          </div>

          <div className="mt-12 lg:mt-16">
            <StudioImage
              src={GENERATED_IMAGES.modernVilla}
              alt="Contemporary luxury sandstone and concrete architectural residence at twilight"
              containerClassName="aspect-[16/9] w-full"
              priority
              fallbackLabel="VastuScape Studio Architecture"
            />
          </div>
        </div>
      </section>

      {/* Philosophy & Architectural Approach */}
      <section className="py-20 lg:py-32 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.2em] text-[#858078]">APPROACH TO ARCHITECTURE</p>
              <h2 className="font-serif font-normal text-3xl sm:text-5xl text-[#151515] leading-[1.1]">
                Every Line Serves Light, Movement, and Quiet Permanence.
              </h2>
              <div className="space-y-5 text-[15px] text-[#57544E] leading-[1.8]">
                <p>
                  We believe luxury is never loud. True luxury is the calm of a living room where
                  afternoon sunlight settles softly across honed travertine, the ergonomic precision
                  of a bespoke kitchen crafted around daily cooking, and the quiet order of
                  concealed joinery.
                </p>
                <p>
                  Whether shaping an independent residence from first architectural massing or
                  transforming a bare-shell apartment into a deeply personal home, we resolve
                  structural clarity, lighting layers, and custom millwork as one coherent language.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <StudioImage
                src={GENERATED_IMAGES.livingLounge}
                alt="Minimalist luxury lounge featuring slatted walnut partition and natural light shadows"
                containerClassName="aspect-[4/5] w-full"
                fallbackLabel="Spatial Proportion"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-20 lg:py-28 bg-[#F5F2EC] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] text-[#858078]">DESIGN PRINCIPLES</p>
            <h2 className="mt-3 font-serif font-normal text-3xl sm:text-5xl text-[#151515]">
              Four Tenets Guiding Every Commission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {DESIGN_PRINCIPLES.map((principle) => (
              <div key={principle.index} className="border-t border-[#20201E]/14 pt-6">
                <span className="text-xs tracking-[0.14em] text-[#A58A66] tabular-nums">
                  {principle.index}
                </span>
                <h3 className="mt-3 font-serif text-3xl text-[#151515]">{principle.title}</h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#57544E] leading-relaxed">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">PRACTICE AREAS</p>
              <h2 className="mt-3 font-serif font-normal text-3xl sm:text-5xl text-[#151515]">
                What We Design
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-[#151515] font-medium hover:text-[#A58A66] transition-colors whitespace-nowrap"
            >
              Explore All Services
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#20201E]/12 border-t border-b border-[#20201E]/12">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#F5F2EC]/70 px-2 transition-colors"
              >
                <span className="md:col-span-1 text-xs tracking-[0.14em] text-[#A58A66] tabular-nums">
                  {service.index}
                </span>
                <h3 className="md:col-span-4 font-serif text-2xl text-[#151515] group-hover:text-[#A58A66] transition-colors">
                  {service.title}
                </h3>
                <p className="md:col-span-6 text-sm text-[#57544E] leading-relaxed">
                  {service.summary}
                </p>
                <span className="md:col-span-1 flex md:justify-end text-[#151515] group-hover:text-[#A58A66] transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 lg:py-28 bg-[#151515] text-[#FCFBF8]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#A58A66]">COLLABORATE WITH US</p>
            <h2 className="mt-4 font-serif font-normal text-4xl sm:text-5xl text-[#FCFBF8] leading-[1.08]">
              Planning a New Residence, Renovation, or Commercial Space?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#CFC7BC] leading-relaxed">
              Share your floor plan, site location, and vision with VastuScape Studio for a
              thoughtful initial consultation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact#consultation"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FCFBF8] text-[#151515] text-sm tracking-wide hover:bg-[#EAE3D9] transition-colors whitespace-nowrap"
            >
              Request Consultation
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#FCFBF8]/35 text-[#FCFBF8] text-sm tracking-wide hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap"
            >
              WhatsApp Studio
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
