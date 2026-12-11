import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found | VastuScape Studio',
    description: 'The requested page could not be found on VastuScape Studio.',
  });

  return (
    <div className="pt-36 pb-28 max-w-2xl mx-auto px-6 text-center">
      <p className="text-xs tracking-[0.2em] text-[#858078]">404</p>
      <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#151515]">
        This Space Doesn&apos;t Exist Yet.
      </h1>
      <p className="mt-4 text-sm text-[#57544E] leading-relaxed">
        The page you requested may have moved or been archived. Return to the studio homepage or
        explore our selected works.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Return Home
        </Link>
        <Link
          to="/projects"
          className="px-6 py-3 border border-[#20201E]/20 text-sm text-[#20201E] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors"
        >
          Explore Projects
        </Link>
      </div>
    </div>
  );
}
