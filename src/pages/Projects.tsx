import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioGrid } from '../components/portfolio/PortfolioGrid';
import { filterProjectsByCategory, PROJECTS } from '../data/projects';
import { GENERATED_IMAGES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectCategory } from '../types/studio';
import { buildWhatsAppUrl } from '../utils/validation';

export function Projects() {
  useDocumentMeta({
    title: 'Selected Projects & Portfolio | VastuScape Studio',
    description:
      'Explore VastuScape Studio’s architectural and interior design portfolio spanning luxury residential homes, living rooms, bedrooms, modular kitchens, and commercial studios.',
    ogImage: GENERATED_IMAGES.heroResidence,
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const filtered = filterProjectsByCategory(PROJECTS, activeCategory);

  return (
    <div className="pt-24 lg:pt-32">
      <section className="pb-14 lg:pb-20 border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.2em] text-[#858078]">PORTFOLIO ARCHIVE</p>
          <h1 className="mt-4 font-serif font-normal text-4xl sm:text-6xl leading-[1.06] text-[#151515] max-w-3xl">
            Selected Works &amp; Spatial Studies
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#57544E] leading-relaxed max-w-2xl">
            Filter by spatial typology to inspect our design language across residential living
            spaces, kitchens, primary bedrooms, commercial interiors, and contemporary architecture.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F2EC]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <PortfolioGrid
            projects={filtered}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>
      </section>

      {/* Enquiry Band */}
      <section className="py-20 bg-[#151515] text-[#FCFBF8]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#FCFBF8]">
              Envisioning a Space With Similar Warmth and Discipline?
            </h2>
            <p className="mt-3 text-sm text-[#CFC7BC]">
              Request a private consultation to share your site plan and discuss scope, timelines,
              and material direction.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact#consultation"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FCFBF8] text-[#151515] text-sm tracking-wide hover:bg-[#EAE3D9] transition-colors whitespace-nowrap"
            >
              Discuss Your Project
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
