import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { QuoteForm } from '../components/QuoteForm';
import { BRAND_INFO, PageRoute, TORGINOL_FLAKE_OPTIONS } from '../data/epoxyData';

gsap.registerPlugin(ScrollTrigger);

interface ResidentialPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ResidentialPage: React.FC<ResidentialPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.res-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.res-reveal').forEach((el) => {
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

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* 1. RESIDENTIAL HERO — Full-bleed authentic Epoxy Direct kitchen marble epoxy installation */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#1D2B3A]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/assets/images/epoxy-direct/residential/kitchen-silver-marble-epoxy-floor.jpg"
            alt="Epoxy Direct custom residential kitchen silver marble-effect epoxy floor and countertops"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#121B26]/85 via-[#121B26]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="res-hero-item text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#55D9E8] mb-4">
              Residential Epoxy Flooring &middot; Houston, TX
            </p>
            <h1 className="res-hero-item font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-white">
              Give Your Space a Floor Worth Looking At.
            </h1>
            <p className="res-hero-item mt-6 text-base sm:text-xl text-white/90 max-w-2xl leading-relaxed">
              From hand-swirled marble-effect epoxy in living spaces and kitchens to full-broadcast
              decorative flake garages, Epoxy Direct tailors custom finishes for Houston homes.
            </p>
            <div className="res-hero-item mt-8 flex flex-wrap items-center gap-8">
              <BorderlessCTA
                label="GET A RESIDENTIAL QUOTE"
                onClick={() =>
                  document.getElementById('residential-quote')?.scrollIntoView({ behavior: 'smooth' })
                }
                tone="light"
              />
              <BorderlessCTA
                label="VIEW RESIDENTIAL GALLERY"
                route="/our-work"
                onNavigate={onNavigate}
                tone="aqua"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CUSTOM MARBLE-EFFECT FLOORING (Warm Ivory #FAF8F2) */}
      <section id="marble-effect" className="res-reveal bg-[#FAF8F2] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C77A45] mb-3">
              Customizable Colors &amp; Marble Veining
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight">
              Custom marble-effect epoxy installations.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
              As shared across our work, Epoxy Direct lets homeowners customize pigment colors to
              create an organic marble effect—flowing seamlessly across garage slabs, kitchens, and
              interior rooms with a glass-like depth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <figure className="lg:col-span-7">
              <div className="overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/epoxy-direct/residential/garage-silver-pearl-marble-epoxy.jpg"
                  alt="Epoxy Direct residential garage silver, charcoal and pearl marble-effect epoxy floor"
                  loading="lazy"
                  className="w-full aspect-[4/5] max-h-[700px] object-cover"
                />
              </div>
              <figcaption className="mt-4 pt-3 border-t border-[#263443]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-display font-semibold text-xl text-[#263443]">
                  Silver, Charcoal &amp; Pearl Garage Marble
                </span>
                <span className="text-sm text-[#344456]">Houston, TX Residential Installation</span>
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 lg:mt-16">
              <div className="overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/epoxy-direct/metallic-marble/crimson-copper-onyx-marble-epoxy.jpg"
                  alt="Epoxy Direct custom crimson, warm copper and onyx metallic epoxy garage floor"
                  loading="lazy"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <figcaption className="mt-4 pt-3 border-t border-[#263443]/15">
                <span className="font-display font-semibold text-xl text-[#263443] block">
                  Crimson, Copper &amp; Onyx Metallic Swirl
                </span>
                <span className="text-sm text-[#344456] mt-1 block">
                  Verified custom pigment blend photographed on site with outdoor tree reflection.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. DECORATIVE FLAKE FLOORING SYSTEMS (Ice Grey #EDF2F7) */}
      <section id="flake-systems" className="res-reveal bg-[#EDF2F7] py-20 lg:py-28 border-t border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Decorative Flake Flooring
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Full-broadcast garage flake systems.
              </h2>
              <p className="mt-5 text-base text-[#344456] leading-relaxed">
                Decorative flake systems give residential garages a crisp, textured architectural
                appearance across both main slabs and raised stem-wall ledges. We work with
                established Torginol flake blends so you can preview verified color combinations
                before installation.
              </p>

              <div className="mt-8 pt-6 border-t border-[#263443]/15">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#344456] mb-4">
                  Featured Epoxy Direct Flake Reference Blends
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 text-sm text-[#263443]">
                  {TORGINOL_FLAKE_OPTIONS.map((item) => (
                    <div key={item.index} className="truncate">
                      <span className="text-xs font-bold text-[#2459DC] mr-1.5 tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-medium">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/flake-systems/residential-garage-flake-floor.jpg"
                alt="Epoxy Direct full residential garage decorative flake floor with raised step curb"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <ImageWithFallback
                src="/assets/images/epoxy-direct/flake-systems/grey-charcoal-garage-flake-closeup.jpg"
                alt="Epoxy Direct close-up texture of grey, charcoal, and white flake floor finish"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover sm:mt-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. STEP-CURB & INTERIOR FLOOR TRANSFORMATIONS (Soft Blue #E8F2FF) */}
      <section className="res-reveal bg-[#E8F2FF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/residential/garage-step-curb-silver-marble-epoxy.jpg"
                alt="Epoxy Direct residential garage transformation in The Woodlands featuring continuous marble-effect step and floor"
                loading="lazy"
                className="w-full aspect-[4/5] max-h-[620px] object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#10B8CE] mb-3">
                Complete Surface Continuity
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Vertical curbs, steps, and seamless edges.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                Attention to transition zones separates an ordinary garage coating from an
                architectural floor. As documented in our Houston and The Woodlands projects, stem
                curbs, door thresholds, and raised concrete ledges are wrapped cleanly in the same
                marble or flake finish.
              </p>
              <div className="mt-8">
                <BorderlessCTA
                  label="SEE MORE COMPLETED PROJECTS"
                  route="/our-work"
                  onNavigate={onNavigate}
                  tone="cobalt"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONCRETE PREPARATION FOR HOMEOWNERS (Pure White #FFFFFF) */}
      <section id="concrete-prep" className="res-reveal bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C77A45] mb-3">
                Before Any Coating Is Poured
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                Concrete grinding &amp; crack filling.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="pb-8 border-b border-[#263443]/15">
                <h3 className="font-display font-bold text-2xl text-[#263443]">
                  Diamond-Blade Concrete Grinding
                </h3>
                <p className="mt-2.5 text-base text-[#344456] leading-relaxed">
                  Existing residential concrete often carries surface sealers, oil stains, or
                  slick troweled paste. Mechanical diamond-blade grinding removes weak surface
                  residue and prepares a clean profile so the epoxy system bonds directly to the
                  slab.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-[#263443]">
                  Filling Surface Cracks
                </h3>
                <p className="mt-2.5 text-base text-[#344456] leading-relaxed">
                  Visible hairline and slab cracks are cleaned and filled ahead of the base coat,
                  helping create a smooth, continuous finished floor across garages and interior rooms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GET A RESIDENTIAL QUOTE (Electric Cobalt Blue #2459DC) */}
      <section className="bg-[#2459DC] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <QuoteForm
            id="residential-quote"
            defaultSpace="Residential"
            defaultProjectType="Residential Epoxy Flooring"
            darkSurface
            heading="Get a Residential Floor Quote"
            subheading={`Share your desired finish, approximate square footage, and Houston-area address, or call ${BRAND_INFO.primaryPhone} directly.`}
          />
        </div>
      </section>
    </div>
  );
};
