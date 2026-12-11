import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../data/studioConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Terms() {
  useDocumentMeta({
    title: 'Terms & Conditions | VastuScape Studio',
    description:
      'Review the terms governing use of the VastuScape Studio website, consultation requests, intellectual property, and portfolio studies.',
  });

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#FCFBF8]">
      <article className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="text-xs tracking-[0.2em] text-[#858078]">LEGAL</p>
        <h1 className="mt-4 font-serif font-normal text-4xl sm:text-5xl text-[#151515]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-xs text-[#858078]">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-sm sm:text-[15px] text-[#4D4A45] leading-[1.85]">
          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">1. Website Purpose</h2>
            <p>
              This website provides an overview of architectural, interior design, modular kitchen,
              renovation, and spatial consultation services offered by VastuScape Studio across{' '}
              {STUDIO_CONFIG.regionDisplay}.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              2. Consultation Requests Are Not Automatic Bookings
            </h2>
            <p>
              Submitting a consultation request form generates an enquiry reference and shares your
              preferred date and time window with VastuScape Studio. It does not constitute an
              automatically confirmed appointment or a binding design contract. All consultation
              schedules, fees, deliverables, and execution timelines are confirmed separately in
              writing.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              3. Portfolio Concept Studies &amp; Visual Representations
            </h2>
            <p>
              Portfolio items explicitly marked as Concept Studies illustrate studio design
              direction, materiality, and spatial composition. Final project outcomes depend on site
              conditions, structural constraints, client budgets, and confirmed material
              availability.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              4. Intellectual Property
            </h2>
            <p>
              All editorial copy, architectural concepts, layouts, drawings, and visual materials
              presented on this site remain the intellectual property of VastuScape Studio unless
              otherwise attributed, and may not be reproduced commercially without prior written
              consent.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">5. Studio Contact</h2>
            <p>
              Questions regarding these terms may be directed to VastuScape Studio at{' '}
              {STUDIO_CONFIG.primaryPhoneDisplay}.
            </p>
          </section>
        </div>

        <div className="mt-14 pt-8 border-t border-[#20201E]/12 flex items-center justify-between text-sm">
          <Link
            to="/privacy-policy"
            className="text-[#151515] hover:text-[#A58A66] transition-colors"
          >
            ← Privacy Policy
          </Link>
          <Link to="/contact" className="text-[#6E6961] hover:text-[#151515] transition-colors">
            Contact Studio
          </Link>
        </div>
      </article>
    </div>
  );
}
