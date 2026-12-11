import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../../types/studio';
import { PROJECT_CATEGORIES } from '../../data/projects';
import { StudioImage } from '../layout/StudioImage';

interface PortfolioGridProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  showDisclaimer?: boolean;
}

export function PortfolioGrid({
  projects,
  activeCategory,
  onSelectCategory,
  showDisclaimer = true,
}: PortfolioGridProps) {
  return (
    <div>
      {/* Interactive Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#20201E]/12 pb-5 mb-12"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`relative pb-2 text-sm tracking-[0.04em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'text-[#151515] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-[21px] after:h-[2px] after:bg-[#A58A66]'
                  : 'text-[#6E6961] hover:text-[#151515]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {projects.length === 0 ? (
        <div className="py-20 text-center border border-[#20201E]/10 bg-[#FCFBF8]">
          <p className="font-serif text-2xl text-[#151515]">No works in this category yet.</p>
          <p className="mt-2 text-sm text-[#6E6961]">
            Select another category or view all projects to explore our architectural studies.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('All Projects')}
            className="mt-6 px-6 py-2.5 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors cursor-pointer"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14"
        >
          {projects.map((project, index) => {
            // Asymmetrical editorial rhythm across rows
            const pattern = index % 4;
            const colSpanClass =
              pattern === 0
                ? 'md:col-span-7'
                : pattern === 1
                  ? 'md:col-span-5'
                  : pattern === 2
                    ? 'md:col-span-5'
                    : 'md:col-span-7';

            const aspectClass =
              pattern === 0 || pattern === 3
                ? 'aspect-[16/10]'
                : project.coverImage.aspect === 'portrait'
                  ? 'aspect-[4/5]'
                  : 'aspect-[4/3]';

            return (
              <article key={project.id} className={`${colSpanClass} group flex flex-col`}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="block overflow-hidden focus-visible:outline-2"
                >
                  <StudioImage
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    containerClassName={`${aspectClass} w-full`}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={project.title}
                  />
                </Link>

                <div className="pt-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.08em] text-[#858078]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {project.verifiedLocation ? project.verifiedLocation : project.scopeLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl sm:text-[28px] leading-snug text-[#151515] group-hover:text-[#A58A66] transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#57544E] leading-relaxed max-w-xl">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#20201E]/10 flex items-center justify-between">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors"
                    >
                      View Project
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    {project.isConceptStudy && (
                      <span className="text-[11px] text-[#858078]">Design Proposal Study</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showDisclaimer && (
        <p className="mt-14 pt-6 border-t border-[#20201E]/10 text-xs text-[#6E6961] leading-relaxed max-w-3xl">
          Portfolio note: The spaces shown above are curated VastuScape Studio architectural concept
          studies prepared for this digital presentation and will be replaced with approved client
          project photography prior to public release.
        </p>
      )}
    </div>
  );
}
