import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Instagram, Mail, MapPin, Phone, X } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { QuoteForm } from '../components/QuoteForm';
import {
  BRAND_INFO,
  EPOXY_GALLERY_ITEMS,
  EpoxyProjectImage,
  ProjectCategory,
} from '../data/epoxyData';

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'Metallic & Marble',
  'Flake Systems',
  'Residential',
  'Commercial',
  'Installation & Brand',
];

export const OurWorkPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: EpoxyProjectImage[] =
    activeFilter === 'All'
      ? EPOXY_GALLERY_ITEMS
      : EPOXY_GALLERY_ITEMS.filter(
          (item) =>
            item.category === activeFilter ||
            item.secondaryCategories?.includes(activeFilter as Exclude<ProjectCategory, 'All'>)
        );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.work-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* HERO HEADER */}
      <section className="relative min-h-[72vh] flex items-end pb-16 pt-32 overflow-hidden bg-[#1D2B3A]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/assets/images/epoxy-direct/commercial/studio-royal-purple-gold-metallic-epoxy.jpg"
            alt="Epoxy Direct custom violet and gold metallic epoxy studio floor"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#101A26]/85 via-[#101A26]/40 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="work-hero-item text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#55D9E8] mb-3">
              Verified Installations &middot; Houston, TX
            </p>
            <h1 className="work-hero-item font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-white">
              Our Work, Craft &amp; Direct Contact.
            </h1>
            <p className="work-hero-item mt-5 text-base sm:text-xl text-white/90 max-w-2xl leading-relaxed">
              Every installation shown here comes directly from Epoxy Direct&apos;s Houston-area
              projects—real metallic marble swirls, flake floors, and crew application work.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1 — OPEN EDITORIAL PORTFOLIO (Pure White #FFFFFF) */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#263443]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-2">
                Project Portfolio
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443]">
                Authentic Epoxy Direct Floors
              </h2>
            </div>

            {/* Clean interactive category filter controls (no candy pills) */}
            <div
              role="tablist"
              aria-label="Filter Epoxy Direct portfolio by category"
              className="flex flex-wrap items-center gap-6"
            >
              {FILTER_TABS.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`pb-1.5 text-xs font-bold tracking-[0.1em] uppercase transition-colors border-b-2 bg-transparent cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#2459DC] border-[#2459DC]'
                        : 'text-[#344456]/70 border-transparent hover:text-[#263443]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open asymmetrical editorial sequence — zero boxed cards, zero square grid clones */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-16 items-start">
            {filteredItems.map((item, idx) => {
              const spanPattern = idx % 5;
              const colClass =
                spanPattern === 0
                  ? 'md:col-span-7'
                  : spanPattern === 1
                  ? 'md:col-span-5 md:mt-16'
                  : spanPattern === 2
                  ? 'md:col-span-5'
                  : spanPattern === 3
                  ? 'md:col-span-7 md:mt-10'
                  : 'md:col-span-12';

              const imgHeightClass =
                spanPattern === 4
                  ? 'w-full h-[420px] sm:h-[540px] lg:h-[620px] object-cover'
                  : 'w-full aspect-[4/5] max-h-[640px] object-cover';

              return (
                <figure key={item.id} className={`${colClass} group`}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} in full view`}
                    className="block w-full text-left bg-transparent border-0 p-0 cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-[#2459DC]"
                  >
                    <ImageWithFallback
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className={`${imgHeightClass} transition-transform duration-700 group-hover:scale-[1.025]`}
                    />
                  </button>
                  <figcaption className="mt-4 pt-3 border-t border-[#263443]/15 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#263443]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#344456] max-w-xl">{item.finishNote}</p>
                    </div>
                    <span className="text-xs font-semibold tracking-wider uppercase text-[#2459DC] shrink-0">
                      {item.category} &middot; {item.location}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT EPOXY DIRECT (Warm Ivory #FAF8F2) */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C77A45] mb-3">
                About Epoxy Direct
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight">
                Houston-area epoxy flooring &amp; concrete specialists.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#344456] leading-relaxed">
              <p>
                Epoxy Direct is a Houston-area construction and epoxy flooring contractor serving
                residential and commercial properties. Every floor is professionally installed with
                attention to both concrete surface preparation and custom finish aesthetics.
              </p>
              <p>
                Homeowners and commercial property owners customize colors to achieve distinct
                marble-effect metallic floors, choose clean decorative flake systems, or request
                polished concrete. Core capabilities include diamond-blade grinding, material supply,
                installation labor, and crack filling ahead of finishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4 — SERVICE AREA & VERIFIED CONTACT INFORMATION (Soft Blue #E8F2FF) */}
      <section id="contact" className="bg-[#E8F2FF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Houston-Area Service Coverage */}
            <div className="lg:col-span-6 pb-10 lg:pb-0 lg:pr-12 lg:border-r border-[#263443]/15">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Service Coverage
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443]">
                Greater Houston, Texas
              </h2>
              <p className="mt-4 text-base text-[#344456] leading-relaxed">
                Confirmed active work in <strong>Houston, TX</strong> and{' '}
                <strong>The Woodlands, TX</strong>, with residential and commercial flooring
                enquiries welcomed across surrounding Greater Houston communities:
              </p>

              <div className="mt-8 pt-6 border-t border-[#263443]/15 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-medium text-[#263443]">
                {BRAND_INFO.verifiedLocations.map((loc) => (
                  <div key={loc} className="flex items-center gap-2 font-semibold">
                    <MapPin className="w-4 h-4 text-[#2459DC] shrink-0" aria-hidden="true" />
                    <span>{loc}</span>
                  </div>
                ))}
                {BRAND_INFO.surroundingHoustonAreas.map((loc) => (
                  <div key={loc} className="flex items-center gap-2 text-[#344456]">
                    <MapPin className="w-4 h-4 text-[#10B8CE] shrink-0" aria-hidden="true" />
                    <span>{loc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Contact & Official Social Channels */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#10B8CE] mb-3">
                Direct Contact
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443]">
                Call, Text, or Email Epoxy Direct
              </h2>
              <p className="mt-4 text-base text-[#344456] leading-relaxed">
                Send a brief project description by text or call directly for floor measurements and
                color discussions.
              </p>

              <div className="mt-8 pt-6 border-t border-[#263443]/15 space-y-5">
                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xl sm:text-2xl font-display font-bold text-[#263443] hover:text-[#2459DC] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#2459DC] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.primaryPhone}</span>
                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#344456]/75">
                    Primary Call / Text
                  </span>
                </a>

                <a
                  href={BRAND_INFO.secondaryPhoneHref}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xl sm:text-2xl font-display font-bold text-[#263443] hover:text-[#2459DC] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#10B8CE] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.secondaryPhone}</span>
                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#344456]/75">
                    Houston Direct
                  </span>
                </a>

                <a
                  href={BRAND_INFO.emailHref}
                  className="flex items-center gap-4 text-lg font-semibold text-[#263443] hover:text-[#2459DC] transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-[#2459DC] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.email}</span>
                </a>

                <div className="pt-4 flex flex-wrap gap-8 text-sm font-bold uppercase tracking-wider">
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#2459DC] hover:text-[#10B8CE]"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>Instagram {BRAND_INFO.instagramHandle}</span>
                  </a>
                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#263443] hover:text-[#2459DC]"
                  >
                    <span>Facebook &middot; Epoxy Direct Houston TX</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — FULL QUOTATION ENQUIRY FORM (Ice Grey #EDF2F7) */}
      <section className="bg-[#EDF2F7] py-20 lg:py-28 border-t border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <QuoteForm
            id="quote-form"
            heading="Request an Epoxy Direct Quotation"
            subheading="Complete the project details below. Optionally attach photos of your current concrete floor for a faster initial review."
          />
        </div>
      </section>

      {/* FULLSCREEN UNCLUTTERED PORTFOLIO LIGHTBOX */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#101822]/95 flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#55D9E8]">
              {activeLightboxItem.category} &middot; {activeLightboxItem.location}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen preview"
              className="p-2 text-white/80 hover:text-white bg-transparent border-0 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous project photograph"
              className="hidden sm:flex items-center justify-center p-3 text-white/75 hover:text-white bg-transparent border-0 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.title}
              className="max-h-full max-w-full object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % filteredItems.length
                )
              }
              aria-label="Next project photograph"
              className="hidden sm:flex items-center justify-center p-3 text-white/75 hover:text-white bg-transparent border-0 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          <div className="text-white max-w-2xl">
            <h3 className="font-display font-bold text-2xl">{activeLightboxItem.title}</h3>
            <p className="text-sm text-white/80 mt-1">{activeLightboxItem.finishNote}</p>
          </div>
        </div>
      )}
    </div>
  );
};
