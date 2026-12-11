import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { StudioImage } from '../components/layout/StudioImage';
import { getProjectBySlug } from '../data/projects';
import { getServiceBySlug, SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectItem } from '../types/studio';
import { buildWhatsAppUrl } from '../utils/validation';

export function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useDocumentMeta({
    title: service ? service.seoTitle : 'Service Not Found | VastuScape Studio',
    description: service
      ? service.seoDescription
      : 'Explore architecture and interior design services by VastuScape Studio.',
    ogImage: service?.image,
  });

  if (!service) {
    return (
      <div className="pt-36 pb-28 max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.2em] text-[#858078]">SERVICE NOT FOUND</p>
        <h1 className="mt-4 font-serif text-4xl text-[#151515]">
          We couldn&apos;t locate that service discipline.
        </h1>
        <p className="mt-4 text-sm text-[#57544E]">
          Explore all eight architecture and interior design disciplines offered by VastuScape
          Studio.
        </p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Services
        </Link>
      </div>
    );
  }

  const relatedProjects = service.relatedProjectSlugs
    .map((projectSlug) => getProjectBySlug(projectSlug))
    .filter((item): item is ProjectItem => Boolean(item));

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 4);

  return (
    <div className="pt-24 lg:pt-32">
      {/* Header & Hero Image */}
      <section className="pb-16 lg:pb-24 border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#6E6961] hover:text-[#151515] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            ALL SERVICES
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs tracking-[0.18em] text-[#A58A66] tabular-nums">
                DISCIPLINE {service.index}
              </p>
              <h1 className="mt-3 font-serif font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#151515]">
                {service.title}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-[#57544E] leading-relaxed">{service.summary}</p>
            </div>
          </div>

          <div className="mt-10 lg:mt-14">
            <StudioImage
              src={service.image}
              alt={service.imageAlt}
              containerClassName="aspect-[16/9] w-full"
              priority
              fallbackLabel={service.title}
            />
          </div>
        </div>
      </section>

      {/* Overview, Benefits & Approach */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] text-[#858078]">OVERVIEW</p>
            <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl text-[#151515] leading-[1.15]">
              Architectural Clarity Tailored to Your Brief
            </h2>
            <p className="mt-5 text-[15px] text-[#57544E] leading-[1.85]">{service.overview}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact#consultation"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors whitespace-nowrap"
              >
                Request Consultation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl({ serviceName: service.title })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#20201E]/20 text-sm text-[#151515] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap"
              >
                WhatsApp About This Service
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#151515]">Key Benefits</h3>
              <ul className="mt-5 divide-y divide-[#20201E]/10 border-t border-b border-[#20201E]/10">
                {service.benefits.map((benefit, idx) => (
                  <li key={benefit} className="py-4 flex items-start gap-4 text-sm text-[#3F3D39]">
                    <span className="text-xs text-[#A58A66] tabular-nums mt-0.5">0{idx + 1}</span>
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#151515]">
                Our Design Approach
              </h3>
              <ol className="mt-5 space-y-4">
                {service.approach.map((step, idx) => (
                  <li
                    key={step}
                    className="p-5 bg-[#F5F2EC] border border-[#20201E]/10 flex items-start gap-4"
                  >
                    <span className="font-serif text-2xl text-[#A58A66] leading-none tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-[#4D4A45] leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Project Examples */}
      {relatedProjects.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#F5F2EC] border-b border-[#20201E]/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#858078]">RELEVANT STUDIES</p>
                <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl text-[#151515]">
                  Related Spatial Works
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-[#151515] hover:text-[#A58A66] transition-colors"
              >
                All Projects
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProjects.map((project) => (
                <article key={project.id} className="group">
                  <Link to={`/projects/${project.slug}`} className="block overflow-hidden">
                    <StudioImage
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      fallbackLabel={project.title}
                    />
                  </Link>
                  <p className="mt-4 text-xs tracking-[0.08em] text-[#858078]">
                    {project.category} · {project.scopeLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#151515] group-hover:text-[#A58A66] transition-colors">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#20201E]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.2em] text-[#858078]">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl text-[#151515]">
            Common Questions About {service.title}
          </h2>

          <div className="mt-10 divide-y divide-[#20201E]/12 border-t border-b border-[#20201E]/12">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#151515]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A58A66] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-[15px] text-[#57544E] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Services & Consultation CTA */}
      <section className="py-16 lg:py-24 bg-[#F5F2EC]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.2em] text-[#858078]">MORE DISCIPLINES</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="p-6 bg-[#FCFBF8] border border-[#20201E]/10 hover:border-[#A58A66] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="text-xs text-[#A58A66] tabular-nums">{item.index}</span>
                  <h3 className="mt-2 font-serif text-xl text-[#151515]">{item.title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] text-[#6E6961]">
                  Explore
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
