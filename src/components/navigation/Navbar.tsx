import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_CONFIG } from '../../data/studioConfig';
import { buildWhatsAppUrl } from '../../utils/validation';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/#process' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Navbar() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isOverlayPage = pathname === '/' || pathname.startsWith('/projects/');
  const useLightText = isOverlayPage && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleProcessClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    if (pathname === '/') {
      const target = document.getElementById('process');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/#process');
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        useLightText
          ? 'bg-gradient-to-b from-[#151515]/60 via-[#151515]/25 to-transparent text-[#FCFBF8]'
          : 'bg-[#FCFBF8]/95 backdrop-blur-md text-[#151515] border-b border-[#20201E]/10'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          aria-label="VastuScape Studio — Home"
          className={`font-serif text-xl sm:text-2xl tracking-[0.14em] font-medium whitespace-nowrap shrink-0 transition-colors ${
            useLightText ? 'text-[#FCFBF8]' : 'text-[#151515]'
          }`}
        >
          VASTUSCAPE STUDIO
        </Link>

        {/* Zone 2: Clean Single-Line Editorial Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            if (item.to === '/#process') {
              const isProcessActive = pathname === '/' && hash === '#process';
              return (
                <a
                  key={item.label}
                  href="/#process"
                  onClick={handleProcessClick}
                  className={`relative py-1 text-[13px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                    useLightText
                      ? isProcessActive
                        ? 'text-[#FCFBF8]'
                        : 'text-[#FCFBF8]/85 hover:text-[#FCFBF8]'
                      : isProcessActive
                        ? 'text-[#151515]'
                        : 'text-[#54514B] hover:text-[#151515]'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:transition-all after:duration-200 ${
                    isActive
                      ? useLightText
                        ? 'text-[#FCFBF8] after:w-full after:bg-[#FCFBF8]'
                        : 'text-[#151515] after:w-full after:bg-[#A58A66]'
                      : useLightText
                        ? 'text-[#FCFBF8]/80 hover:text-[#FCFBF8] after:w-0 hover:after:w-full after:bg-[#FCFBF8]/70'
                        : 'text-[#54514B] hover:text-[#151515] after:w-0 hover:after:w-full after:bg-[#A58A66]/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            to="/contact#consultation"
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
              useLightText
                ? 'bg-[#FCFBF8] text-[#151515] hover:bg-[#F5F2EC]'
                : 'bg-[#151515] text-[#FCFBF8] hover:bg-[#2E2D2A]'
            }`}
          >
            Let&apos;s Discuss Your Project
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
              useLightText
                ? 'text-[#FCFBF8] hover:bg-[#FCFBF8]/10'
                : 'text-[#151515] hover:bg-[#20201E]/5'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#FCFBF8] text-[#151515] border-t border-[#20201E]/10 px-6 py-8 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) =>
                item.to === '/#process' ? (
                  <a
                    key={item.label}
                    href="/#process"
                    onClick={handleProcessClick}
                    className="py-3 font-serif text-2xl text-[#20201E] hover:text-[#A58A66] border-b border-[#20201E]/8 transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3 font-serif text-2xl border-b border-[#20201E]/8 transition-colors ${
                        isActive ? 'text-[#A58A66]' : 'text-[#20201E] hover:text-[#A58A66]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                to="/contact#consultation"
                className="w-full py-3.5 px-6 bg-[#151515] text-[#FCFBF8] text-center text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors"
              >
                Let&apos;s Discuss Your Project
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 border border-[#20201E]/20 text-[#20201E] text-center text-sm tracking-wide hover:border-[#A58A66] hover:text-[#A58A66] transition-colors"
              >
                WhatsApp · {STUDIO_CONFIG.primaryPhoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
