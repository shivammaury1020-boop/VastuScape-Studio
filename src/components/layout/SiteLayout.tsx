import { Outlet } from 'react-router-dom';
import { Navbar } from '../navigation/Navbar';
import { Footer } from '../footer/Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EC] text-[#20201E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#151515] focus:text-[#FCFBF8] focus:text-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
