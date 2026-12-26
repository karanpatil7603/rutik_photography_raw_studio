import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  Plus,
  RotateCcw,
  Trash2,
  Power,
  ArrowRight,
  Layers,
  Package,
  Sliders,
} from 'lucide-react';
import {
  EventCategory,
  Facility,
  FacilityType,
  PackageTemplate,
  PackageTier,
} from '../types/studio';
import { STUDIO_INFO } from '../data/seedData';
import { formatINR } from '../utils/studioStorage';
import { getImageUrl } from '@/src/utils/imageHelper';
interface StudioAdminPanelProps {
  categories: EventCategory[];
  packages: PackageTemplate[];
  facilities: Facility[];
  defaultAlbumPrice: number;
  onUpdateCategories: (next: EventCategory[]) => void;
  onUpdatePackages: (next: PackageTemplate[]) => void;
  onUpdateFacilities: (next: Facility[]) => void;
  onUpdateAlbumPrice: (price: number) => void;
  onResetDefaults: () => void;
  onOpenInBuilder: (categoryId: string, pkg: PackageTemplate) => void;
}

const PORTRAIT_PRESETS = [
  {
    label: 'Bridal Editorial Portrait',
    url: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
  },
  {
    label: 'Engagement & Pre-Wedding Couple',
    url: '/src/assets/images/portrait_prewedding_couple_1797535129623.jpg',
  },
  {
    label: 'Maternity Silk Portrait',
    url: '/src/assets/images/portrait_maternity_cream_1797535128915.jpg',
  },
  {
    label: 'Royal Wedding Arch',
    url: '/src/assets/images/hero_royal_wedding_1797535128316.jpg',
  },
  {
    label: 'Haldi & Sangeet Celebration',
    url: '/src/assets/images/hero_haldi_sangeet_1797535128211.jpg',
  },
  {
    label: 'Aerial Drone Mandap',
    url: '/src/assets/images/hero_aerial_drone_1797535128193.jpg',
  },
];

const FACILITY_TYPES: FacilityType[] = [
  'Photography',
  'Videography',
  'Aerial & Drone',
  'Post-Production & Delivery',
  'Albums & Prints',
  'Social & Reels',
];

