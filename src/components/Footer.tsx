import React from 'react';
import { ArrowRight, Instagram, Mail, Phone } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../data/epoxyData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#263443] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-14 border-b border-white/15">
          {/* Brand Lockup with Original Full Logo */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block mb-6 focus-visible:outline-2 focus-visible:outline-[#55D9E8]"
            >
              <img
                src={BRAND_INFO.logoLightSrc}
                alt="Epoxy Direct — Simple | Timeless"
                className="h-28 sm:h-32 w-auto object-contain"
              />
            </a>
            <p className="text-white/80 text-base leading-relaxed max-w-md">
              Professionally installed epoxy flooring in Houston, TX. Diamond blade grinding,
              material, labor, cracks filled, flake systems, customizable marble-effect finishes,
              and polished concrete for commercial and residential spaces.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('/our-work', '#quote-form')}
                className="cta-link text-[#55D9E8] hover:text-white"
              >
                <span>REQUEST A FLOOR QUOTE</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Four Pages Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h2 className="font-display font-bold text-sm tracking-[0.14em] uppercase text-[#AEB9C6] mb-1">
              Explore Epoxy Direct
            </h2>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-white/90 hover:text-[#55D9E8] transition-colors text-base font-medium py-0.5"
            >
              Home
            </a>
            <a
              href="/residential"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/residential');
              }}
              className="text-white/90 hover:text-[#55D9E8] transition-colors text-base font-medium py-0.5"
            >
              Residential Epoxy Flooring
            </a>
            <a
              href="/commercial"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/commercial');
              }}
              className="text-white/90 hover:text-[#55D9E8] transition-colors text-base font-medium py-0.5"
            >
              Commercial &amp; Concrete Services
            </a>
            <a
              href="/our-work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/our-work');
              }}
              className="text-white/90 hover:text-[#55D9E8] transition-colors text-base font-medium py-0.5"
            >
              Our Work, About &amp; Contact
            </a>
          </div>

          {/* Direct Contact & Official Socials */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="font-display font-bold text-sm tracking-[0.14em] uppercase text-[#AEB9C6] mb-1">
              Houston Area Contact
            </h2>
            <a
              href={BRAND_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-3 text-white hover:text-[#55D9E8] transition-colors text-base font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#10B8CE] shrink-0" aria-hidden="true" />
              <span>{BRAND_INFO.primaryPhone}</span>
              <span className="text-xs font-normal text-[#AEB9C6]">· Primary</span>
            </a>
            <a
              href={BRAND_INFO.secondaryPhoneHref}
              className="inline-flex items-center gap-3 text-white hover:text-[#55D9E8] transition-colors text-base font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#10B8CE] shrink-0" aria-hidden="true" />
              <span>{BRAND_INFO.secondaryPhone}</span>
              <span className="text-xs font-normal text-[#AEB9C6]">· Direct Line</span>
            </a>
            <a
              href={BRAND_INFO.emailHref}
              className="inline-flex items-center gap-3 text-white hover:text-[#55D9E8] transition-colors text-base font-medium break-all"
            >
              <Mail className="w-4 h-4 text-[#10B8CE] shrink-0" aria-hidden="true" />
              <span>{BRAND_INFO.email}</span>
            </a>

            <div className="pt-3 flex flex-wrap items-center gap-6">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white/90 hover:text-[#55D9E8] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D8B66B]" aria-hidden="true" />
                <span>Instagram ({BRAND_INFO.instagramHandle})</span>
              </a>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white/90 hover:text-[#55D9E8] transition-colors"
              >
                <span>Facebook · Epoxy Direct Houston</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AEB9C6]">
          <p>
            &copy; {new Date().getFullYear()} Epoxy Direct &middot; Houston, Texas &amp; The Woodlands, TX
          </p>
          <p>
            Residential &amp; Commercial Epoxy Flooring &middot; Diamond-Blade Concrete Grinding &middot; Polished Concrete
          </p>
        </div>
      </div>
    </footer>
  );
};
