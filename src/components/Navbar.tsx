import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../data/epoxyData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'residential' | 'commercial' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md text-[#263443] border-b border-[#263443]/10 shadow-sm'
          : 'bg-gradient-to-b from-[#16202C]/72 via-[#16202C]/28 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 lg:h-24 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Original Epoxy Direct Emblem + Display Wordmark (single line, no badges) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 sm:gap-3.5 whitespace-nowrap shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-[#10B8CE] focus-visible:outline-offset-4"
          aria-label="Epoxy Direct Home"
        >
          <img
            src={BRAND_INFO.emblemSrc}
            alt="Epoxy Direct Emblem"
            className="h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 object-contain shrink-0"
          />
          <span
            className={`font-display font-extrabold text-lg sm:text-xl lg:text-2xl tracking-[0.06em] uppercase transition-colors ${
              scrolled ? 'text-[#263443]' : 'text-white'
            }`}
          >
            EPOXY DIRECT
          </span>
        </a>

        {/* Zone 2: Primary Horizontal Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            data-active={currentRoute === '/'}
            className={`nav-editorial-link ${
              scrolled
                ? 'text-[#263443] hover:text-[#2459DC]'
                : 'text-white/95 hover:text-[#55D9E8]'
            }`}
          >
            HOME
          </a>

          {/* Residential with hover-safe continuous dropdown bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('residential')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="/residential"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/residential');
              }}
              data-active={currentRoute === '/residential'}
              aria-expanded={openDropdown === 'residential'}
              className={`nav-editorial-link ${
                scrolled
                  ? 'text-[#263443] hover:text-[#2459DC]'
                  : 'text-white/95 hover:text-[#55D9E8]'
              }`}
            >
              <span>RESIDENTIAL</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>

            {openDropdown === 'residential' && (
              <div className="absolute left-0 top-full pt-3 w-64">
                <div className="bg-[#FFFFFF] text-[#263443] py-4 px-5 border-t-2 border-[#2459DC] shadow-xl flex flex-col gap-3">
                  <a
                    href="/residential#marble-effect"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/residential', '#marble-effect');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Custom Marble-Effect Floors
                  </a>
                  <a
                    href="/residential#flake-systems"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/residential', '#flake-systems');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Decorative Flake Systems
                  </a>
                  <a
                    href="/residential#concrete-prep"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/residential', '#concrete-prep');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Grinding &amp; Surface Prep
                  </a>
                  <a
                    href="/residential#residential-quote"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/residential', '#residential-quote');
                    }}
                    className="text-xs font-bold tracking-wider uppercase text-[#2459DC] hover:text-[#10B8CE] transition-colors pt-2 border-t border-[#263443]/10"
                  >
                    Residential Quote &rarr;
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Commercial with hover-safe continuous dropdown bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('commercial')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="/commercial"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/commercial');
              }}
              data-active={currentRoute === '/commercial'}
              aria-expanded={openDropdown === 'commercial'}
              className={`nav-editorial-link ${
                scrolled
                  ? 'text-[#263443] hover:text-[#2459DC]'
                  : 'text-white/95 hover:text-[#55D9E8]'
              }`}
            >
              <span>COMMERCIAL</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>

            {openDropdown === 'commercial' && (
              <div className="absolute left-0 top-full pt-3 w-64">
                <div className="bg-[#FFFFFF] text-[#263443] py-4 px-5 border-t-2 border-[#10B8CE] shadow-xl flex flex-col gap-3">
                  <a
                    href="/commercial#commercial-epoxy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/commercial', '#commercial-epoxy');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Commercial Epoxy Flooring
                  </a>
                  <a
                    href="/commercial#grinding-prep"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/commercial', '#grinding-prep');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Diamond-Blade Grinding
                  </a>
                  <a
                    href="/commercial#crack-filling"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/commercial', '#crack-filling');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Crack Filling
                  </a>
                  <a
                    href="/commercial#polished-concrete"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/commercial', '#polished-concrete');
                    }}
                    className="text-xs font-semibold tracking-wider uppercase text-[#344456] hover:text-[#2459DC] transition-colors py-1"
                  >
                    Polished Concrete
                  </a>
                  <a
                    href="/commercial#commercial-quote"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/commercial', '#commercial-quote');
                    }}
                    className="text-xs font-bold tracking-wider uppercase text-[#2459DC] hover:text-[#10B8CE] transition-colors pt-2 border-t border-[#263443]/10"
                  >
                    Commercial Enquiry &rarr;
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/our-work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work');
            }}
            data-active={currentRoute === '/our-work'}
            className={`nav-editorial-link ${
              scrolled
                ? 'text-[#263443] hover:text-[#2459DC]'
                : 'text-white/95 hover:text-[#55D9E8]'
            }`}
          >
            OUR WORK
          </a>

          <a
            href="/our-work#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work', '#contact');
            }}
            className={`nav-editorial-link ${
              scrolled
                ? 'text-[#263443] hover:text-[#2459DC]'
                : 'text-white/95 hover:text-[#55D9E8]'
            }`}
          >
            CONTACT
          </a>
        </nav>

        {/* Zone 3: Primary Borderless CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/our-work', '#quote-form')}
            className={`hidden md:inline-flex cta-link ${
              scrolled
                ? 'text-[#2459DC] hover:text-[#10B8CE]'
                : 'text-white hover:text-[#55D9E8]'
            }`}
          >
            <span>GET A FLOOR QUOTE</span>
            <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-transparent border-0 ${
              scrolled ? 'text-[#263443]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] text-[#263443] border-t border-[#263443]/10 px-6 py-8 flex flex-col gap-5 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="font-display font-bold text-2xl tracking-tight text-[#263443] py-1"
          >
            Home
          </a>
          <a
            href="/residential"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/residential');
            }}
            className="font-display font-bold text-2xl tracking-tight text-[#263443] py-1"
          >
            Residential Flooring
          </a>
          <a
            href="/commercial"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/commercial');
            }}
            className="font-display font-bold text-2xl tracking-tight text-[#263443] py-1"
          >
            Commercial &amp; Concrete
          </a>
          <a
            href="/our-work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work');
            }}
            className="font-display font-bold text-2xl tracking-tight text-[#263443] py-1"
          >
            Our Work &amp; About
          </a>
          <a
            href="/our-work#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work', '#contact');
            }}
            className="font-display font-bold text-2xl tracking-tight text-[#263443] py-1"
          >
            Contact
          </a>

          <div className="pt-4 border-t border-[#263443]/10 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('/our-work', '#quote-form')}
              className="cta-link text-[#2459DC] justify-start"
            >
              <span>GET A FLOOR QUOTE</span>
              <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </button>
            <div className="flex flex-wrap gap-6 text-sm font-medium text-[#344456] pt-2">
              <a href={BRAND_INFO.primaryPhoneHref} className="hover:text-[#2459DC]">
                {BRAND_INFO.primaryPhone}
              </a>
              <a href={BRAND_INFO.secondaryPhoneHref} className="hover:text-[#2459DC]">
                {BRAND_INFO.secondaryPhone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
