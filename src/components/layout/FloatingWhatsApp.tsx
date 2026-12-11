import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getProjectBySlug } from '../../data/projects';
import { getServiceBySlug } from '../../data/services';
import { buildWhatsAppUrl } from '../../utils/validation';

export function FloatingWhatsApp() {
  const { pathname } = useLocation();

  let whatsappHref = buildWhatsAppUrl();

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '').split('/')[0];
    const project = slug ? getProjectBySlug(slug) : undefined;
    if (project) {
      whatsappHref = buildWhatsAppUrl({ projectName: project.title });
    }
  } else if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '').split('/')[0];
    const service = slug ? getServiceBySlug(slug) : undefined;
    if (service) {
      whatsappHref = buildWhatsAppUrl({ serviceName: service.title });
    }
  }

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VastuScape Studio on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 bg-[#151515] text-[#FCFBF8] border border-[#A58A66]/45 shadow-lg hover:bg-[#A58A66] hover:text-[#151515] hover:border-[#A58A66] transition-colors duration-200 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs tracking-[0.08em]">WhatsApp Us</span>
    </a>
  );
}
