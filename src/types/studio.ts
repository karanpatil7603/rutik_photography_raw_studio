export type PackageTier = 'Silver' | 'Gold' | 'Platinum';

export type FacilityType =
  | 'Photography'
  | 'Videography'
  | 'Aerial & Drone'
  | 'Post-Production & Delivery'
  | 'Albums & Prints'
  | 'Social & Reels';

export interface EventCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  portraitImage: string;
  cameraMeta: string;
  active: boolean;
  sortOrder: number;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  type: FacilityType;
  defaultPrice: number;
  unit: string;
  active: boolean;
  isAdditionalService: boolean;
}

export interface PackageTemplate {
  id: string;
  categoryId: string;
  tier: PackageTier;
  name: string;
  description: string;
  basePrice: number;
  selectedFacilityIds: string[];
  optionalAddOnIds: string[];
  active: boolean;
}

export interface QuotationFacilityLine {
  id: string;
  facilityId?: string;
  name: string;
  price: number;
  unit: string;
  included: boolean;
  isBasePackageIncluded: boolean;
  isCustom?: boolean;
}

export interface QuotationEventItem {
  id: string;
  categoryId: string;
  categoryName: string;
  eventDate: string;
  eventVenue: string;
  packageId: string;
  packageTier: PackageTier | 'Custom';
  packageName: string;
  packageBasePrice: number;
  facilities: QuotationFacilityLine[];
}

export interface QuotationAdditionalService {
  id: string;
  facilityId: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
}

export interface QuotationCustomCharge {
  id: string;
  label: string;
  amount: number;
}

export type QuotationTemplateStyle = 'Royal Ivory' | 'Classic Editorial' | 'Minimalist Studio';

export interface QuotationRecord {
  id: string;
  quoteNumber: string;
  createdAt: string;
  customerName: string;
  mobileNumber: string;
  events: QuotationEventItem[];
  additionalServices: QuotationAdditionalService[];
  albumSelected: boolean;
  albumPrice: number;
  albumQuantity: number;
  customCharges: QuotationCustomCharge[];
  discount: number;
  advancePayment: number;
  specialNotes: string;
  templateStyle: QuotationTemplateStyle;
  subtotal: number;
  finalAmount: number;
  remainingAmount: number;
}
