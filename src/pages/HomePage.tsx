import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRAND_INFO, EPOXY_GALLERY_ITEMS, PageRoute, TORGINOL_FLAKE_OPTIONS } from '../data/epoxyData';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-parallax-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-band').forEach((band) => {
        gsap.from(band, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: band,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const metallicShowcase = EPOXY_GALLERY_ITEMS.filter((i) =>
    ['crimson-copper-marble', 'emerald-shop-bay', 'violet-gold-studio', 'garage-silver-pearl', 'violet-hallway'].includes(i.id)
  );

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* 1. FULL-WIDTH CINEMATIC HERO — Authentic Epoxy Direct Electric Cobalt & Silver Marble Floor */}
      <section className="hero-section relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 lg:pb-28 pt-32 overflow-hidden bg-[#1D2B3A]">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="/assets/images/epoxy-direct/commercial/cobalt-blue-silver-metallic-lobby.jpg"
            alt="Epoxy Direct electric cobalt blue and metallic silver marble-effect epoxy floor installation in Houston, TX"
            className="hero-parallax-img w-full h-[112%] -top-[4%] relative object-cover object-center"
          />
          {/* Local bottom-left readability scrim only — keeps vibrant floor reflections exposed */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#101A26]/85 via-[#101A26]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="hero-stagger text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#55D9E8] mb-4">
              Epoxy Direct &middot; Houston, Texas
            </p>
            <h1 className="hero-stagger font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-white">
              Transform Your Floor. Elevate Your Space.
            </h1>
            <p className="hero-stagger mt-6 text-base sm:text-xl text-white/90 max-w-2xl leading-relaxed font-normal">
              Professionally installed epoxy flooring, customizable marble-effect finishes,
              decorative flake systems, and concrete preparation for residential and commercial
              spaces across the Houston area.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-8 sm:gap-12">
              <BorderlessCTA
                label="GET A FLOOR QUOTE"
                route="/our-work"
                hash="#quote-form"
                onNavigate={onNavigate}
                tone="light"
              />
              <BorderlessCTA
                label="EXPLORE OUR FLOORING"
                route="/our-work"
                onNavigate={onNavigate}
                tone="aqua"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & FLOORING EXPERTISE (Warm Ivory #FAF8F2) */}
      <section className="reveal-band bg-[#FAF8F2] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 bg-[#263443] py-12 px-8 sm:px-12 flex flex-col items-center justify-center text-center">
              <ImageWithFallback
                src={BRAND_INFO.logoLightSrc}
                alt="Epoxy Direct Official Brand Mark — Simple | Timeless"
                className="w-64 sm:w-72 h-auto object-contain"
              />
              <p className="mt-6 text-xs tracking-[0.16em] uppercase text-[#AEB9C6]">
                Houston, TX &middot; Residential &amp; Commercial
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Built on Craft &amp; Surface Preparation
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight leading-[1.05]">
                Seamless architectural epoxy and prepared concrete finishes.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#344456] leading-relaxed max-w-2xl">
                {BRAND_INFO.facebookDescription} {BRAND_INFO.instagramDescription}
              </p>

              <div className="mt-10 pt-8 border-t border-[#263443]/15 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#263443]">
                    Marble-Effect Epoxy
                  </h3>
                  <p className="mt-1.5 text-sm text-[#344456] leading-relaxed">
                    Customizable metallic pigment blends hand-worked for one-of-a-kind depth.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#263443]">
                    Flake Systems
                  </h3>
                  <p className="mt-1.5 text-sm text-[#344456] leading-relaxed">
                    Full decorative chip broadcast for residential garages and commercial bays.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#263443]">
                    Grind, Fill &amp; Polish
                  </h3>
                  <p className="mt-1.5 text-sm text-[#344456] leading-relaxed">
                    Diamond-blade concrete grinding, crack filling, and polished concrete floors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. METALLIC & MARBLE-EFFECT HORIZONTAL GALLERY SEQUENCE (Electric Cobalt #2459DC) */}
      <section className="reveal-band bg-[#2459DC] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#55D9E8] mb-3">
              Custom Metallic Pigments
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-2xl">
              Customize your colors to create a signature marble effect.
            </h2>
          </div>
          <BorderlessCTA
            label="VIEW FULL PORTFOLIO"
            route="/our-work"
            onNavigate={onNavigate}
            tone="light"
          />
        </div>

        {/* Unboxed horizontal photography sequence */}
        <div className="flex gap-6 lg:gap-8 overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-12 pb-4 snap-x snap-mandatory">
          {metallicShowcase.map((item) => (
            <figure
              key={item.id}
              className="snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[32vw] flex flex-col"
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#1B42A8]">
                <ImageWithFallback
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 pt-3 border-t border-white/25">
                <p className="font-display font-semibold text-xl text-white">{item.title}</p>
                <p className="mt-1 text-sm text-white/80">
                  {item.category} &middot; {item.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 4. DECORATIVE FLAKE SYSTEMS SHOWCASE (Pure White #FFFFFF) */}
      <section className="reveal-band bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/flake-systems/grey-charcoal-garage-flake-closeup.jpg"
                alt="Epoxy Direct full-broadcast decorative flake garage floor close-up"
                loading="lazy"
                className="w-full h-[460px] lg:h-full max-h-[680px] object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#10B8CE] mb-3">
                  Decorative Flake Systems
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#263443] tracking-tight">
                  Textured chip blends built for garages, workshops, and utility floors.
                </h2>
                <p className="mt-5 text-base text-[#344456] leading-relaxed">
                  Epoxy Direct installs multi-tone Torginol flake blends including Domino, Orbit,
                  Gravel, Nightfall, Coyote, and Tidal Wave—broadcast evenly over prepared slabs
                  and sealed for clean maintenance.
                </p>

                <div className="mt-8 pt-6 border-t border-[#263443]/15 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#263443]">
                  {TORGINOL_FLAKE_OPTIONS.slice(0, 8).map((blend) => (
                    <div key={blend.index} className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#2459DC] tabular-nums">
                        {blend.index}.
                      </span>
                      <span className="font-medium">{blend.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#263443]/15 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
                <BorderlessCTA
                  label="RESIDENTIAL FLAKE FLOORS"
                  route="/residential"
                  hash="#flake-systems"
                  onNavigate={onNavigate}
                  tone="cobalt"
                />
                <BorderlessCTA
                  label="COMMERCIAL SYSTEMS"
                  route="/commercial"
                  hash="#commercial-flake"
                  onNavigate={onNavigate}
                  tone="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESIDENTIAL & COMMERCIAL ASYMMETRIC EDITORIAL SPLIT (Soft Blue #E8F2FF) */}
      <section className="reveal-band bg-[#E8F2FF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Residential Column */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/epoxy-direct/residential/kitchen-silver-marble-epoxy-floor.jpg"
                  alt="Epoxy Direct residential kitchen marble-effect epoxy floor and countertops"
                  loading="lazy"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="mt-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC]">
                  Residential Spaces
                </p>
                <h3 className="mt-2 font-display font-bold text-3xl text-[#263443]">
                  Kitchens, Living Spaces &amp; Custom Garages
                </h3>
                <p className="mt-3 text-base text-[#344456] leading-relaxed">
                  From silver-grey marbled kitchen floors to multi-level garage flake installations
                  and perimeter stem-wall curbs, every residential floor is customized to the home.
                </p>
                <div className="mt-5">
                  <BorderlessCTA
                    label="RESIDENTIAL FLOORING"
                    route="/residential"
                    onNavigate={onNavigate}
                    tone="cobalt"
                  />
                </div>
              </div>
            </div>

            {/* Commercial Column — Offset downwards for asymmetric editorial balance */}
            <div className="lg:col-span-6 lg:mt-20">
              <div className="overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/epoxy-direct/commercial/office-suite-black-silver-marble-epoxy.jpg"
                  alt="Epoxy Direct commercial office suite obsidian and platinum marble-effect epoxy floor"
                  loading="lazy"
                  className="w-full aspect-[4/5] max-h-[620px] object-cover"
                />
              </div>
              <div className="mt-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#10B8CE]">
                  Commercial Environments
                </p>
                <h3 className="mt-2 font-display font-bold text-3xl text-[#263443]">
                  Suites, Storefronts, Studios &amp; Shop Bays
                </h3>
                <p className="mt-3 text-base text-[#344456] leading-relaxed">
                  High-gloss metallic marble finishes, decorative flake bays, concrete grinding,
                  and polished concrete delivered with materials and experienced installation labor.
                </p>
                <div className="mt-5">
                  <BorderlessCTA
                    label="COMMERCIAL FLOORING"
                    route="/commercial"
                    onNavigate={onNavigate}
                    tone="dark"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SURFACE PREPARATION, DIAMOND GRINDING, CRACK FILLING & POLISHED CONCRETE (Ice Grey #EDF2F7) */}
      <section className="reveal-band bg-[#EDF2F7] py-20 lg:py-28 border-t border-b border-[#263443]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C77A45] mb-3">
                Preparation &amp; Concrete Services
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight">
                Diamond-blade grinding, crack filling, and polished concrete.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                Every lasting floor starts beneath the finish coat. Epoxy Direct handles mechanical
                concrete preparation, crack filling, two-part resin mixing, and complete material
                plus labor execution—as well as natural polished concrete finishes.
              </p>
              <div className="mt-7">
                <BorderlessCTA
                  label="CONCRETE SERVICES &amp; PREP"
                  route="/commercial"
                  hash="#grinding-prep"
                  onNavigate={onNavigate}
                  tone="cobalt"
                />
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/installation-process/epoxy-direct-crew-installation-process.jpg"
                alt="Epoxy Direct crew pouring metallic epoxy, mixing two-part resin drums, sample board wall, and squeegee application"
                loading="lazy"
                className="w-full aspect-square max-h-[540px] object-cover"
              />
            </div>
          </div>

          {/* Hairline-divided 4-step editorial row (zero boxes) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-[#263443]/15">
            <div className="lg:pr-6 lg:border-r border-[#263443]/12">
              <span className="text-xs font-bold text-[#2459DC] tabular-nums">01.</span>
              <h3 className="mt-2 font-display font-bold text-xl text-[#263443]">
                Diamond-Blade Grinding
              </h3>
              <p className="mt-2 text-sm text-[#344456] leading-relaxed">
                Mechanical surface profiling opens concrete pores before epoxy or flake coats are applied.
              </p>
            </div>
            <div className="lg:pr-6 lg:border-r border-[#263443]/12">
              <span className="text-xs font-bold text-[#2459DC] tabular-nums">02.</span>
              <h3 className="mt-2 font-display font-bold text-xl text-[#263443]">
                Cracks Filled
              </h3>
              <p className="mt-2 text-sm text-[#344456] leading-relaxed">
                Existing surface cracks are filled and smoothed prior to system installation.
              </p>
            </div>
            <div className="lg:pr-6 lg:border-r border-[#263443]/12">
              <span className="text-xs font-bold text-[#2459DC] tabular-nums">03.</span>
              <h3 className="mt-2 font-display font-bold text-xl text-[#263443]">
                Material &amp; Labor
              </h3>
              <p className="mt-2 text-sm text-[#344456] leading-relaxed">
                Resin materials, pigment blends, decorative flakes, and skilled installation crew included.
              </p>
            </div>
            <div>
              <span className="text-xs font-bold text-[#2459DC] tabular-nums">04.</span>
              <h3 className="mt-2 font-display font-bold text-xl text-[#263443]">
                Polished Concrete
              </h3>
              <p className="mt-2 text-sm text-[#344456] leading-relaxed">
                Natural honed and polished bare-concrete finishing available for commercial or residential slabs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BEFORE & AFTER TRANSFORMATION FEATURE + SERVICE COVERAGE CTA (Warm Ivory #FAF8F2) */}
      <section className="reveal-band bg-[#FAF8F2] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 overflow-hidden">
              <ImageWithFallback
                src="/assets/images/epoxy-direct/residential/garage-step-curb-silver-marble-epoxy.jpg"
                alt="Completed Epoxy Direct residential garage floor with silver marble-effect epoxy across floor and curb"
                loading="lazy"
                className="w-full aspect-[4/5] max-h-[600px] object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2459DC] mb-3">
                Serving Greater Houston, Texas
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#263443] tracking-tight">
                Ready for an honest floor evaluation in Houston?
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#344456] leading-relaxed">
                Active across Houston and The Woodlands, with enquiries welcomed from surrounding
                communities including Cypress, Pasadena, Humble, Texas City, and Lake Conroe Forest.
              </p>

              <div className="mt-8 pt-6 border-t border-[#263443]/15 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
                <BorderlessCTA
                  label="GET A FLOOR QUOTE"
                  route="/our-work"
                  hash="#quote-form"
                  onNavigate={onNavigate}
                  tone="cobalt"
                />
                <BorderlessCTA
                  label="CALL +1 832-338-0583"
                  href={BRAND_INFO.primaryPhoneHref}
                  tone="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