export const StudioAdminPanel: React.FC<StudioAdminPanelProps> = ({
  categories,
  packages,
  facilities,
  defaultAlbumPrice,
  onUpdateCategories,
  onUpdatePackages,
  onUpdateFacilities,
  onUpdateAlbumPrice,
  onResetDefaults,
  onOpenInBuilder,
}) => {
  const [activeTab, setActiveTab] = useState<'packages' | 'categories' | 'facilities'>(
    'packages'
  );
  const [confirmReset, setConfirmReset] = useState(false);

  // Category Form State
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catName, setCatName] = useState('');
  const [catTagline, setCatTagline] = useState('');
  const [catDescription, setCatDescription] = useState('');
  const [catPortrait, setCatPortrait] = useState(PORTRAIT_PRESETS[0].url);
  const [catCameraMeta, setCatCameraMeta] = useState('85mm · f/1.4 · Studio Portrait');

  // Package Management Workflow State
  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );
  const [selectedPkgCatId, setSelectedPkgCatId] = useState<string>(
    sortedCategories[0]?.id || 'cat-haldi'
  );
  const [selectedTier, setSelectedTier] = useState<PackageTier>('Gold');

  // Facility Form State
  const [editingFacId, setEditingFacId] = useState<string | null>(null);
  const [facName, setFacName] = useState('');
  const [facDescription, setFacDescription] = useState('');
  const [facType, setFacType] = useState<FacilityType>('Photography');
  const [facPrice, setFacPrice] = useState('10000');
  const [facUnit, setFacUnit] = useState('per event');
  const [facIsAdditional, setFacIsAdditional] = useState(true);

  const selectedCategoryPackages = useMemo(() => {
    const order: Record<PackageTier, number> = { Silver: 1, Gold: 2, Platinum: 3 };
    return packages
      .filter((p) => p.categoryId === selectedPkgCatId)
      .sort((a, b) => order[a.tier] - order[b.tier]);
  }, [packages, selectedPkgCatId]);

  const activePackage = useMemo(
    () =>
      selectedCategoryPackages.find((p) => p.tier === selectedTier) ||
      selectedCategoryPackages[0],
    [selectedCategoryPackages, selectedTier]
  );

  // Category CRUD Handlers
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    if (editingCatId) {
      onUpdateCategories(
        categories.map((c) =>
          c.id === editingCatId
            ? {
                ...c,
                name: catName.trim(),
                tagline: catTagline.trim() || `${catName.trim()} Photography`,
                description: catDescription.trim() || c.description,
                portraitImage: catPortrait,
                cameraMeta: catCameraMeta.trim() || c.cameraMeta,
              }
            : c
        )
      );
      setEditingCatId(null);
    } else {
      const newId = `cat-${Date.now()}`;
      const newCat: EventCategory = {
        id: newId,
        name: catName.trim(),
        tagline: catTagline.trim() || `Curated ${catName.trim()} Stories`,
        description:
          catDescription.trim() ||
          `Bespoke photography, candid coverage, and cinema for ${catName.trim()}.`,
        portraitImage: catPortrait,
        cameraMeta: catCameraMeta.trim() || '50mm · f/1.4 · Natural Light',
        active: true,
        sortOrder: categories.length + 1,
      };
      onUpdateCategories([...categories, newCat]);

      // Create Silver / Gold / Platinum packages for the new category automatically
      const newPackages: PackageTemplate[] = [
        {
          id: `pkg-${newId}-silver`,
          categoryId: newId,
          tier: 'Silver',
          name: `${newCat.name} Silver`,
          description: `Traditional photo and video coverage for ${newCat.name} with pen drive delivery.`,
          basePrice: 18000,
          selectedFacilityIds: ['fac-trad-photo', 'fac-trad-video', 'fac-pendrive'],
          optionalAddOnIds: ['fac-candid-photo', 'fac-one-reel'],
          active: true,
        },
        {
          id: `pkg-${newId}-gold`,
          categoryId: newId,
          tier: 'Gold',
          name: `${newCat.name} Gold`,
          description: `Traditional coverage plus Cinematic Video and YouTube Delivery for ${newCat.name}.`,
          basePrice: 35000,
          selectedFacilityIds: [
            'fac-trad-photo',
            'fac-trad-video',
            'fac-cinematic-video',
            'fac-youtube',
            'fac-pendrive',
          ],
          optionalAddOnIds: ['fac-candid-photo', 'fac-drone-video'],
          active: true,
        },
        {
          id: `pkg-${newId}-platinum`,
          categoryId: newId,
          tier: 'Platinum',
          name: `${newCat.name} Platinum`,
          description: `Full luxury ${newCat.name} production with Candid, Cinema, Drone, and Instagram Posts.`,
          basePrice: 58000,
          selectedFacilityIds: [
            'fac-trad-photo',
            'fac-trad-video',
            'fac-cinematic-video',
            'fac-candid-photo',
            'fac-drone-video',
            'fac-pdf-delivery',
            'fac-pendrive',
            'fac-ig-posts',
          ],
          optionalAddOnIds: ['fac-printed-album', 'fac-multiple-reels'],
          active: true,
        },
      ];
      onUpdatePackages([...packages, ...newPackages]);
    }

    setCatName('');
    setCatTagline('');
    setCatDescription('');
  };

  const handleEditCategory = (cat: EventCategory) => {
    setEditingCatId(cat.id);
    setCatName(cat.name);
    setCatTagline(cat.tagline);
    setCatDescription(cat.description);
    setCatPortrait(cat.portraitImage);
    setCatCameraMeta(cat.cameraMeta);
  };

  const handleToggleCategoryActive = (id: string) => {
    onUpdateCategories(
      categories.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const handleDeleteCategory = (id: string) => {
    onUpdateCategories(categories.filter((c) => c.id !== id));
    onUpdatePackages(packages.filter((p) => p.categoryId !== id));
    if (selectedPkgCatId === id) {
      const remaining = categories.filter((c) => c.id !== id);
      if (remaining[0]) setSelectedPkgCatId(remaining[0].id);
    }
  };

  // Package Edit Handlers
  const handleUpdateActivePackage = (patch: Partial<PackageTemplate>) => {
    if (!activePackage) return;
    onUpdatePackages(
      packages.map((p) => (p.id === activePackage.id ? { ...p, ...patch } : p))
    );
  };

  const handleTogglePackageFacility = (facilityId: string) => {
    if (!activePackage) return;
    const exists = activePackage.selectedFacilityIds.includes(facilityId);
    const nextIds = exists
      ? activePackage.selectedFacilityIds.filter((id) => id !== facilityId)
      : [...activePackage.selectedFacilityIds, facilityId];
    handleUpdateActivePackage({ selectedFacilityIds: nextIds });
  };

  const handleTogglePackageAddOn = (facilityId: string) => {
    if (!activePackage) return;
    const exists = activePackage.optionalAddOnIds.includes(facilityId);
    const nextIds = exists
      ? activePackage.optionalAddOnIds.filter((id) => id !== facilityId)
      : [...activePackage.optionalAddOnIds, facilityId];
    handleUpdateActivePackage({ optionalAddOnIds: nextIds });
  };

  // Facility Master Handlers
  const handleSaveFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim()) return;
    const numericPrice = Math.max(0, Number(facPrice) || 0);

    if (editingFacId) {
      onUpdateFacilities(
        facilities.map((f) =>
          f.id === editingFacId
            ? {
                ...f,
                name: facName.trim(),
                description: facDescription.trim() || f.description,
                type: facType,
                defaultPrice: numericPrice,
                unit: facUnit.trim() || 'per event',
                isAdditionalService: facIsAdditional,
              }
            : f
        )
      );
      setEditingFacId(null);
    } else {
      const next: Facility = {
        id: `fac-${Date.now()}`,
        name: facName.trim(),
        description: facDescription.trim() || `Professional ${facName.trim()} service.`,
        type: facType,
        defaultPrice: numericPrice,
        unit: facUnit.trim() || 'per event',
        active: true,
        isAdditionalService: facIsAdditional,
      };
      onUpdateFacilities([...facilities, next]);
    }

    setFacName('');
    setFacDescription('');
    setFacPrice('10000');
    setFacUnit('per event');
  };

  const handleEditFacility = (f: Facility) => {
    setEditingFacId(f.id);
    setFacName(f.name);
    setFacDescription(f.description);
    setFacType(f.type);
    setFacPrice(String(f.defaultPrice));
    setFacUnit(f.unit);
    setFacIsAdditional(f.isAdditionalService);
  };

  const handleToggleFacilityActive = (id: string) => {
    onUpdateFacilities(
      facilities.map((f) => (f.id === id ? { ...f, active: !f.active } : f))
    );
  };

  const handleDeleteFacility = (id: string) => {
    onUpdateFacilities(facilities.filter((f) => f.id !== id));
  };

  return (
    <section id="studio-admin" className="py-12 sm:py-16 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DACB]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8B6B4A]">
              Studio Configuration · {STUDIO_INFO.name}
            </p>
            <h1 className="font-editorial mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
              Event Categories, Packages &amp; Facility Master
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#5E5248] max-w-2xl">
              Manage all event categories, customize Silver/Gold/Platinum packages, and update
              reusable photography facilities and additional service pricing. All updates persist
              locally in your browser.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-xs font-semibold text-[#5E5248] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Defaults
              </button>
            ) : (
              <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#FFFDF9] border border-[#9F3A32]">
                <span className="text-xs font-medium text-[#9F3A32] px-2">
                  Restore seed prices?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#9F3A32] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#5E5248] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('packages')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              activeTab === 'packages'
                ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
                : 'bg-[#FFFDF9] text-[#5E5248] border-[#E5DACB] hover:text-[#1F1A17]'
            }`}
          >
            <Package className="w-4 h-4" />
            Package Management (Silver / Gold / Platinum)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
                : 'bg-[#FFFDF9] text-[#5E5248] border-[#E5DACB] hover:text-[#1F1A17]'
            }`}
          >
            <Layers className="w-4 h-4" />
            Event Categories ({categories.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('facilities')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              activeTab === 'facilities'
                ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
                : 'bg-[#FFFDF9] text-[#5E5248] border-[#E5DACB] hover:text-[#1F1A17]'
            }`}
          >
            <Sliders className="w-4 h-4" />
            Facility Master &amp; Additional Prices ({facilities.length})
          </button>
        </div>

        {/* TAB 1: PACKAGE MANAGEMENT */}
        {activeTab === 'packages' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step 1: Select Event Category */}
            <div className="lg:col-span-4 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-5">
              <p className="text-xs font-semibold text-[#8B6B4A] mb-3">
                01. Choose Event Category
              </p>
              <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
                {sortedCategories.map((cat) => {
                  const isSelected = cat.id === selectedPkgCatId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedPkgCatId(cat.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1F1A17] text-[#FFFDF9] font-semibold'
                          : 'bg-[#FAF6EF] text-[#1F1A17] hover:bg-[#F3ECE0]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-[11px] ${
                          isSelected
                            ? 'text-[#E5C58A]'
                            : cat.active
                            ? 'text-[#847568]'
                            : 'text-[#9F3A32]'
                        }`}
                      >
                        {cat.active ? 'Active' : 'Inactive'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3: Select Tier & Configure Facilities */}
            <div className="lg:col-span-8 space-y-6">
              {/* Three Packages Appear */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectedCategoryPackages.map((pkg) => {
                  const isSelected = activePackage?.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedTier(pkg.tier)}
                      className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFFDF9] border-[#8B6B4A] shadow-sm ring-1 ring-[#8B6B4A]'
                          : 'bg-[#F3ECE0]/60 border-[#E5DACB] hover:bg-[#FFFDF9]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#8B6B4A]">{pkg.tier}</span>
                        <span className={pkg.active ? 'text-[#2F6F4E]' : 'text-[#9F3A32]'}>
                          {pkg.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="font-editorial text-2xl font-semibold text-[#1F1A17] mt-1">
                        {pkg.name}
                      </p>
                      <p className="font-mono text-xl font-semibold text-[#1F1A17] mt-2 tabular-nums">
                        {formatINR(pkg.basePrice)}
                      </p>
                      <p className="text-xs text-[#847568] mt-1">
                        {pkg.selectedFacilityIds.length} facilities included
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Package Editor */}
              {activePackage && (
                <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5DACB]">
                    <div>
                      <p className="text-xs font-semibold text-[#8B6B4A]">
                        02. Configure {activePackage.tier} Package Details
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                        {activePackage.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateActivePackage({ active: !activePackage.active })
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                          activePackage.active
                            ? 'bg-[#EEF6F0] border-[#B6D9C4] text-[#256D4B]'
                            : 'bg-[#FAF6EF] border-[#D8CBB8] text-[#5E5248]'
                        }`}
                      >
                        <Power className="w-3.5 h-3.5" />
                        {activePackage.active ? 'Active' : 'Inactive'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenInBuilder(selectedPkgCatId, activePackage)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8B6B4A] hover:bg-[#705437] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                      >
                        Generate Quotation
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                        Package Name
                      </label>
                      <input
                        type="text"
                        value={activePackage.name}
                        onChange={(e) => handleUpdateActivePackage({ name: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                        Base Price (₹)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={500}
                        value={activePackage.basePrice}
                        onChange={(e) =>
                          handleUpdateActivePackage({
                            basePrice: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm font-mono text-[#1F1A17] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                      Package Description
                    </label>
                    <textarea
                      rows={2}
                      value={activePackage.description}
                      onChange={(e) =>
                        handleUpdateActivePackage({ description: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                    />
                  </div>

                  {/* Selectable Reusable Facilities */}
                  <div>
                    <p className="text-xs font-semibold text-[#5E5248] mb-3">
                      Included Facilities (from Facility Master)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {facilities
                        .filter((f) => f.active)
                        .map((fac) => {
                          const isIncluded = activePackage.selectedFacilityIds.includes(fac.id);
                          return (
                            <button
                              key={fac.id}
                              type="button"
                              onClick={() => handleTogglePackageFacility(fac.id)}
                              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                                isIncluded
                                  ? 'bg-[#1F1A17] text-[#FFFDF9] border-[#1F1A17]'
                                  : 'bg-[#FAF6EF] text-[#5E5248] border-[#E5DACB] hover:border-[#8B6B4A]'
                              }`}
                            >
                              <span className="font-medium truncate">{fac.name}</span>
                              {isIncluded && <Check className="w-3.5 h-3.5 text-[#E5C58A] shrink-0" />}
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div className="pt-4 border-t border-[#E5DACB]">
                    <p className="text-xs font-semibold text-[#5E5248] mb-3">
                      Recommended Optional Add-ons
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {facilities
                        .filter((f) => f.active && !activePackage.selectedFacilityIds.includes(f.id))
                        .map((fac) => {
                          const isAddOn = activePackage.optionalAddOnIds.includes(fac.id);
                          return (
                            <button
                              key={fac.id}
                              type="button"
                              onClick={() => handleTogglePackageAddOn(fac.id)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                                isAddOn
                                  ? 'bg-[#F3ECE0] border-[#8B6B4A] text-[#1F1A17]'
                                  : 'bg-[#FAF6EF] border-[#E5DACB] text-[#847568]'
                              }`}
                            >
                              {isAddOn ? '✓ ' : '+ '}
                              {fac.name} ({formatINR(fac.defaultPrice)})
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: EVENT CATEGORIES MANAGEMENT */}
        {activeTab === 'categories' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Category Form */}
            <form
              onSubmit={handleSaveCategory}
              className="lg:col-span-4 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                {editingCatId ? 'Edit Event Category' : 'Add Event Category'}
              </h2>

              <div>
                <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Reception Gala"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                  Short Tagline
                </label>
                <input
                  type="text"
                  value={catTagline}
                  onChange={(e) => setCatTagline(e.target.value)}
                  placeholder="e.g. Evening Champagne & Couple Portraits"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                  Portrait Artwork Preset
                </label>
                <select
                  value={catPortrait}
                  onChange={(e) => setCatPortrait(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                >
                  {PORTRAIT_PRESETS.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                  Camera EXIF Note
                </label>
                <input
                  type="text"
                  value={catCameraMeta}
                  onChange={(e) => setCatCameraMeta(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-xs font-mono text-[#1F1A17]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={catDescription}
                  onChange={(e) => setCatDescription(e.target.value)}
                  placeholder="Describe coverage style for this event..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#8B6B4A] hover:bg-[#705437] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingCatId ? 'Update Category' : 'Add Category'}
                </button>
                {editingCatId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(null);
                      setCatName('');
                      setCatTagline('');
                      setCatDescription('');
                    }}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-xs font-semibold text-[#5E5248] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Category List */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sortedCategories.map((cat) => (
                <div
                  key={cat.id}
                  className={`rounded-2xl bg-[#FFFDF9] border p-4 flex gap-4 items-start ${
                    cat.active ? 'border-[#E5DACB]' : 'border-[#E5DACB] opacity-60'
                  }`}
                >
                  <img
                    src={getImageUrl(cat.portraitImage)}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-20 rounded-xl object-cover shrink-0 bg-[#EAE0D0]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-xl font-semibold text-[#1F1A17] truncate">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-[#8B6B4A] truncate">{cat.tagline}</p>
                      </div>
                      <span
                        className={`text-[11px] font-semibold ${
                          cat.active ? 'text-[#2F6F4E]' : 'text-[#9F3A32]'
                        }`}
                      >
                        {cat.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5248] mt-1.5 line-clamp-2">
                      {cat.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => handleEditCategory(cat)}
                        className="inline-flex items-center gap-1 font-semibold text-[#1F1A17] hover:text-[#8B6B4A] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleCategoryActive(cat.id)}
                        className="font-semibold text-[#5E5248] hover:text-[#1F1A17] cursor-pointer"
                      >
                        {cat.active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="inline-flex items-center gap-1 font-medium text-[#9F3A32] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FACILITY MASTER & ADDITIONAL PRICES */}
        {activeTab === 'facilities' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Facility + Default Album Price */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                  Default Additional Album Price
                </h2>
                <p className="text-xs text-[#5E5248] mt-1">
                  Automatically used when Optional Album is toggled in the Quotation Builder.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#5E5248]">₹</span>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={defaultAlbumPrice}
                    onChange={(e) =>
                      onUpdateAlbumPrice(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm font-mono font-semibold text-[#1F1A17] tabular-nums"
                  />
                </div>
              </div>

              <form
                onSubmit={handleSaveFacility}
                className="rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] p-6 space-y-4"
              >
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1A17]">
                  {editingFacId ? 'Edit Facility' : 'Add New Facility'}
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                    Facility Name
                  </label>
                  <input
                    type="text"
                    required
                    value={facName}
                    onChange={(e) => setFacName(e.target.value)}
                    placeholder="e.g. Same-Day Teaser Edit"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                      Default Price (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={facPrice}
                      onChange={(e) => setFacPrice(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm font-mono text-[#1F1A17] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                      Unit
                    </label>
                    <input
                      type="text"
                      value={facUnit}
                      onChange={(e) => setFacUnit(e.target.value)}
                      placeholder="per event"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                    Facility Type
                  </label>
                  <select
                    value={facType}
                    onChange={(e) => setFacType(e.target.value as FacilityType)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                  >
                    {FACILITY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5248] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={facDescription}
                    onChange={(e) => setFacDescription(e.target.value)}
                    placeholder="Concise client-facing deliverable note..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6EF] border border-[#D8CBB8] text-sm text-[#1F1A17]"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-[#1F1A17] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={facIsAdditional}
                    onChange={(e) => setFacIsAdditional(e.target.checked)}
                    className="w-4 h-4 accent-[#8B6B4A]"
                  />
                  Show in Quick Additional Services bar
                </label>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#8B6B4A] hover:bg-[#705437] text-[#FFFDF9] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {editingFacId ? 'Update Facility' : 'Add Facility'}
                  </button>
                  {editingFacId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingFacId(null);
                        setFacName('');
                        setFacDescription('');
                      }}
                      className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-xs font-semibold text-[#5E5248] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Facility Master Table */}
            <div className="lg:col-span-8 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F3ECE0] border-b border-[#E5DACB] text-xs font-semibold text-[#5E5248]">
                      <th className="py-3.5 px-4">Facility</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4 text-right">Default Price</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DACB] text-sm">
                    {facilities.map((fac) => (
                      <tr
                        key={fac.id}
                        className={fac.active ? 'hover:bg-[#FAF6EF]' : 'opacity-55 bg-[#FAF6EF]'}
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#1F1A17]">{fac.name}</p>
                          <p className="text-xs text-[#847568] mt-0.5 line-clamp-1">
                            {fac.description}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#5E5248] whitespace-nowrap">
                          {fac.type} · {fac.unit}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#1F1A17] tabular-nums whitespace-nowrap">
                          <input
                            type="number"
                            min={0}
                            step={500}
                            value={fac.defaultPrice}
                            aria-label={`Default price for ${fac.name}`}
                            onChange={(e) => {
                              const nextPrice = Math.max(0, Number(e.target.value) || 0);
                              onUpdateFacilities(
                                facilities.map((item) =>
                                  item.id === fac.id
                                    ? { ...item, defaultPrice: nextPrice }
                                    : item
                                )
                              );
                            }}
                            className="w-24 px-2 py-1 rounded-lg bg-[#FAF6EF] border border-[#D8CBB8] text-xs font-mono text-right tabular-nums"
                          />
                        </td>
                        <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleToggleFacilityActive(fac.id)}
                            className={`font-semibold cursor-pointer ${
                              fac.active ? 'text-[#2F6F4E]' : 'text-[#9F3A32]'
                            }`}
                          >
                            {fac.active ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() => handleEditFacility(fac)}
                              className="font-semibold text-[#8B6B4A] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteFacility(fac.id)}
                              className="text-[#9F3A32] hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
