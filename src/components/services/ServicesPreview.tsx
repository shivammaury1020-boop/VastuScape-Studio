import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { StudioImage } from '../layout/StudioImage';

export function ServicesPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
      {SERVICES.map((service) => (
        <article
          key={service.slug}
          className="group flex flex-col border-t border-[#20201E]/14 pt-6"
        >
          <Link to={`/services/${service.slug}`} className="block overflow-hidden">
            <StudioImage
              src={service.image}
              alt={service.imageAlt}
              containerClassName="aspect-[4/3] w-full"
              className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              fallbackLabel={service.shortTitle}
            />
          </Link>

          <div className="pt-5 flex flex-col flex-1 justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#A58A66] tabular-nums">
                {service.index}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-[#151515] group-hover:text-[#A58A66] transition-colors">
                <Link to={`/services/${service.slug}`}>{service.title}</Link>
              </h3>
              <p className="mt-2.5 text-sm text-[#57544E] leading-relaxed">{service.summary}</p>
            </div>

            <div className="mt-5">
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] text-[#151515] font-medium hover:text-[#A58A66] transition-colors"
              >
                Explore Service
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
