import React, { useMemo, useState } from 'react';
import {
  Check,
  Eye,
  Maximize2,
  MessageCircle,
  Sparkles,
  X,
  ArrowRight,
  Camera,
  ChevronDown,
} from 'lucide-react';
import { EventCategory, Facility, PackageTemplate, PackageTier } from '../types/studio';
import { STUDIO_INFO } from '../data/seedData';
import {
  formatINR,
  formatPackageTemplateShareMessage,
  getWhatsAppShareUrl,
} from '../utils/studioStorage';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getImageUrl } from '@/src/utils/imageHelper';
interface PortraitCategoryShowcaseProps {
  categories: EventCategory[];
  packages: PackageTemplate[];
  facilities: Facility[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  onCustomizeTemplate: (categoryId: string, pkg: PackageTemplate) => void;
  onPreviewTemplate: (category: EventCategory, pkg: PackageTemplate) => void;
}

const PORTRAIT_FEATURE_CARDS = [
  {
    id: 'pf-1',
    title: 'Bridal Ivory & Antique Gold',
    category: 'Wedding',
    meta: '85mm · f/1.4 · Window Daylight',
    image: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
  },
  {
    id: 'pf-2',
    title: 'Colonnade Golden Walk',
    category: 'Engagement & Pre-Wedding',
    meta: '50mm · f/1.4 · Sunset Rim',
    image: '/src/assets/images/portrait_prewedding_couple_1797535129623.jpg',
  },
  {
    id: 'pf-3',
    title: 'Serene Motherhood Light',
    category: 'Maternity Shoot',
    meta: '85mm · f/1.8 · Linen Studio',
    image: '/src/assets/images/portrait_maternity_cream_1797535128915.jpg',
  },
];

export const PortraitCategoryShowcase: React.FC<PortraitCategoryShowcaseProps> = ({
  categories,
  packages,
  facilities,
  selectedCategoryId,
  onSelectCategory,
  onCustomizeTemplate,
  onPreviewTemplate,
}) => {
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    subtitle: string;
    meta: string;
    image: string;
  } | null>(null);
  const [selectedTierFilter, setSelectedTierFilter] = useState<PackageTier | 'All'>('All');
  const [mobileActiveTier, setMobileActiveTier] = useState<PackageTier>('Gold');

  const sectionReveal = useScrollReveal();
  const portraitsReveal = useScrollReveal();

