import { useEffect, useState } from 'react';
import { Navbar, ActiveSection } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { DroneCameraShowcase } from './components/DroneCameraShowcase';
import { PortraitCategoryShowcase } from './components/PortraitCategoryShowcase';
import { QuotationBuilder, createEventItemFromPackage } from './components/QuotationBuilder';
import { QuotationPreviewModal } from './components/QuotationPreviewModal';
import { StudioAdminPanel } from './components/StudioAdminPanel';
import { StudioFooter } from './components/StudioFooter';
import {
  EventCategory,
  Facility,
  PackageTemplate,
  QuotationRecord,
  QuotationTemplateStyle,
} from './types/studio';
import {
  calculateQuotationTotals,
  loadStudioState,
  resetAllStudioData,
  saveCategories,
  saveDefaultAlbumPrice,
  saveFacilities,
  savePackages,
  saveQuotations,
} from './utils/studioStorage';

function buildEmptyDraft(
  categories: EventCategory[],
  packages: PackageTemplate[],
  facilities: Facility[],
  defaultAlbumPrice: number
): QuotationRecord {
  const firstCat = categories.find((c) => c.active) || categories[0];
  const defaultPkg =
    packages.find((p) => p.categoryId === firstCat?.id && p.tier === 'Gold' && p.active) ||
    packages.find((p) => p.categoryId === firstCat?.id && p.active);

  const initialEvents = firstCat
    ? [createEventItemFromPackage(firstCat, defaultPkg, facilities)]
    : [];

  const base: QuotationRecord = {
    id: `quote-${Date.now()}`,
    quoteNumber: `RP-2026-${Math.floor(200 + Math.random() * 799)}`,
    createdAt: new Date().toISOString(),
    customerName: '',
    mobileNumber: '',
    events: initialEvents,
    additionalServices: [],
    albumSelected: false,
    albumPrice: defaultAlbumPrice,
    albumQuantity: 1,
    customCharges: [],
    discount: 0,
    advancePayment: 0,
    specialNotes: '',
    templateStyle: 'Royal Ivory',
    subtotal: 0,
    finalAmount: 0,
    remainingAmount: 0,
  };

  return {
    ...base,
    ...calculateQuotationTotals(base),
  };
}

