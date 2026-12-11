import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react';
import { LightboxViewer } from '../components/gallery/LightboxViewer';
import { StudioImage } from '../components/layout/StudioImage';
import { getProjectBySlug, getRelatedProjects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl } from '../utils/validation';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentMeta({
    title: project ? `${project.title} | VastuScape Studio` : 'Project Not Found | VastuScape Studio',
    description: project
      ? project.shortDescription
      : 'Explore architectural and interior design works by VastuScape Studio.',
    ogImage: project?.coverImage.src,
  });

  if (!project) {
    return (
      <div className="pt-36 pb-28 max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.2em] text-[#858078]">PROJECT NOT FOUND</p>
        <h1 className="mt-4 font-serif text-4xl text-[#151515]">
          We couldn&apos;t find that project study.
        </h1>
        <p className="mt-4 text-sm text-[#57544E]">
          Return to the portfolio archive to explore our residential, kitchen, bedroom, commercial,
          and architectural works.
        </p>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const related = getRelatedProjects(project, 3);

  return (
    <div>
      {/* Full-Screen Editorial Cover */}
      <section className="relative min-h-[82svh] w-full flex items-end bg-[#151515] text-[#FCFBF8]">
        <div className="absolute inset-0">
          <img
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-[#151515]/35 to-[#151515]/30"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-14 lg:pb-20">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#E6DDD0] hover:text-[#FCFBF8] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            BACK TO PORTFOLIO
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs tracking-[0.12em] text-[#D9D2C7]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.verifiedLocation ? project.verifiedLocation : project.scopeLabel}</span>
          </div>

          <h1 className="mt-3 font-serif font-normal text-4xl sm:text-6xl lg:text-[68px] leading-[1.05] text-[#FCFBF8] max-w-4xl">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#EAE3D9] leading-relaxed max-w-2xl">
            {project.shortDescription}
          </p>
        </div>
      </section>

      {/* Editorial Narrative & Material Palette */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">PROJECT OVERVIEW</p>
              <p className="mt-4 text-base text-[#3F3D39] leading-[1.85]">{project.overview}</p>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">DESIGN CONCEPT</p>
              <p className="mt-4 text-base text-[#3F3D39] leading-[1.85]">
                {project.designConcept}
              </p>
            </div>

            {project.isConceptStudy && (
              <p className="pt-6 border-t border-[#20201E]/10 text-xs text-[#6E6961] leading-relaxed">
                Presentation note: This entry is a VastuScape Studio concept study illustrating our
                spatial and material direction. Client project documentation and site locations are
                published only after formal client approval.
              </p>
            )}
          </div>

          <aside className="lg:col-span-5 lg:pl-8 lg:border-l border-[#20201E]/12 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">MATERIALS &amp; FINISHES</p>
              <ul className="mt-5 divide-y divide-[#20201E]/10 border-t border-b border-[#20201E]/10">
                {project.materialsAndFinishes.map((material) => (
                  <li key={material} className="py-3.5 text-sm text-[#20201E]">
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 bg-[#F5F2EC] border border-[#20201E]/10 space-y-4">
              <h2 className="font-serif text-2xl text-[#151515]">
                Interested in a Similar Aesthetic?
              </h2>
              <p className="text-sm text-[#57544E] leading-relaxed">
                Start a conversation about how this material palette and spatial language can be
                tailored for your property.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact#consultation"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#151515] text-[#FCFBF8] text-xs tracking-[0.08em] hover:bg-[#2E2D2A] transition-colors whitespace-nowrap"
                >
                  Request Consultation
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl({ projectName: project.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#20201E]/25 text-[#151515] text-xs tracking-[0.08em] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap"
                >
                  Enquire on WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Interactive Image Gallery */}
      <section className="py-20 lg:py-28 bg-[#F5F2EC] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">VISUAL ARCHIVE</p>
              <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl text-[#151515]">
                Project Gallery
              </h2>
            </div>
            <p className="text-xs tracking-[0.08em] text-[#6E6961]">
              Select any photograph to open full-screen viewer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((image, idx) => (
              <figure key={`${image.src}-${idx}`} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen view for ${image.caption}`}
                  className="relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2"
                >
                  <StudioImage
                    src={image.src}
                    alt={image.alt}
                    containerClassName="aspect-[16/10] w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={image.caption}
                  />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#151515]/80 text-[#FCFBF8] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#A58A66] group-hover:text-[#151515] transition-colors">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-3 text-xs text-[#6E6961] leading-relaxed">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#858078]">CONTINUE EXPLORING</p>
              <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl text-[#151515]">
                Related Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm text-[#151515] hover:text-[#A58A66] transition-colors"
            >
              All Works
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <article key={item.id} className="group">
                <Link to={`/projects/${item.slug}`} className="block overflow-hidden">
                  <StudioImage
                    src={item.coverImage.src}
                    alt={item.coverImage.alt}
                    containerClassName="aspect-[4/3] w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={item.title}
                  />
                </Link>
                <p className="mt-4 text-xs tracking-[0.08em] text-[#858078]">
                  {item.category} · {item.scopeLabel}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#151515] group-hover:text-[#A58A66] transition-colors">
                  <Link to={`/projects/${item.slug}`}>{item.title}</Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxViewer
        images={project.gallery}
        currentIndex={lightboxIndex}
        projectTitle={project.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