  const activeCategories = useMemo(
    () =>
      categories
        .filter((c) => c.active)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const currentCategory =
    activeCategories.find((c) => c.id === selectedCategoryId) || activeCategories[0];

  const facilityMap = useMemo(() => {
    const map = new Map<string, Facility>();
    facilities.forEach((f) => map.set(f.id, f));
    return map;
  }, [facilities]);

  const allCategoryPackages = useMemo(() => {
    if (!currentCategory) return [];
    const tiersOrder: Record<PackageTier, number> = { Silver: 1, Gold: 2, Platinum: 3 };
    return packages
      .filter((p) => p.categoryId === currentCategory.id && p.active)
      .sort((a, b) => tiersOrder[a.tier] - tiersOrder[b.tier]);
  }, [packages, currentCategory]);

  const filteredDesktopPackages = useMemo(
    () =>
      allCategoryPackages.filter(
        (p) => selectedTierFilter === 'All' || p.tier === selectedTierFilter
      ),
    [allCategoryPackages, selectedTierFilter]
  );

  const mobileSelectedPackage = useMemo(
    () =>
      allCategoryPackages.find((p) => p.tier === mobileActiveTier) ||
      allCategoryPackages[0],
    [allCategoryPackages, mobileActiveTier]
  );

  const renderPackageCard = (pkg: PackageTemplate, compactMobile = false) => {
    if (!currentCategory) return null;
    const includedFacilities = pkg.selectedFacilityIds
      .map((id) => facilityMap.get(id))
      .filter((f): f is Facility => Boolean(f && f.active));
    const whatsappText = formatPackageTemplateShareMessage(
      currentCategory.name,
      pkg,
      includedFacilities.map((f) => f.name)
    );
    const isGold = pkg.tier === 'Gold';
    const isPlatinum = pkg.tier === 'Platinum';

    return (
      <div
        key={pkg.id}
        className={`rounded-2xl ${
          compactMobile ? 'p-4 sm:p-5' : 'p-6'
        } flex flex-col justify-between border transition-all ${
          isPlatinum
            ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
            : isGold
            ? 'bg-[#FFFDF9] text-[#1F1A17] border-[#8B6B4A] shadow-sm'
            : 'bg-[#FFFDF9] text-[#1F1A17] border-[#E5DACB]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-semibold tracking-wide ${
                  isPlatinum ? 'text-[#E5C58A]' : 'text-[#8B6B4A]'
                }`}
              >
                {pkg.tier} Tier
              </span>
              {isGold && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8B6B4A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Popular
                </span>
              )}
            </div>
            {compactMobile && (
              <p
                className={`font-mono text-2xl font-semibold tabular-nums ${
                  isPlatinum ? 'text-[#FFFDF9]' : 'text-[#1F1A17]'
                }`}
              >
                {formatINR(pkg.basePrice)}
              </p>
            )}
          </div>

          <h3 className="font-editorial text-2xl font-semibold mt-1">{pkg.name}</h3>

          {!compactMobile && (
            <p
              className={`font-mono text-3xl font-semibold mt-3 tabular-nums ${
                isPlatinum ? 'text-[#FFFDF9]' : 'text-[#1F1A17]'
              }`}
            >
              {formatINR(pkg.basePrice)}
            </p>
          )}

          <p
            className={`mt-1.5 text-xs leading-relaxed ${
              isPlatinum ? 'text-[#E5DACB]' : 'text-[#5E5248]'
            }`}
          >
            {pkg.description}
          </p>

          <ul
            className={`mt-4 pt-3 border-t ${
              compactMobile ? 'grid grid-cols-2 gap-x-3 gap-y-2' : 'space-y-2.5'
            } text-xs ${
              isPlatinum
                ? 'border-[#3A312B] text-[#F3ECE0]'
                : 'border-[#E5DACB] text-[#1F1A17]'
            }`}
          >
            {includedFacilities.map((fac) => (
              <li key={fac.id} className="flex items-start gap-1.5">
                <Check
                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                    isPlatinum ? 'text-[#E5C58A]' : 'text-[#8B6B4A]'
                  }`}
                />
                <span className="leading-snug">{fac.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* View, Customize & WhatsApp Share Actions */}
        <div className="mt-5 pt-4 border-t border-current/10 space-y-2">
          <button
            type="button"
            onClick={() => onCustomizeTemplate(currentCategory.id, pkg)}
            className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isPlatinum
                ? 'bg-[#B88B4A] hover:bg-[#9E7439] text-[#FFFDF9]'
                : 'bg-[#1F1A17] hover:bg-[#3A312B] text-[#FFFDF9]'
            }`}
          >
            Customize Quotation
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPreviewTemplate(currentCategory, pkg)}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                isPlatinum
                  ? 'border-[#3A312B] text-[#FAF6EF] hover:bg-[#2C2521]'
                  : 'border-[#E5DACB] text-[#1F1A17] hover:bg-[#F3ECE0]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              View Quote
            </button>

            <a
              href={getWhatsAppShareUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                isPlatinum
                  ? 'border-[#3A312B] text-[#E5C58A] hover:bg-[#2C2521]'
                  : 'border-[#E5DACB] text-[#2F6F4E] hover:bg-[#EEF6F0]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="portraits-packages" className="py-10 sm:py-20 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Curated Portrait Gallery (Horizontal Swipe Strip on Mobile, 3-Col Grid on Desktop) */}
        <div
          ref={portraitsReveal.ref}
          className={`camera-reveal ${portraitsReveal.isVisible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8B6B4A]">
                Signature Portraits · {STUDIO_INFO.name}
              </p>
              <h2 className="font-editorial mt-1.5 text-2xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17] text-balance">
                Editorial Portraits Crafted in Warm Natural Light
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5E5248] max-w-md">
              Tap any portrait to inspect full detail, or swipe across our signature looks.
            </p>
          </div>

          <div className="mt-6 sm:mt-10 flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">
            {PORTRAIT_FEATURE_CARDS.map((card) => (
              <article
                key={card.id}
                className="w-[74vw] sm:w-[54vw] md:w-auto shrink-0 snap-center group rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] overflow-hidden transition-transform duration-300 md:hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: card.title,
                      subtitle: card.category,
                      meta: card.meta,
                      image: card.image,
                    })
                  }
                  className="relative block w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-[#EAE0D0] cursor-pointer"
                >
                  <img
                    src={getImageUrl(card.image)}
                    alt={`${card.title} — ${STUDIO_INFO.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/70 via-transparent to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFDF9]/90 text-[#1F1A17] flex items-center justify-center md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <div className="absolute bottom-3.5 left-4 right-4 text-left text-[#FFFDF9]">
                    <p className="text-[11px] sm:text-xs text-[#E5DACB]">
                      {card.category} · <span className="font-mono">{card.meta}</span>
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-medium mt-0.5">
                      {card.title}
                    </h3>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Mobile-First Category & Silver / Gold / Platinum Packages Explorer */}
        <div
          id="category-packages"
          ref={sectionReveal.ref}
          className={`scroll-mt-20 mt-10 sm:mt-16 pt-10 sm:pt-14 border-t border-[#E5DACB] camera-reveal ${
            sectionReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8B6B4A]">
                Category-Wise Quotation Templates
              </p>
              <h2 className="font-editorial mt-1 text-2xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17] text-balance">
                Select an Event Category &amp; Inspect Silver, Gold &amp; Platinum Packages
              </h2>
            </div>

            {/* Desktop Tier Segmented Filter */}
            <div className="hidden md:inline-flex items-center gap-1 p-1 bg-[#F3ECE0] border border-[#E5DACB] rounded-xl self-start">
              {(['All', 'Silver', 'Gold', 'Platinum'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTierFilter(tier)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTierFilter === tier
                      ? 'bg-[#FFFDF9] text-[#1F1A17] shadow-sm'
                      : 'text-[#5E5248] hover:text-[#1F1A17]'
                  }`}
                >
                  {tier === 'All' ? 'All Tiers' : tier}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile: 1-Tap Native Dropdown + Single-Row Swipe Strip (Zero Vertical Stacking!) */}
          <div className="mt-4 md:hidden space-y-2.5">
            <div className="relative">
              <label htmlFor="mobile-category-select" className="sr-only">
                Select Event Category
              </label>
              <select
                id="mobile-category-select"
                value={currentCategory?.id || ''}
                onChange={(e) => onSelectCategory(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-[#1F1A17] text-[#FFFDF9] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#8B6B4A]"
              >
                {activeCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    Event: {cat.name} — {cat.tagline}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none w-4 h-4 text-[#E5C58A] absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Quick event category strip"
            >
              {activeCategories.map((cat) => {
                const isSelected = currentCategory?.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#8B6B4A] text-[#FFFDF9] border-[#8B6B4A]'
                        : 'bg-[#FFFDF9] text-[#5E5248] border-[#E5DACB]'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop: Clean Wrapped Category Tabs */}
          <div
            className="hidden md:flex mt-7 flex-wrap gap-2"
            role="tablist"
            aria-label="Event categories"
          >
            {activeCategories.map((cat) => {
              const isSelected = currentCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
                      : 'bg-[#FFFDF9] text-[#5E5248] border-[#E5DACB] hover:border-[#8B6B4A] hover:text-[#1F1A17]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {currentCategory && (
            <>
              {/* MOBILE COMPACT VIEW: Mini Portrait Banner + 1-Tap Silver/Gold/Platinum Switcher + Single Package Card */}
              <div className="mt-4 md:hidden space-y-3">
                {/* Compact Horizontal Category Portrait Bar */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: currentCategory.name,
                        subtitle: currentCategory.tagline,
                        meta: currentCategory.cameraMeta,
                        image: currentCategory.portraitImage,
                      })
                    }
                    className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#EAE0D0] shrink-0 cursor-pointer"
                    aria-label={`View ${currentCategory.name} portrait`}
                  >
                    <img
                      src={getImageUrl(currentCategory.portraitImage)}
                      alt={`${currentCategory.name} portrait — ${STUDIO_INFO.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[#1F1A17]/75 text-[#FFFDF9] flex items-center justify-center">
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </button>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-editorial text-xl font-semibold text-[#1F1A17] truncate">
                      {currentCategory.name}
                    </h3>
                    <p className="text-xs font-medium text-[#8B6B4A] truncate">
                      {currentCategory.tagline}
                    </p>
                    <p className="text-[11px] text-[#5E5248] line-clamp-2 mt-0.5">
                      {currentCategory.description}
                    </p>
                  </div>
                </div>

                {/* 1-Tap Mobile Package Tier Selector (Shows Price Right on the Tab!) */}
                {allCategoryPackages.length > 0 && (
                  <div
                    className="grid grid-cols-3 gap-2"
                    role="tablist"
                    aria-label="Package tiers"
                  >
                    {allCategoryPackages.map((pkg) => {
                      const isActive = mobileSelectedPackage?.id === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setMobileActiveTier(pkg.tier)}
                          className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17] shadow-sm'
                              : 'bg-[#FFFDF9] text-[#1F1A17] border-[#E5DACB]'
                          }`}
                        >
                          <p
                            className={`text-[11px] font-semibold ${
                              isActive ? 'text-[#E5C58A]' : 'text-[#8B6B4A]'
                            }`}
                          >
                            {pkg.tier}
                          </p>
                          <p className="font-mono text-xs sm:text-sm font-semibold mt-0.5 tabular-nums">
                            {formatINR(pkg.basePrice)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Single Active Package Card (No Vertical Scrolling!) */}
                {mobileSelectedPackage ? (
                  renderPackageCard(mobileSelectedPackage, true)
                ) : (
                  <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 text-center">
                    <Camera className="w-7 h-7 text-[#8B6B4A] mx-auto mb-2" />
                    <p className="font-editorial text-xl font-semibold text-[#1F1A17]">
                      No active packages for {currentCategory.name}
                    </p>
                  </div>
                )}
              </div>

              {/* DESKTOP VIEW: Portrait Card + 3 Side-by-Side Packages */}
              <div className="hidden md:grid mt-8 grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Category Portrait Card */}
                <div className="lg:col-span-4 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: currentCategory.name,
                        subtitle: currentCategory.tagline,
                        meta: currentCategory.cameraMeta,
                        image: currentCategory.portraitImage,
                      })
                    }
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE0D0] group cursor-pointer"
                  >
                    <img
                      src={getImageUrl(currentCategory.portraitImage)}
                      alt={`${currentCategory.name} portrait — ${STUDIO_INFO.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-left text-[#FFFDF9]">
                      <p className="font-mono text-xs text-[#E5DACB]">
                        {currentCategory.cameraMeta}
                      </p>
                      <h3 className="font-editorial text-3xl font-semibold mt-0.5">
                        {currentCategory.name}
                      </h3>
                    </div>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#8B6B4A]">
                        {currentCategory.tagline}
                      </p>
                      <p className="mt-2 text-sm text-[#5E5248] leading-relaxed">
                        {currentCategory.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E5DACB] flex items-center justify-between text-xs text-[#847568]">
                      <span>{STUDIO_INFO.name}</span>
                      <span className="font-mono tabular-nums">{STUDIO_INFO.contact}</span>
                    </div>
                  </div>
                </div>

                {/* Silver / Gold / Platinum Package Cards */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {filteredDesktopPackages.length === 0 ? (
                    <div className="md:col-span-3 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-10 text-center flex flex-col items-center justify-center">
                      <Camera className="w-8 h-8 text-[#8B6B4A] mb-3" />
                      <p className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                        No active packages for this filter
                      </p>
                      <p className="mt-1 text-sm text-[#5E5248]">
                        Switch the tier filter or configure packages in Studio Admin.
                      </p>
                    </div>
                  ) : (
                    filteredDesktopPackages.map((pkg) => renderPackageCard(pkg, false))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1F1A17]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#E5DACB]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1F1A17]/80 text-[#FFFDF9] hover:bg-[#1F1A17] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-[#1F1A17] max-h-[75vh] flex items-center justify-center">
                <img
                  src={getImageUrl(lightboxItem.image)}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="md:col-span-4 p-6 flex flex-col justify-between bg-[#FAF6EF]">
                <div>
                  <p className="text-xs font-semibold text-[#8B6B4A]">{lightboxItem.subtitle}</p>
                  <h3 className="font-editorial text-3xl font-semibold text-[#1F1A17] mt-1">
                    {lightboxItem.title}
                  </h3>
                  <p className="font-mono text-xs text-[#847568] mt-3">{lightboxItem.meta}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5DACB] space-y-2 text-xs text-[#5E5248]">
                  <p className="font-semibold text-[#1F1A17]">{STUDIO_INFO.name}</p>
                  <p>Direct Contact: {STUDIO_INFO.contact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