export default function App() {
  const [initialState] = useState(() => loadStudioState());

  const [categories, setCategories] = useState<EventCategory[]>(initialState.categories);
  const [facilities, setFacilities] = useState<Facility[]>(initialState.facilities);
  const [packages, setPackages] = useState<PackageTemplate[]>(initialState.packages);
  const [savedQuotations, setSavedQuotations] = useState<QuotationRecord[]>(
    initialState.quotations
  );
  const [defaultAlbumPrice, setDefaultAlbumPrice] = useState<number>(
    initialState.defaultAlbumPrice
  );

  const [activeView, setActiveView] = useState<ActiveSection>('showcase');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialState.categories[0]?.id || 'cat-wedding'
  );
  const [draftQuote, setDraftQuote] = useState<QuotationRecord>(() =>
    buildEmptyDraft(
      initialState.categories,
      initialState.packages,
      initialState.facilities,
      initialState.defaultAlbumPrice
    )
  );
  const [previewQuotation, setPreviewQuotation] = useState<QuotationRecord | null>(null);

  // Sync changes to localStorage
  useEffect(() => {
    saveCategories(categories);
  }, [categories]);

  useEffect(() => {
    saveFacilities(facilities);
  }, [facilities]);

  useEffect(() => {
    savePackages(packages);
  }, [packages]);

  useEffect(() => {
    saveQuotations(savedQuotations);
  }, [savedQuotations]);

  useEffect(() => {
    saveDefaultAlbumPrice(defaultAlbumPrice);
  }, [defaultAlbumPrice]);

  const handleNavigateView = (view: ActiveSection, anchorId?: string) => {
    setActiveView(view);
    window.setTimeout(() => {
      if (anchorId && anchorId !== 'top') {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleExplorePackages = (categoryId?: string) => {
    if (categoryId) setSelectedCategoryId(categoryId);
    handleNavigateView('showcase', 'category-packages');
  };

  const handleCustomizeTemplate = (categoryId: string, pkg: PackageTemplate) => {
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) return;
    const eventItem = createEventItemFromPackage(cat, pkg, facilities);
    setDraftQuote((prev) => ({
      ...prev,
      id: `quote-${Date.now()}`,
      quoteNumber: `RP-2026-${Math.floor(200 + Math.random() * 799)}`,
      createdAt: new Date().toISOString(),
      events: [eventItem],
    }));
    handleNavigateView('builder', 'quotation-builder');
  };

  const handlePreviewTemplate = (category: EventCategory, pkg: PackageTemplate) => {
    const eventItem = createEventItemFromPackage(category, pkg, facilities);
    const quote: QuotationRecord = {
      id: `preview-${pkg.id}`,
      quoteNumber: `TPL-${pkg.tier.toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customerName: 'Valued Client',
      mobileNumber: '',
      events: [eventItem],
      additionalServices: [],
      albumSelected: false,
      albumPrice: defaultAlbumPrice,
      albumQuantity: 1,
      customCharges: [],
      discount: 0,
      advancePayment: 0,
      specialNotes: `Standard ${category.name} ${pkg.tier} Quotation Template. All facilities and add-ons can be customized upon booking.`,
      templateStyle: 'Royal Ivory',
      subtotal: pkg.basePrice,
      finalAmount: pkg.basePrice,
      remainingAmount: pkg.basePrice,
    };
    setPreviewQuotation(quote);
  };

  const handleSaveQuotation = (quote: QuotationRecord) => {
    setSavedQuotations((prev) => {
      const exists = prev.some((q) => q.id === quote.id);
      if (exists) {
        return prev.map((q) => (q.id === quote.id ? quote : q));
      }
      return [quote, ...prev];
    });
  };

  const handleDeleteSavedQuotation = (id: string) => {
    setSavedQuotations((prev) => prev.filter((q) => q.id !== id));
  };

  const handleLoadSavedQuotation = (quote: QuotationRecord) => {
    setDraftQuote(quote);
    handleNavigateView('builder', 'quotation-builder');
  };

  const handleResetDraft = () => {
    setDraftQuote(buildEmptyDraft(categories, packages, facilities, defaultAlbumPrice));
  };

  const handleResetDefaults = () => {
    const fresh = resetAllStudioData();
    setCategories(fresh.categories);
    setFacilities(fresh.facilities);
    setPackages(fresh.packages);
    setSavedQuotations(fresh.quotations);
    setDefaultAlbumPrice(fresh.defaultAlbumPrice);
    setSelectedCategoryId(fresh.categories[0]?.id || 'cat-wedding');
  };

  const handlePreviewTemplateStyleChange = (style: QuotationTemplateStyle) => {
    if (!previewQuotation) return;
    const updated = { ...previewQuotation, templateStyle: style };
    setPreviewQuotation(updated);
    if (previewQuotation.id === draftQuote.id) {
      setDraftQuote((prev) => ({ ...prev, templateStyle: style }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#1F1A17]">
      <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

      <main className="flex-1 no-print">
        {activeView === 'showcase' && (
          <>
            <HeroCarousel
              onExplorePackages={handleExplorePackages}
              onOpenBuilder={() => handleNavigateView('builder', 'quotation-builder')}
            />
            <DroneCameraShowcase />
            <PortraitCategoryShowcase
              categories={categories}
              packages={packages}
              facilities={facilities}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onCustomizeTemplate={handleCustomizeTemplate}
              onPreviewTemplate={handlePreviewTemplate}
            />
          </>
        )}

        {activeView === 'builder' && (
          <QuotationBuilder
            categories={categories}
            packages={packages}
            facilities={facilities}
            defaultAlbumPrice={defaultAlbumPrice}
            savedQuotations={savedQuotations}
            draftQuote={draftQuote}
            onUpdateDraft={setDraftQuote}
            onSaveQuotation={handleSaveQuotation}
            onDeleteSavedQuotation={handleDeleteSavedQuotation}
            onLoadSavedQuotation={handleLoadSavedQuotation}
            onResetDraft={handleResetDraft}
            onViewQuotation={(quote) => setPreviewQuotation(quote)}
          />
        )}

        {activeView === 'admin' && (
          <StudioAdminPanel
            categories={categories}
            packages={packages}
            facilities={facilities}
            defaultAlbumPrice={defaultAlbumPrice}
            onUpdateCategories={setCategories}
            onUpdatePackages={setPackages}
            onUpdateFacilities={setFacilities}
            onUpdateAlbumPrice={setDefaultAlbumPrice}
            onResetDefaults={handleResetDefaults}
            onOpenInBuilder={handleCustomizeTemplate}
          />
        )}
      </main>

      <StudioFooter
        onOpenBuilder={() => handleNavigateView('builder', 'quotation-builder')}
        onOpenAdmin={() => handleNavigateView('admin', 'studio-admin')}
      />

      <QuotationPreviewModal
        quotation={previewQuotation}
        onClose={() => setPreviewQuotation(null)}
        onChangeTemplateStyle={handlePreviewTemplateStyleChange}
      />
    </div>
  );
}
