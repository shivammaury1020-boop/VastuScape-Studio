import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioConfig';
import { SERVICES } from '../../data/services';
import { buildWhatsAppUrl } from '../../utils/validation';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#151515] text-[#F5F2EC] border-t border-[#FCFBF8]/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-serif text-2xl tracking-[0.14em] text-[#FCFBF8]"
            >
              VASTUSCAPE STUDIO
            </Link>
            <p className="text-sm text-[#B9AA98] leading-relaxed max-w-sm">
              Contemporary architecture and bespoke interior design crafting warm, enduring
              residences, kitchens, private suites, and commercial environments across{' '}
              {STUDIO_CONFIG.regionDisplay}.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FCFBF8] hover:text-[#A58A66] transition-colors"
              >
                Instagram ({STUDIO_CONFIG.instagramHandle})
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.16em] text-[#858078] font-medium">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D9D2C7]">
              <li>
                <Link to="/" className="hover:text-[#FCFBF8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FCFBF8] transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#FCFBF8] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#FCFBF8] transition-colors">
                  Selected Works
                </Link>
              </li>
              <li>
                <Link to="/#process" className="hover:text-[#FCFBF8] transition-colors">
                  Design Process
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FCFBF8] transition-colors">
                  Contact &amp; Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.16em] text-[#858078] font-medium">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D9D2C7]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#FCFBF8] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.16em] text-[#858078] font-medium">
              Studio Contact
            </h2>
            <dl className="space-y-3 text-sm text-[#D9D2C7]">
              <div>
                <dt className="text-xs text-[#858078]">Primary Contact &amp; WhatsApp</dt>
                <dd className="mt-0.5 tabular-nums">
                  <a
                    href={`tel:${STUDIO_CONFIG.primaryPhoneRaw}`}
                    className="hover:text-[#FCFBF8] transition-colors"
                  >
                    {STUDIO_CONFIG.primaryPhoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#858078]">Studio Enquiries Line</dt>
                <dd className="mt-0.5 tabular-nums">
                  <a
                    href={`tel:${STUDIO_CONFIG.instagramBioPhoneRaw}`}
                    className="hover:text-[#FCFBF8] transition-colors"
                  >
                    {STUDIO_CONFIG.instagramBioPhoneDisplay}
                  </a>
                </dd>
              </div>
              {STUDIO_CONFIG.confirmedEmail && (
                <div>
                  <dt className="text-xs text-[#858078]">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${STUDIO_CONFIG.confirmedEmail}`}
                      className="hover:text-[#FCFBF8] transition-colors break-all"
                    >
                      {STUDIO_CONFIG.confirmedEmail}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-[#858078]">Service Region</dt>
                <dd className="mt-0.5">
                  {STUDIO_CONFIG.confirmedAddress || `${STUDIO_CONFIG.regionDisplay} (By appointment)`}
                </dd>
              </div>
            </dl>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#A58A66]/60 px-4 py-2.5 text-xs tracking-[0.06em] text-[#FCFBF8] hover:bg-[#A58A66] hover:border-[#A58A66] hover:text-[#151515] transition-colors whitespace-nowrap"
              >
                Message on WhatsApp
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 pt-8 border-t border-[#FCFBF8]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#858078]">
          <p>© {year} VastuScape Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#FCFBF8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FCFBF8] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
