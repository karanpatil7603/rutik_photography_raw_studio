import React, { useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Eye,
  MessageCircle,
  Save,
  Share2,
  Check,
  Copy,
  RotateCcw,
  FileText,
  Sparkles,
} from 'lucide-react';
import {
  EventCategory,
  Facility,
  PackageTemplate,
  PackageTier,
  QuotationAdditionalService,
  QuotationCustomCharge,
  QuotationEventItem,
  QuotationFacilityLine,
  QuotationRecord,
  QuotationTemplateStyle,
} from '../types/studio';
import { STUDIO_INFO } from '../data/seedData';
import {
  calculateQuotationTotals,
  formatINR,
  formatQuotationShareMessage,
  getWhatsAppShareUrl,
} from '../utils/studioStorage';

interface QuotationBuilderProps {
  categories: EventCategory[];
  packages: PackageTemplate[];
  facilities: Facility[];
  defaultAlbumPrice: number;
  savedQuotations: QuotationRecord[];
  draftQuote: QuotationRecord;
  onUpdateDraft: React.Dispatch<React.SetStateAction<QuotationRecord>>;
  onSaveQuotation: (quote: QuotationRecord) => void;
  onDeleteSavedQuotation: (id: string) => void;
  onLoadSavedQuotation: (quote: QuotationRecord) => void;
  onResetDraft: () => void;
  onViewQuotation: (quote: QuotationRecord) => void;
}

