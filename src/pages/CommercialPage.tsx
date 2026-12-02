import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { QuoteForm } from '../components/QuoteForm';
import { BRAND_INFO, EPOXY_GALLERY_ITEMS, PageRoute } from '../data/epoxyData';

gsap.registerPlugin(ScrollTrigger);

interface CommercialPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const CommercialPage: React.FC<CommercialPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.com-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.com-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const commercialGallery = EPOXY_GALLERY_ITEMS.filter(
    (item) =>
      item.category === 'Commercial' || item.secondaryCategories?.includes('Commercial')
  );

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* 1. COMMERCIAL HERO — Full-bleed authentic Epoxy Direct commercial suite floor */}
      <section
        id="commercial-epoxy"
        className="relative min-h-[85vh] lg:min-h-[92vh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#1D2B3A]"
      >
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/assets/images/epoxy-direct/commercial/office-suite-black-silver-marble-epoxy.jpg"
            alt="Epoxy Direct commercial office suite obsidian and silver marble-effect epoxy floor"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#101A26]/85 via-[#101A26]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="com-hero-item text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#55D9E8] mb-4">
              Commercial &amp; Concrete Services &middot; Houston, TX
            </p>
            <h1 className="com-hero-item font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-white">
              Professional Flooring Solutions for Commercial Spaces.
            </h1>
            <p className="com-hero-item mt-6 text-base sm:text-xl text-white/90 max-w-2xl leading-relaxed">
              Commercial epoxy coatings, decorative flake systems, diamond-blade grinding, crack
              filling, and polished concrete—delivered with materials and installation labor across
              Houston.
            </p>
            <div className="com-hero-item mt-8 flex flex-wrap items-center gap-8">
              <BorderlessCTA
                label="COMMERCIAL PROJECT ENQUIRY"
                onClick={() =>
                  document.getElementById('commercial-quote')?.scrollIntoView({ behavior: 'smooth' })
                }
                tone="light"
              />
              <BorderlessCTA
                label="VIEW COMMERCIAL WORK"
                route="/our-work"
                onNavigate={onNavigate}
                tone="aqua"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMMERCIAL EPOXY INSTALLATIONS GALLERY SEQUENCE (Pure White #FFFFFF) */}
      <section className="com-reveal bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Commercial Installations
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight">
                Storefronts, offices, studios, and work bays.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-[#344456]">
                Every photograph below is an original Epoxy Direct installation.
              </p>
            </div>
          </div>

          {/* Open editorial asymmetrical grid (zero cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {commercialGallery.slice(0, 6).map((item, idx) => (
              <figure
                key={item.id}
                className={idx === 1 || idx === 4 ? 'lg:mt-12' : ''}
              >
                <div className="overflow-hidden">
                  <ImageWithFallback
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4 pt-3 border-t border-[#263443]/15">
                  <p className="font-display font-semibold text-xl text-[#263443]">{item.title}</p>
                  <p className="mt-1 text-sm text-[#344456]">{item.finishNote}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FLAKE FLOORING SYSTEMS (Soft Blue #E8F2FF) */}
      <section id="commercial-flake" className="com-reveal bg-[#E8F2FF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/flake-systems/grey-charcoal-garage-flake-closeup.jpg"
                alt="Epoxy Direct decorative flake flooring system close-up"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Flake Flooring Systems
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Consistent texture across open concrete spans.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                When a commercial bay, workspace, or service floor calls for clean multi-tone chip
                coverage rather than a high-gloss metallic swirl, our decorative flake systems
                deliver reliable surface traction and easy sweeping.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONCRETE GRINDING & SURFACE PREPARATION (Electric Cobalt Blue #2459DC) */}
      <section id="grinding-prep" className="com-reveal bg-[#2459DC] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#55D9E8] mb-3">
                Surface Preparation
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                Diamond-blade concrete grinding &amp; two-part mixing.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed">
                Proper mechanical preparation comes first. Epoxy Direct performs diamond-blade
                grinding to strip existing surface contaminants and open the concrete slab before
                mixing two-part resin materials and applying the system by squeegee and roller.
              </p>
              <p className="mt-4 text-sm text-white/75">
                Shown: Real Epoxy Direct installation sequence featuring pouring, crew drum mixing,
                color board selection, and spiked-shoe squeegee work.
              </p>
            </div>

            <div className="lg:col-span-6 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/installation-process/epoxy-direct-crew-installation-process.jpg"
                alt="Epoxy Direct crew mixing two-part resin, pouring epoxy, and squeegeeing floor"
                loading="lazy"
                className="w-full aspect-square max-h-[540px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CRACK FILLING & POLISHED CONCRETE EDITORIAL SPREAD (Ice Grey #EDF2F7 & Warm Ivory #FAF8F2) */}
      <section id="crack-filling" className="com-reveal bg-[#EDF2F7] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6 pb-8 lg:pb-0 lg:pr-12 lg:border-r border-[#263443]/15">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C77A45] mb-3">
                Slab Continuity
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Concrete Crack Filling
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                Before any coating or floor system goes down, existing concrete cracks are filled
                and dressed flush with the surrounding slab. Proper crack prep helps eliminate visual
                seams and gives the finished coating or concrete surface a clean, uniform plane.
              </p>
            </div>

            <div id="polished-concrete" className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#10B8CE] mb-3">
                Bare Concrete Finish
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Polished Concrete
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                Polished concrete is not an epoxy coating—it is a mechanical finishing process that
                refines and hones the existing concrete slab itself to showcase natural aggregate,
                concrete tone, and clean sheen without topical resin layers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MATERIALS & LABOUR TRANSPARENCY (Warm Ivory #FAF8F2) */}
      <section className="com-reveal bg-[#FAF8F2] py-16 lg:py-20 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-2">
              Complete Scope
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#263443]">
              Materials and installation labor quoted directly for your slab.
            </h2>
            <p className="mt-3 text-base text-[#344456]">
              Every project estimate accounts for surface grinding, crack filling, resin or flake
              materials, and on-site installation labor based on your actual floor condition.
            </p>
          </div>
          <div className="shrink-0">
            <BorderlessCTA
              label={`CALL ${BRAND_INFO.secondaryPhone}`}
              href={BRAND_INFO.secondaryPhoneHref}
              tone="cobalt"
            />
          </div>
        </div>
      </section>

      {/* 7. COMMERCIAL PROJECT ENQUIRY (Pure White #FFFFFF) */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <QuoteForm
            id="commercial-quote"
            defaultSpace="Commercial"
            defaultProjectType="Commercial Epoxy Flooring"
            heading="Commercial Project Enquiry"
            subheading={`Provide your business name, Houston-area city/ZIP, approximate square footage, and concrete scope—or reach us directly at ${BRAND_INFO.primaryPhone}.`}
          />
        </div>
      </section>
    </div>
  );
};
