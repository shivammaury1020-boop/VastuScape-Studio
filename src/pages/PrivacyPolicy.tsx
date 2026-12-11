import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../data/studioConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPolicy() {
  useDocumentMeta({
    title: 'Privacy Policy | VastuScape Studio',
    description:
      'Learn how VastuScape Studio collects, protects, and uses enquiry information submitted through our consultation and contact forms.',
  });

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#FCFBF8]">
      <article className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="text-xs tracking-[0.2em] text-[#858078]">LEGAL</p>
        <h1 className="mt-4 font-serif font-normal text-4xl sm:text-5xl text-[#151515]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-xs text-[#858078]">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-sm sm:text-[15px] text-[#4D4A45] leading-[1.85]">
          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">1. Information We Collect</h2>
            <p>
              VastuScape Studio collects only the information you voluntarily submit through our
              Consultation Request and Contact forms—such as your full name, Indian phone number,
              email address, project type, property location, approximate budget range, preferred
              consultation timing, and project description. We do not collect unnecessary sensitive
              personal data.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              Submitted enquiries are used solely to review your architectural or interior design
              brief, contact you regarding consultation availability, prepare scope proposals, and
              communicate about your project. We never sell, rent, or trade your personal contact
              details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              3. Data Storage &amp; Security
            </h2>
            <p>
              Enquiry records submitted through this website are stored in Google Cloud Firestore
              using strict write-only client access rules so that private customer details cannot be
              viewed, listed, or modified publicly. Only authorized VastuScape Studio personnel can
              access enquiry submissions through secured studio backend channels.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              4. Third-Party Links &amp; WhatsApp
            </h2>
            <p>
              When you choose to message VastuScape Studio via WhatsApp or visit our official
              Instagram profile ({STUDIO_CONFIG.instagramHandle}), your interactions on those
              platforms are governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151515] mb-3">
              5. Data Access &amp; Deletion Requests
            </h2>
            <p>
              You may request updates to or deletion of your submitted enquiry information at any
              time by contacting VastuScape Studio at {STUDIO_CONFIG.primaryPhoneDisplay}
              {STUDIO_CONFIG.confirmedEmail ? ` or ${STUDIO_CONFIG.confirmedEmail}` : ''}.
            </p>
          </section>
        </div>

        <div className="mt-14 pt-8 border-t border-[#20201E]/12 flex items-center justify-between text-sm">
          <Link to="/terms" className="text-[#151515] hover:text-[#A58A66] transition-colors">
            Read Terms &amp; Conditions →
          </Link>
          <Link to="/contact" className="text-[#6E6961] hover:text-[#151515] transition-colors">
            Contact Studio
          </Link>
        </div>
      </article>
    </div>
  );
}
