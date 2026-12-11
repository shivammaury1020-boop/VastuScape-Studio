import { useState } from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ConsultationRequestForm } from '../components/forms/ConsultationRequestForm';
import { ContactMessageForm } from '../components/forms/ContactMessageForm';
import { GENERATED_IMAGES } from '../data/services';
import { STUDIO_CONFIG } from '../data/studioConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl } from '../utils/validation';

type ContactTab = 'consultation' | 'message';

export function Contact() {
  useDocumentMeta({
    title: 'Contact & Consultation Request | VastuScape Studio',
    description:
      'Request an interior design or architecture consultation with VastuScape Studio in Delhi NCR, send a studio message, or connect directly on WhatsApp.',
    ogImage: GENERATED_IMAGES.commercialStudio,
  });

  const [activeTab, setActiveTab] = useState<ContactTab>('consultation');

  return (
    <div className="pt-24 lg:pt-32">
      {/* Header */}
      <section className="pb-14 lg:pb-20 border-b border-[#20201E]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.2em] text-[#858078]">STUDIO ENQUIRIES</p>
          <h1 className="mt-4 font-serif font-normal text-4xl sm:text-6xl leading-[1.06] text-[#151515] max-w-3xl">
            Let&apos;s Discuss Your Space.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#57544E] leading-relaxed max-w-2xl">
            Share your project details to request an initial design consultation, or send a direct
            note to our studio. All enquiries are stored privately and reviewed personally by the
            VastuScape Studio team.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section
        id="consultation"
        className="py-16 lg:py-24 bg-[#FCFBF8] border-b border-[#20201E]/10 scroll-mt-20"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left Column: Direct Studio Channels */}
          <aside className="lg:col-span-4 space-y-10">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#858078]">DIRECT CHANNELS</p>
              <h2 className="mt-3 font-serif text-3xl text-[#151515]">Connect Directly</h2>
            </div>

            <dl className="space-y-6 border-t border-[#20201E]/12 pt-6">
              <div>
                <dt className="text-xs tracking-[0.12em] text-[#858078] flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#A58A66]" aria-hidden="true" />
                  PRIMARY CONTACT &amp; WHATSAPP
                </dt>
                <dd className="mt-1.5 text-lg text-[#151515] tabular-nums">
                  <a
                    href={`tel:${STUDIO_CONFIG.primaryPhoneRaw}`}
                    className="hover:text-[#A58A66] transition-colors"
                  >
                    {STUDIO_CONFIG.primaryPhoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs tracking-[0.12em] text-[#858078] flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#A58A66]" aria-hidden="true" />
                  STUDIO ENQUIRIES (INSTAGRAM BIO)
                </dt>
                <dd className="mt-1.5 text-base text-[#20201E] tabular-nums">
                  <a
                    href={`tel:${STUDIO_CONFIG.instagramBioPhoneRaw}`}
                    className="hover:text-[#A58A66] transition-colors"
                  >
                    {STUDIO_CONFIG.instagramBioPhoneDisplay}
                  </a>
                </dd>
              </div>

              {STUDIO_CONFIG.confirmedEmail && (
                <div>
                  <dt className="text-xs tracking-[0.12em] text-[#858078]">EMAIL</dt>
                  <dd className="mt-1.5 text-base text-[#151515]">
                    <a
                      href={`mailto:${STUDIO_CONFIG.confirmedEmail}`}
                      className="hover:text-[#A58A66] transition-colors break-all"
                    >
                      {STUDIO_CONFIG.confirmedEmail}
                    </a>
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-xs tracking-[0.12em] text-[#858078] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#A58A66]" aria-hidden="true" />
                  REGION &amp; STUDIO VISITS
                </dt>
                <dd className="mt-1.5 text-sm text-[#4D4A45] leading-relaxed">
                  {STUDIO_CONFIG.confirmedAddress ? (
                    STUDIO_CONFIG.confirmedAddress
                  ) : (
                    <>
                      {STUDIO_CONFIG.regionDisplay}
                      <span className="block text-xs text-[#858078] mt-1">
                        Consultations by appointment. Exact studio address will be shared upon
                        scheduling confirmation.
                      </span>
                    </>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-xs tracking-[0.12em] text-[#858078] flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5 text-[#A58A66]" aria-hidden="true" />
                  INSTAGRAM
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#151515] hover:text-[#A58A66] transition-colors"
                  >
                    {STUDIO_CONFIG.instagramHandle}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#20201E]/12">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#151515] text-[#FCFBF8] text-sm tracking-[0.04em] hover:bg-[#2E2D2A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* Right Column: Interactive Consultation Request / General Contact Tabs */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Enquiry form type"
              className="flex items-center gap-8 border-b border-[#20201E]/14 pb-4 mb-10"
            >
              <button
                type="button"
                role="tab"
                id="tab-consultation"
                aria-selected={activeTab === 'consultation'}
                aria-controls="panel-consultation"
                onClick={() => setActiveTab('consultation')}
                className={`relative pb-2 text-sm tracking-[0.05em] whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === 'consultation'
                    ? 'text-[#151515] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-[17px] after:h-[2px] after:bg-[#A58A66]'
                    : 'text-[#6E6961] hover:text-[#151515]'
                }`}
              >
                Request a Consultation
              </button>
              <button
                type="button"
                role="tab"
                id="tab-message"
                aria-selected={activeTab === 'message'}
                aria-controls="panel-message"
                onClick={() => setActiveTab('message')}
                className={`relative pb-2 text-sm tracking-[0.05em] whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === 'message'
                    ? 'text-[#151515] font-medium after:content-[""] after:left-0 after:right-0 after:-bottom-[17px] after:h-[2px] after:bg-[#A58A66]'
                    : 'text-[#6E6961] hover:text-[#151515]'
                }`}
              >
                General Enquiry
              </button>
            </div>

            {activeTab === 'consultation' ? (
              <div id="panel-consultation" role="tabpanel" aria-labelledby="tab-consultation">
                <div className="mb-8">
                  <h2 className="font-serif text-3xl text-[#151515]">
                    Project Consultation Request
                  </h2>
                  <p className="mt-2 text-sm text-[#57544E] leading-relaxed">
                    Tell us about your property, scope, approximate budget, and preferred
                    consultation window. Submitting creates a tracked consultation request; our
                    studio will confirm your slot directly.
                  </p>
                </div>
                <ConsultationRequestForm source="contact-page-consultation" />
              </div>
            ) : (
              <div id="panel-message" role="tabpanel" aria-labelledby="tab-message">
                <div className="mb-8">
                  <h2 className="font-serif text-3xl text-[#151515]">Send a Direct Message</h2>
                  <p className="mt-2 text-sm text-[#57544E] leading-relaxed">
                    For general questions, architectural collaborations, media requests, or vendor
                    introductions.
                  </p>
                </div>
                <ContactMessageForm />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Optional Confirmed Google Maps Embed (Only rendered when client provides verified address & embed URL) */}
      {STUDIO_CONFIG.googleMapsEmbedUrl && (
        <section aria-label="Studio location map" className="bg-[#F5F2EC] py-16">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <p className="text-xs tracking-[0.18em] text-[#858078] mb-4">STUDIO LOCATION</p>
            <div className="w-full h-[380px] border border-[#20201E]/12 overflow-hidden bg-[#E7E1D7]">
              <iframe
                title="VastuScape Studio Location Map"
                src={STUDIO_CONFIG.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
