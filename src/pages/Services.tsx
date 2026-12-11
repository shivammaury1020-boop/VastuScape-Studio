import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { StudioImage } from '../components/layout/StudioImage';
import { GENERATED_IMAGES, SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl } from '../utils/validation';

export function Services() {
  useDocumentMeta({
    title: 'Architecture & Interior Design Services | VastuScape Studio',
    description:
      'Explore VastuScape Studio’s services: residential & commercial interior design, architecture, modular kitchens, bedrooms, turnkey solutions, renovations, and space planning.',
    ogImage: GENERATED_IMAGES.kitchenMarble,
  });

  return (
    <div className="pt-24 lg:pt-32">
      <section className="pb-16 lg:pb-24 border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.2em] text-[#858078]">STUDIO SERVICES</p>
          <h1 className="mt-4 font-serif font-normal text-4xl sm:text-6xl leading-[1.06] text-[#151515] max-w-3xl">
            Enduring Spatial Design Across Eight Core Disciplines.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#57544E] leading-relaxed max-w-2xl">
            Whether commissioning a complete residence from architectural blueprints, a precision
            modular kitchen, or a focused spatial consultation, each discipline is delivered with
            clear drawings and tactile craft.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FCFBF8]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-b border-[#20201E]/10 pb-20 lg:pb-24 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <Link to={`/services/${service.slug}`} className="group block overflow-hidden">
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      fallbackLabel={service.title}
                    />
                  </Link>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                  <p className="text-xs tracking-[0.18em] text-[#A58A66] tabular-nums">
                    SERVICE {service.index}
                  </p>
                  <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#151515]">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#A58A66] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-5 text-[15px] text-[#57544E] leading-[1.8]">{service.overview}</p>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#3F3D39]">
                    {service.benefits.slice(0, 3).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="w-3 h-px bg-[#A58A66] mt-2.5 shrink-0"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors whitespace-nowrap"
                    >
                      Explore {service.shortTitle}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl({ serviceName: service.title })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#151515] hover:text-[#A58A66] transition-colors whitespace-nowrap"
                    >
                      WhatsApp Enquiry
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
