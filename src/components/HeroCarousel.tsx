import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Phone } from 'lucide-react';
import { HERO_SLIDES, STUDIO_INFO } from '../data/seedData';
import { getImageUrl } from '@/src/utils/imageHelper';
interface HeroCarouselProps {
  onExplorePackages: (categoryId?: string) => void;
  onOpenBuilder: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onExplorePackages,
  onOpenBuilder,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="relative pt-4 pb-8 sm:pt-12 sm:pb-14 border-b border-[#E5DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1-Tap Mobile Quick Jump Strip (No Scroll Needed) */}
        <div className="md:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-4 border-b border-[#E5DACB]">
          <button
            type="button"
            onClick={() => onExplorePackages(currentSlide.categoryFocus)}
            className="px-3.5 py-2 rounded-xl bg-[#1F1A17] text-[#FFFDF9] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Event Packages
          </button>
          <button
            type="button"
            onClick={onOpenBuilder}
            className="px-3.5 py-2 rounded-xl bg-[#8B6B4A] text-[#FFFDF9] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quotation Builder
          </button>
          <a
            href="#portraits-packages"
            className="px-3.5 py-2 rounded-xl bg-[#FFFDF9] border border-[#E5DACB] text-[#1F1A17] text-xs font-semibold whitespace-nowrap shrink-0"
          >
            Portraits
          </a>
          <a
            href="#camera-drone"
            className="px-3.5 py-2 rounded-xl bg-[#FFFDF9] border border-[#E5DACB] text-[#1F1A17] text-xs font-semibold whitespace-nowrap shrink-0"
          >
            Drone &amp; Angles
          </a>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 sm:py-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#8B6B4A]">
                <span>{STUDIO_INFO.name}</span>
                <span aria-hidden="true">·</span>
                <span>{currentSlide.kicker}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{STUDIO_INFO.contact}</span>
              </div>

              <h1 className="font-editorial mt-3 sm:mt-4 text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1F1A17] text-balance">
                {currentSlide.title}
              </h1>

              <p className="mt-3 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#5E5248] max-w-xl">
                {currentSlide.subtitle}
              </p>

              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenBuilder}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#8B6B4A] hover:bg-[#705437] text-[#FFFDF9] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F1A17]"
                >
                  Build Quotation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onExplorePackages(currentSlide.categoryFocus)}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-[#1F1A17] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Packages
                </button>
              </div>
            </div>

            {/* Carousel Controls & Camera EXIF Metadata */}
            <div className="mt-8 pt-6 border-t border-[#E5DACB] flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#847568] tabular-nums">
                  {currentSlide.cameraMeta}
                </p>
                <div className="flex items-center gap-2 pt-1" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show slide ${idx + 1}: ${slide.kicker}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-8 bg-[#8B6B4A]'
                          : 'w-3 bg-[#D8CBB8] hover:bg-[#B8A68E]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="w-11 h-11 rounded-full border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] flex items-center justify-center text-[#1F1A17] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="w-11 h-11 rounded-full border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] flex items-center justify-center text-[#1F1A17] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Carousel Photography Stage */}
          <div className="lg:col-span-7 relative">
            <div className="relative h-[320px] sm:h-[420px] lg:h-full lg:min-h-[480px] w-full rounded-2xl overflow-hidden bg-[#EAE0D0] border border-[#E5DACB]">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-105 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={getImageUrl(slide.image)}
                    alt={`${slide.title} — ${STUDIO_INFO.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/80 via-[#1F1A17]/20 to-transparent" />
                </div>
              ))}

              {/* Subtle Viewfinder Frame Corner Markers */}
              <div className="pointer-events-none absolute inset-4 z-20 flex flex-col justify-between">
                <div className="flex justify-between">
                  <span className="w-5 h-5 border-t-2 border-l-2 border-[#FFFDF9]/55 rounded-tl-sm" />
                  <span className="w-5 h-5 border-t-2 border-r-2 border-[#FFFDF9]/55 rounded-tr-sm" />
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="text-[#FFFDF9]">
                    <p className="text-xs font-medium text-[#F3ECE0]/85">
                      {STUDIO_INFO.name} · Frame 0{activeIndex + 1} / 0{HERO_SLIDES.length}
                    </p>
                    <p className="font-editorial text-xl sm:text-2xl font-medium">
                      {currentSlide.kicker}
                    </p>
                  </div>
                  <a
                    href={`tel:${STUDIO_INFO.contact}`}
                    className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFDF9]/90 text-[#1F1A17] text-xs font-semibold hover:bg-[#FFFDF9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8B6B4A]" />
                    <span className="font-mono tabular-nums">{STUDIO_INFO.contact}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Proof & Studio Highlights Row */}
        <div className="mt-10 pt-8 border-t border-[#E5DACB] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1F1A17] tabular-nums">
              450+
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#5E5248]">
              Weddings &amp; Celebrations Framed
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1F1A17] tabular-nums">
              14+
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#5E5248]">
              Dedicated Event Portrait Styles
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1F1A17]">
              4K Cinema &amp; Drone
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#5E5248]">
              Stabilized Aerial &amp; Prime Rig
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1F1A17] font-mono tabular-nums">
              {STUDIO_INFO.contact}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#5E5248]">
              Direct Studio Concierge &amp; WhatsApp
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Ribbon */}
      <div className="mt-10 border-t border-[#E5DACB] bg-[#F3ECE0] py-3 overflow-hidden">
        <div className="animate-marquee text-xs font-medium tracking-wide text-[#5E5248] whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6">
              <span>RUTIK Photography</span>
              <span aria-hidden="true">·</span>
              <span>Wedding &amp; Bridal Portraits</span>
              <span aria-hidden="true">·</span>
              <span>Haldi &amp; Sangeet Cinema</span>
              <span aria-hidden="true">·</span>
              <span>4K Aerial Drone Coverage</span>
              <span aria-hidden="true">·</span>
              <span>Maternity &amp; Family Stories</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Booking Desk: {STUDIO_INFO.contact}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