export function createEventItemFromPackage(
  category: EventCategory,
  pkg: PackageTemplate | undefined,
  facilities: Facility[]
): QuotationEventItem {
  const facilityMap = new Map(facilities.map((f) => [f.id, f]));
  const selectedIds = pkg ? pkg.selectedFacilityIds : [];

  const facilityLines: QuotationFacilityLine[] = selectedIds
    .map((id) => facilityMap.get(id))
    .filter((f): f is Facility => Boolean(f && f.active))
    .map((f) => ({
      id: `ql-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      facilityId: f.id,
      name: f.name,
      price: 0,
      unit: f.unit,
      included: true,
      isBasePackageIncluded: true,
    }));

  return {
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    categoryId: category.id,
    categoryName: category.name,
    eventDate: '',
    eventVenue: '',
    packageId: pkg?.id || 'custom',
    packageTier: pkg?.tier || 'Custom',
    packageName: pkg?.name || `${category.name} Custom`,
    packageBasePrice: pkg?.basePrice || 20000,
    facilities: facilityLines,
  };
}

export const QuotationBuilder: React.FC<QuotationBuilderProps> = ({
  categories,
  packages,
  facilities,
  defaultAlbumPrice,
  savedQuotations,
  draftQuote,
  onUpdateDraft,
  onSaveQuotation,
  onDeleteSavedQuotation,
  onLoadSavedQuotation,
  onResetDraft,
  onViewQuotation,
}) => {
  const [customFacilityInputs, setCustomFacilityInputs] = useState<
    Record<string, { name: string; price: string; unit: string }>
  >({});
  const [newChargeLabel, setNewChargeLabel] = useState('');
  const [newChargeAmount, setNewChargeAmount] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.active).sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const activeFacilities = useMemo(
    () => facilities.filter((f) => f.active),
    [facilities]
  );

  const quickAdditionalServices = useMemo(
    () => activeFacilities.filter((f) => f.isAdditionalService),
    [activeFacilities]
  );

  const totals = useMemo(() => calculateQuotationTotals(draftQuote), [draftQuote]);

  const computedQuote: QuotationRecord = useMemo(
    () => ({
      ...draftQuote,
      ...totals,
    }),
    [draftQuote, totals]
  );

  const shareText = useMemo(
    () => formatQuotationShareMessage(computedQuote),
    [computedQuote]
  );

  const handleAddEvent = () => {
    const firstCat = activeCategories[0];
    if (!firstCat) return;
    const defaultPkg =
      packages.find((p) => p.categoryId === firstCat.id && p.tier === 'Gold' && p.active) ||
      packages.find((p) => p.categoryId === firstCat.id && p.active);
    const newEvent = createEventItemFromPackage(firstCat, defaultPkg, facilities);
    onUpdateDraft((prev) => ({
      ...prev,
      events: [...prev.events, newEvent],
    }));
  };

  const handleRemoveEvent = (eventId: string) => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== eventId),
    }));
  };

  const handleEventCategoryChange = (eventId: string, newCatId: string) => {
    const cat = activeCategories.find((c) => c.id === newCatId);
    if (!cat) return;
    const matchingPkg =
      packages.find((p) => p.categoryId === cat.id && p.tier === 'Gold' && p.active) ||
      packages.find((p) => p.categoryId === cat.id && p.active);

    const rebuilt = createEventItemFromPackage(cat, matchingPkg, facilities);
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId
          ? {
              ...rebuilt,
              id: ev.id,
              eventDate: ev.eventDate,
              eventVenue: ev.eventVenue,
            }
          : ev
      ),
    }));
  };

  const handleEventPackageChange = (eventId: string, tierOrId: PackageTier | 'Custom') => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) => {
        if (ev.id !== eventId) return ev;
        if (tierOrId === 'Custom') {
          return {
            ...ev,
            packageId: 'custom',
            packageTier: 'Custom',
            packageName: `${ev.categoryName} Custom`,
          };
        }
        const pkg = packages.find(
          (p) => p.categoryId === ev.categoryId && p.tier === tierOrId && p.active
        );
        const cat = activeCategories.find((c) => c.id === ev.categoryId);
        if (!pkg || !cat) return ev;
        const rebuilt = createEventItemFromPackage(cat, pkg, facilities);
        return {
          ...rebuilt,
          id: ev.id,
          eventDate: ev.eventDate,
          eventVenue: ev.eventVenue,
        };
      }),
    }));
  };

  const handleUpdateEventField = (
    eventId: string,
    field: 'eventDate' | 'eventVenue' | 'packageBasePrice' | 'packageName',
    value: string | number
  ) => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId ? { ...ev, [field]: value } : ev
      ),
    }));
  };

  const handleToggleEventFacility = (eventId: string, facilityLineId: string) => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              facilities: ev.facilities.map((f) =>
                f.id === facilityLineId ? { ...f, included: !f.included } : f
              ),
            }
          : ev
      ),
    }));
  };

  const handleChangeEventFacilityPrice = (
    eventId: string,
    facilityLineId: string,
    price: number
  ) => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              facilities: ev.facilities.map((f) =>
                f.id === facilityLineId ? { ...f, price: Math.max(0, price) } : f
              ),
            }
          : ev
      ),
    }));
  };

  const handleAddMasterFacilityToEvent = (eventId: string, facilityId: string) => {
    if (!facilityId) return;
    const fac = activeFacilities.find((f) => f.id === facilityId);
    if (!fac) return;
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) => {
        if (ev.id !== eventId) return ev;
        const already = ev.facilities.some((f) => f.facilityId === fac.id);
        if (already) {
          return {
            ...ev,
            facilities: ev.facilities.map((f) =>
              f.facilityId === fac.id ? { ...f, included: true } : f
            ),
          };
        }
        return {
          ...ev,
          facilities: [
            ...ev.facilities,
            {
              id: `ql-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              facilityId: fac.id,
              name: fac.name,
              price: fac.defaultPrice,
              unit: fac.unit,
              included: true,
              isBasePackageIncluded: false,
            },
          ],
        };
      }),
    }));
  };

  const handleAddCustomFacilityToEvent = (eventId: string) => {
    const input = customFacilityInputs[eventId] || { name: '', price: '', unit: 'per event' };
    if (!input.name.trim()) return;
    const numericPrice = Math.max(0, Number(input.price) || 0);
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              facilities: [
                ...ev.facilities,
                {
                  id: `ql-custom-${Date.now()}`,
                  name: input.name.trim(),
                  price: numericPrice,
                  unit: input.unit || 'per event',
                  included: true,
                  isBasePackageIncluded: false,
                  isCustom: true,
                },
              ],
            }
          : ev
      ),
    }));
    setCustomFacilityInputs((prev) => ({
      ...prev,
      [eventId]: { name: '', price: '', unit: 'per event' },
    }));
  };

  const handleRemoveFacilityLine = (eventId: string, lineId: string) => {
    onUpdateDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === eventId
          ? { ...ev, facilities: ev.facilities.filter((f) => f.id !== lineId) }
          : ev
      ),
    }));
  };

  const handleToggleAdditionalService = (fac: Facility) => {
    onUpdateDraft((prev) => {
      const existing = prev.additionalServices.find((s) => s.facilityId === fac.id);
      if (existing) {
        return {
          ...prev,
          additionalServices: prev.additionalServices.filter((s) => s.facilityId !== fac.id),
        };
      }
      const next: QuotationAdditionalService = {
        id: `add-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        facilityId: fac.id,
        name: fac.name,
        price: fac.defaultPrice,
        quantity: 1,
        unit: fac.unit,
      };
      return {
        ...prev,
        additionalServices: [...prev.additionalServices, next],
      };
    });
  };

  const handleUpdateAdditionalService = (
    id: string,
    field: 'price' | 'quantity',
    val: number
  ) => {
    onUpdateDraft((prev) => ({
      ...prev,
      additionalServices: prev.additionalServices.map((s) =>
        s.id === id ? { ...s, [field]: Math.max(field === 'quantity' ? 1 : 0, val) } : s
      ),
    }));
  };

  const handleAddCustomCharge = () => {
    if (!newChargeLabel.trim()) return;
    const charge: QuotationCustomCharge = {
      id: `chg-${Date.now()}`,
      label: newChargeLabel.trim(),
      amount: Math.max(0, Number(newChargeAmount) || 0),
    };
    onUpdateDraft((prev) => ({
      ...prev,
      customCharges: [...prev.customCharges, charge],
    }));
    setNewChargeLabel('');
    setNewChargeAmount('');
  };

  const handleSaveQuote = () => {
    onSaveQuotation(computedQuote);
    setSaveSuccess(true);
    window.setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleShareAnywhere = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${STUDIO_INFO.name} Quotation — ${computedQuote.customerName || computedQuote.quoteNumber}`,
          text: shareText,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopyText(shareText, 'draft-share');
  };

  return (
    <section id="quotation-builder" className="py-12 sm:py-16 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DACB]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8B6B4A]">
              Dynamic Multi-Event Quotation Builder · {STUDIO_INFO.name}
            </p>
            <h1 className="font-editorial mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17] text-balance">
              Craft &amp; Share Custom Client Quotations
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#5E5248] max-w-2xl">
              Combine multiple events (Engagement, Mehndi, Haldi, Wedding), customize facilities
              and pricing, add albums or reels, and share formatted templates directly to WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-xs font-semibold text-[#5E5248] hover:text-[#1F1A17] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Blank Quote
          </button>
        </div>

        {/* Main 2-Column Builder Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step 1: Customer & Template Details */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                  01. Client &amp; Quotation Template
                </h2>
                <span className="font-mono text-xs text-[#847568] tabular-nums">
                  {draftQuote.quoteNumber}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="qb-customer-name"
                    className="block text-xs font-semibold text-[#5E5248] mb-1.5"
                  >
                    Customer Name
                  </label>
                  <input
                    id="qb-customer-name"
                    type="text"
                    value={draftQuote.customerName}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({ ...prev, customerName: e.target.value }))
                    }
                    placeholder="e.g. Rohan & Priya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17] focus:outline-none focus:border-[#8B6B4A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qb-mobile"
                    className="block text-xs font-semibold text-[#5E5248] mb-1.5"
                  >
                    Client Mobile Number
                  </label>
                  <input
                    id="qb-mobile"
                    type="tel"
                    value={draftQuote.mobileNumber}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({ ...prev, mobileNumber: e.target.value }))
                    }
                    placeholder="10-digit WhatsApp number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm font-mono text-[#1F1A17] focus:outline-none focus:border-[#8B6B4A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qb-template-style"
                    className="block text-xs font-semibold text-[#5E5248] mb-1.5"
                  >
                    Quotation Template Style
                  </label>
                  <select
                    id="qb-template-style"
                    value={draftQuote.templateStyle}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({
                        ...prev,
                        templateStyle: e.target.value as QuotationTemplateStyle,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17] focus:outline-none focus:border-[#8B6B4A]"
                  >
                    <option value="Royal Ivory">Royal Ivory</option>
                    <option value="Classic Editorial">Classic Editorial</option>
                    <option value="Minimalist Studio">Minimalist Studio</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Multiple Event Categories & Facilities */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                    02. Events, Dates &amp; Package Configuration
                  </h2>
                  <p className="text-xs text-[#5E5248] mt-0.5">
                    Add multiple ceremonies (e.g., Engagement, Mehndi, Haldi, Wedding) with
                    independent facilities and pricing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddEvent}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F1A17] hover:bg-[#3A312B] text-[#FFFDF9] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Event
                </button>
              </div>

              {draftQuote.events.map((ev, index) => {
                const customInput = customFacilityInputs[ev.id] || {
                  name: '',
                  price: '',
                  unit: 'per event',
                };
                const availableAddFacilities = activeFacilities.filter(
                  (f) => !ev.facilities.some((ef) => ef.facilityId === f.id)
                );

                return (
                  <div
                    key={ev.id}
                    className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 space-y-5"
                  >
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5DACB]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#8B6B4A]">
                          Event 0{index + 1}
                        </span>
                        <span aria-hidden="true" className="text-[#D8CBB8]">
                          /
                        </span>
                        <h3 className="font-editorial text-xl font-semibold text-[#1F1A17]">
                          {ev.categoryName} ({ev.packageTier})
                        </h3>
                      </div>
                      {draftQuote.events.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveEvent(ev.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#9F3A32] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove Event
                        </button>
                      )}
                    </div>

                    {/* Event Primary Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                          Event Category
                        </label>
                        <select
                          value={ev.categoryId}
                          onChange={(e) => handleEventCategoryChange(ev.id, e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                        >
                          {activeCategories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                          Package Level
                        </label>
                        <select
                          value={ev.packageTier}
                          onChange={(e) =>
                            handleEventPackageChange(
                              ev.id,
                              e.target.value as PackageTier | 'Custom'
                            )
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                        >
                          <option value="Silver">Silver Package</option>
                          <option value="Gold">Gold Package</option>
                          <option value="Platinum">Platinum Package</option>
                          <option value="Custom">Custom Package</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                          Event Date
                        </label>
                        <input
                          type="date"
                          value={ev.eventDate}
                          onChange={(e) =>
                            handleUpdateEventField(ev.id, 'eventDate', e.target.value)
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                          Package Base Price (₹)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={500}
                          value={ev.packageBasePrice}
                          onChange={(e) =>
                            handleUpdateEventField(
                              ev.id,
                              'packageBasePrice',
                              Math.max(0, Number(e.target.value) || 0)
                            )
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm font-mono text-[#1F1A17] tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                        Event Venue / City
                      </label>
                      <input
                        type="text"
                        value={ev.eventVenue}
                        onChange={(e) =>
                          handleUpdateEventField(ev.id, 'eventVenue', e.target.value)
                        }
                        placeholder="e.g. Grand Courtyard Banquet, Pune"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                      />
                    </div>

                    {/* Event Facilities Checklist & Individual Price Overrides */}
                    <div className="pt-3 border-t border-[#E5DACB]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <p className="text-xs font-semibold text-[#5E5248]">
                          Facilities &amp; Deliverables (toggle or adjust extra price)
                        </p>
                        {availableAddFacilities.length > 0 && (
                          <select
                            value=""
                            onChange={(e) =>
                              handleAddMasterFacilityToEvent(ev.id, e.target.value)
                            }
                            aria-label="Add facility from master list"
                            className="px-3 py-1.5 rounded-lg bg-[#F3ECE0] border border-[#D8CBB8] text-xs font-medium text-[#1F1A17]"
                          >
                            <option value="">+ Add Facility from Master...</option>
                            {availableAddFacilities.map((f) => (
                              <option key={f.id} value={f.id}>
                                {f.name} ({formatINR(f.defaultPrice)})
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      <div className="space-y-2">
                        {ev.facilities.map((line) => (
                          <div
                            key={line.id}
                            className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-3 py-2 rounded-xl border ${
                              line.included
                                ? 'bg-[#FAF6EF] border-[#D8CBB8]'
                                : 'bg-[#FAF6EF]/40 border-[#E5DACB] opacity-60'
                            }`}
                          >
                            <label className="flex items-center gap-2.5 text-sm text-[#1F1A17] cursor-pointer flex-1 min-w-[180px]">
                              <input
                                type="checkbox"
                                checked={line.included}
                                onChange={() => handleToggleEventFacility(ev.id, line.id)}
                                className="w-4 h-4 accent-[#8B6B4A] rounded cursor-pointer"
                              />
                              <span className="font-medium">{line.name}</span>
                              {line.isBasePackageIncluded && (
                                <span className="text-[11px] text-[#847568]">
                                  (in package)
                                </span>
                              )}
                            </label>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs text-[#847568]">Extra ₹</span>
                              <input
                                type="number"
                                min={0}
                                step={500}
                                value={line.price}
                                onChange={(e) =>
                                  handleChangeEventFacilityPrice(
                                    ev.id,
                                    line.id,
                                    Number(e.target.value) || 0
                                  )
                                }
                                aria-label={`Price for ${line.name}`}
                                className="w-24 px-2.5 py-1 rounded-lg bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-mono text-right text-[#1F1A17] tabular-nums"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveFacilityLine(ev.id, line.id)}
                                aria-label={`Remove ${line.name}`}
                                className="p-1.5 text-[#847568] hover:text-[#9F3A32] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Add Custom Facility Inline */}
                      <div className="mt-3 pt-3 border-t border-dashed border-[#E5DACB] grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <input
                          type="text"
                          placeholder="Custom facility name (e.g. LED Wall / Crane)"
                          value={customInput.name}
                          onChange={(e) =>
                            setCustomFacilityInputs((prev) => ({
                              ...prev,
                              [ev.id]: { ...customInput, name: e.target.value },
                            }))
                          }
                          className="sm:col-span-6 px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-xs text-[#1F1A17]"
                        />
                        <input
                          type="number"
                          placeholder="Price (₹)"
                          min={0}
                          value={customInput.price}
                          onChange={(e) =>
                            setCustomFacilityInputs((prev) => ({
                              ...prev,
                              [ev.id]: { ...customInput, price: e.target.value },
                            }))
                          }
                          className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-xs font-mono text-[#1F1A17]"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddCustomFacilityToEvent(ev.id)}
                          className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#F3ECE0] hover:bg-[#E5DACB] text-xs font-semibold text-[#1F1A17] cursor-pointer"
                        >
                          + Custom Facility
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step 3: Additional Services, Album & Custom Charges */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 space-y-6">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                  03. Additional Services, Album &amp; Adjustments
                </h2>
                <p className="text-xs text-[#5E5248] mt-0.5">
                  Add standalone services like Cinematic Video, Candid Photography, Reels, or Printed
                  Albums. Prices are editable.
                </p>
              </div>

              {/* Quick Additional Service Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {quickAdditionalServices.map((srv) => {
                  const selected = draftQuote.additionalServices.find(
                    (s) => s.facilityId === srv.id
                  );
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleToggleAdditionalService(srv)}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#F3ECE0] border-[#8B6B4A]'
                          : 'bg-[#FAF6EF] border-[#E5DACB] hover:border-[#CBBBA3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1F1A17]">{srv.name}</span>
                        <span className="font-mono text-xs font-semibold text-[#8B6B4A] tabular-nums">
                          {formatINR(srv.defaultPrice)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#847568] mt-0.5">{srv.unit}</p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Additional Services Price/Qty Editor */}
              {draftQuote.additionalServices.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#E5DACB]">
                  <p className="text-xs font-semibold text-[#5E5248]">
                    Selected Additional Services
                  </p>
                  {draftQuote.additionalServices.map((srv) => (
                    <div
                      key={srv.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8]"
                    >
                      <span className="text-sm font-medium text-[#1F1A17] flex-1 min-w-[160px]">
                        {srv.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-[#847568]">
                          Qty
                          <input
                            type="number"
                            min={1}
                            value={srv.quantity}
                            onChange={(e) =>
                              handleUpdateAdditionalService(
                                srv.id,
                                'quantity',
                                Number(e.target.value) || 1
                              )
                            }
                            className="ml-1.5 w-14 px-2 py-1 rounded-lg bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-mono text-center tabular-nums"
                          />
                        </label>
                        <label className="text-xs text-[#847568]">
                          Rate ₹
                          <input
                            type="number"
                            min={0}
                            step={500}
                            value={srv.price}
                            onChange={(e) =>
                              handleUpdateAdditionalService(
                                srv.id,
                                'price',
                                Number(e.target.value) || 0
                              )
                            }
                            className="ml-1.5 w-24 px-2 py-1 rounded-lg bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-mono text-right tabular-nums"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Optional Album Section */}
              <div className="p-4 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftQuote.albumSelected}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({
                        ...prev,
                        albumSelected: e.target.checked,
                        albumPrice: prev.albumPrice || defaultAlbumPrice,
                      }))
                    }
                    className="w-4 h-4 mt-1 accent-[#8B6B4A] cursor-pointer"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1F1A17]">
                      Include Additional / Heirloom Printed Photo Album
                    </p>
                    <p className="text-xs text-[#5E5248]">
                      Optional archival lay-flat album (default {formatINR(defaultAlbumPrice)})
                    </p>
                  </div>
                </label>

                {draftQuote.albumSelected && (
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="text-xs text-[#5E5248]">
                      Qty
                      <input
                        type="number"
                        min={1}
                        value={draftQuote.albumQuantity}
                        onChange={(e) =>
                          onUpdateDraft((prev) => ({
                            ...prev,
                            albumQuantity: Math.max(1, Number(e.target.value) || 1),
                          }))
                        }
                        className="ml-1.5 w-14 px-2 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-mono text-center tabular-nums"
                      />
                    </label>
                    <label className="text-xs text-[#5E5248]">
                      Price ₹
                      <input
                        type="number"
                        min={0}
                        step={500}
                        value={draftQuote.albumPrice}
                        onChange={(e) =>
                          onUpdateDraft((prev) => ({
                            ...prev,
                            albumPrice: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="ml-1.5 w-24 px-2 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-mono text-right tabular-nums"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Custom Charges */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#5E5248]">Custom Charges (Optional)</p>
                {draftQuote.customCharges.map((chg) => (
                  <div
                    key={chg.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm"
                  >
                    <span>{chg.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-medium tabular-nums">
                        {formatINR(chg.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateDraft((prev) => ({
                            ...prev,
                            customCharges: prev.customCharges.filter((c) => c.id !== chg.id),
                          }))
                        }
                        className="text-[#847568] hover:text-[#9F3A32] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={newChargeLabel}
                    onChange={(e) => setNewChargeLabel(e.target.value)}
                    placeholder="Charge description (e.g. Outstation Travel)"
                    className="sm:col-span-6 px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-xs text-[#1F1A17]"
                  />
                  <input
                    type="number"
                    min={0}
                    value={newChargeAmount}
                    onChange={(e) => setNewChargeAmount(e.target.value)}
                    placeholder="Amount (₹)"
                    className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-xs font-mono text-[#1F1A17]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomCharge}
                    className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#F3ECE0] hover:bg-[#E5DACB] text-xs font-semibold text-[#1F1A17] cursor-pointer"
                  >
                    + Add Charge
                  </button>
                </div>
              </div>

              {/* Special Notes */}
              <div>
                <label
                  htmlFor="qb-notes"
                  className="block text-xs font-semibold text-[#5E5248] mb-1.5"
                >
                  Special Notes &amp; Delivery Terms
                </label>
                <textarea
                  id="qb-notes"
                  rows={3}
                  value={draftQuote.specialNotes}
                  onChange={(e) =>
                    onUpdateDraft((prev) => ({ ...prev, specialNotes: e.target.value }))
                  }
                  placeholder="Mention delivery timelines, raw data drive instructions, or travel arrangements..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17] focus:outline-none focus:border-[#8B6B4A]"
                />
              </div>
            </div>
          </div>

          {/* Right Sticky Live Summary & Share Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl bg-[#1F1A17] text-[#FFFDF9] p-6 space-y-5 border border-[#1F1A17]">
              <div className="flex items-center justify-between border-b border-[#3A312B] pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#E5C58A]">{STUDIO_INFO.name}</p>
                  <h2 className="font-editorial text-2xl font-semibold mt-0.5">
                    Quotation Summary
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#E5DACB] tabular-nums">
                  {STUDIO_INFO.contact}
                </span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#E5DACB]">
                  <span>Events &amp; Packages ({draftQuote.events.length})</span>
                  <span className="font-mono tabular-nums">
                    {formatINR(totals.eventsPackageTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#E5DACB]">
                  <span>Additional Services</span>
                  <span className="font-mono tabular-nums">
                    {formatINR(totals.additionalServicesTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#E5DACB]">
                  <span>Album Option</span>
                  <span className="font-mono tabular-nums">{formatINR(totals.albumTotal)}</span>
                </div>
                {totals.customChargesTotal > 0 && (
                  <div className="flex justify-between text-[#E5DACB]">
                    <span>Other Charges</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(totals.customChargesTotal)}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-[#3A312B] flex justify-between font-semibold">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatINR(totals.subtotal)}</span>
                </div>
              </div>

              {/* Discount & Advance Inputs */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] text-[#E5DACB] mb-1">Discount (₹)</label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={draftQuote.discount}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({
                        ...prev,
                        discount: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#2C2521] border border-[#493E37] text-sm font-mono text-[#FFFDF9] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#E5DACB] mb-1">
                    Advance Paid (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={draftQuote.advancePayment}
                    onChange={(e) =>
                      onUpdateDraft((prev) => ({
                        ...prev,
                        advancePayment: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#2C2521] border border-[#493E37] text-sm font-mono text-[#FFFDF9] tabular-nums"
                  />
                </div>
              </div>

              {/* Final Amount & Remaining Balance */}
              <div className="rounded-xl bg-[#2C2521] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#E5DACB]">Final Amount</span>
                  <span className="font-mono text-2xl font-semibold text-[#FFFDF9] tabular-nums">
                    {formatINR(totals.finalAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#E5C58A]">
                  <span>Remaining Balance</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatINR(totals.remainingAmount)}
                  </span>
                </div>
              </div>

              {/* Primary Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onViewQuotation(computedQuote)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#B88B4A] hover:bg-[#9E7439] text-[#FFFDF9] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  View &amp; Print Quotation
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getWhatsAppShareUrl(shareText, computedQuote.mobileNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#2F6F4E] hover:bg-[#24573D] text-[#FFFDF9] text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={handleShareAnywhere}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#3A312B] hover:bg-[#493E37] text-[#FFFDF9] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    Share Anywhere
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleSaveQuote}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#493E37] hover:bg-[#2C2521] text-xs font-semibold text-[#FAF6EF] transition-colors cursor-pointer"
                  >
                    {saveSuccess ? (
                      <>
                        <Check className="w-4 h-4 text-[#7BD3A1]" />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Quote
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyText(shareText, 'draft-copy')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#493E37] hover:bg-[#2C2521] text-xs font-semibold text-[#FAF6EF] transition-colors cursor-pointer"
                  >
                    {copiedId === 'draft-copy' ? (
                      <>
                        <Check className="w-4 h-4 text-[#7BD3A1]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Text
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Quotations History */}
        <div className="mt-14 pt-12 border-t border-[#E5DACB]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#8B6B4A]">Saved Quotation Templates</p>
              <h2 className="font-editorial text-3xl font-semibold text-[#1F1A17] mt-1">
                Client Quotations Ready to View &amp; Share
              </h2>
            </div>
            <span className="text-xs text-[#5E5248] font-mono tabular-nums">
              {savedQuotations.length} saved{' '}
              {savedQuotations.length === 1 ? 'quotation' : 'quotations'}
            </span>
          </div>

          {savedQuotations.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-10 text-center">
              <FileText className="w-8 h-8 text-[#8B6B4A] mx-auto mb-2" />
              <p className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                No saved quotations yet
              </p>
              <p className="text-sm text-[#5E5248] mt-1">
                Build a custom quotation above and click Save Quote to keep it ready for instant
                WhatsApp sharing.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedQuotations.map((sq) => {
                const msg = formatQuotationShareMessage(sq);
                return (
                  <article
                    key={sq.id}
                    className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#847568]">
                        <span className="font-mono tabular-nums">{sq.quoteNumber}</span>
                        <span>{sq.templateStyle}</span>
                      </div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#1F1A17] mt-1">
                        {sq.customerName || 'Valued Client'}
                      </h3>
                      <p className="text-xs text-[#5E5248] mt-1">
                        {sq.events.map((e) => e.categoryName).join(' · ')}
                      </p>
                      <div className="mt-3 pt-3 border-t border-[#E5DACB] flex items-baseline justify-between">
                        <span className="text-xs text-[#847568]">Final Amount</span>
                        <span className="font-mono text-xl font-semibold text-[#1F1A17] tabular-nums">
                          {formatINR(sq.finalAmount)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onViewQuotation(sq)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1F1A17] hover:bg-[#3A312B] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                        <a
                          href={getWhatsAppShareUrl(msg, sq.mobileNumber)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2F6F4E] hover:bg-[#24573D] text-[#FFFDF9] text-xs font-semibold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onLoadSavedQuotation(sq)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6B4A] hover:underline cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Load in Builder
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteSavedQuotation(sq.id)}
                          className="text-xs font-medium text-[#9F3A32] hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
