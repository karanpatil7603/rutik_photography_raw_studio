import {
  INITIAL_CATEGORIES,
  INITIAL_FACILITIES,
  INITIAL_PACKAGES,
  INITIAL_QUOTATIONS,
  STUDIO_INFO,
} from '../data/seedData';
import {
  EventCategory,
  Facility,
  PackageTemplate,
  QuotationRecord,
} from '../types/studio';

const KEYS = {
  categories: 'rutik_studio_categories_v1',
  facilities: 'rutik_studio_facilities_v1',
  packages: 'rutik_studio_packages_v1',
  quotations: 'rutik_studio_quotations_v1',
  albumDefaultPrice: 'rutik_studio_album_price_v1',
};

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadStudioState() {
  return {
    categories: loadFromStorage<EventCategory[]>(KEYS.categories, INITIAL_CATEGORIES),
    facilities: loadFromStorage<Facility[]>(KEYS.facilities, INITIAL_FACILITIES),
    packages: loadFromStorage<PackageTemplate[]>(KEYS.packages, INITIAL_PACKAGES),
    quotations: loadFromStorage<QuotationRecord[]>(KEYS.quotations, INITIAL_QUOTATIONS),
    defaultAlbumPrice: loadFromStorage<number>(KEYS.albumDefaultPrice, 10000),
  };
}

export function saveCategories(categories: EventCategory[]) {
  saveToStorage(KEYS.categories, categories);
}

export function saveFacilities(facilities: Facility[]) {
  saveToStorage(KEYS.facilities, facilities);
}

export function savePackages(packages: PackageTemplate[]) {
  saveToStorage(KEYS.packages, packages);
}

export function saveQuotations(quotations: QuotationRecord[]) {
  saveToStorage(KEYS.quotations, quotations);
}

export function saveDefaultAlbumPrice(price: number) {
  saveToStorage(KEYS.albumDefaultPrice, price);
}

export function resetAllStudioData() {
  saveCategories(INITIAL_CATEGORIES);
  saveFacilities(INITIAL_FACILITIES);
  savePackages(INITIAL_PACKAGES);
  saveQuotations(INITIAL_QUOTATIONS);
  saveDefaultAlbumPrice(10000);
  return {
    categories: INITIAL_CATEGORIES,
    facilities: INITIAL_FACILITIES,
    packages: INITIAL_PACKAGES,
    quotations: INITIAL_QUOTATIONS,
    defaultAlbumPrice: 10000,
  };
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function calculateQuotationTotals(
  quote: Pick<
    QuotationRecord,
    | 'events'
    | 'additionalServices'
    | 'albumSelected'
    | 'albumPrice'
    | 'albumQuantity'
    | 'customCharges'
    | 'discount'
    | 'advancePayment'
  >
) {
  const eventsPackageTotal = quote.events.reduce((sum, ev) => {
    const extraFacilityCharges = ev.facilities
      .filter((f) => f.included)
      .reduce((fSum, f) => fSum + (Number(f.price) || 0), 0);
    return sum + (Number(ev.packageBasePrice) || 0) + extraFacilityCharges;
  }, 0);

  const additionalServicesTotal = quote.additionalServices.reduce(
    (sum, s) => sum + (Number(s.price) || 0) * Math.max(1, Number(s.quantity) || 1),
    0
  );

  const albumTotal = quote.albumSelected
    ? (Number(quote.albumPrice) || 0) * Math.max(1, Number(quote.albumQuantity) || 1)
    : 0;

  const customChargesTotal = quote.customCharges.reduce(
    (sum, c) => sum + (Number(c.amount) || 0),
    0
  );

  const subtotal = eventsPackageTotal + additionalServicesTotal + albumTotal + customChargesTotal;
  const discount = Math.max(0, Number(quote.discount) || 0);
  const finalAmount = Math.max(0, subtotal - discount);
  const advancePayment = Math.max(0, Number(quote.advancePayment) || 0);
  const remainingAmount = Math.max(0, finalAmount - advancePayment);

  return {
    eventsPackageTotal,
    additionalServicesTotal,
    albumTotal,
    customChargesTotal,
    subtotal,
    finalAmount,
    remainingAmount,
  };
}

export function formatQuotationShareMessage(quote: QuotationRecord): string {
  const lines: string[] = [];
  lines.push(`*${STUDIO_INFO.name}*`);
  lines.push(`Contact: ${STUDIO_INFO.contact} (${STUDIO_INFO.displayPhone})`);
  lines.push(`Quotation Ref: ${quote.quoteNumber}`);
  lines.push(`Template: ${quote.templateStyle}`);
  lines.push('--------------------------------');
  lines.push(`Client: ${quote.customerName || 'Valued Guest'}`);
  if (quote.mobileNumber) {
    lines.push(`Client Mobile: ${quote.mobileNumber}`);
  }
  lines.push('');

  quote.events.forEach((ev, idx) => {
    lines.push(
      `${idx + 1}. *${ev.categoryName}* — ${ev.packageName} (${ev.packageTier}) — ${formatINR(ev.packageBasePrice)}`
    );
    if (ev.eventDate || ev.eventVenue) {
      lines.push(
        `   Date: ${ev.eventDate || 'TBD'} | Venue: ${ev.eventVenue || 'TBD'}`
      );
    }
    const includedFacilities = ev.facilities.filter((f) => f.included);
    if (includedFacilities.length > 0) {
      lines.push(
        `   Included: ${includedFacilities
          .map((f) => (f.price > 0 ? `${f.name} (+${formatINR(f.price)})` : f.name))
          .join(', ')}`
      );
    }
  });

  if (quote.additionalServices.length > 0) {
    lines.push('');
    lines.push('*Additional Services:*');
    quote.additionalServices.forEach((s) => {
      lines.push(
        `- ${s.name}${s.quantity > 1 ? ` x${s.quantity}` : ''}: ${formatINR(s.price * s.quantity)}`
      );
    });
  }

  if (quote.albumSelected) {
    lines.push(
      `- Additional Album${quote.albumQuantity > 1 ? ` x${quote.albumQuantity}` : ''}: ${formatINR(quote.albumPrice * quote.albumQuantity)}`
    );
  }

  if (quote.customCharges.length > 0) {
    quote.customCharges.forEach((c) => {
      lines.push(`- ${c.label}: ${formatINR(c.amount)}`);
    });
  }

  lines.push('');
  lines.push('--------------------------------');
  lines.push(`Subtotal: ${formatINR(quote.subtotal)}`);
  if (quote.discount > 0) {
    lines.push(`Special Discount: -${formatINR(quote.discount)}`);
  }
  lines.push(`*Final Amount: ${formatINR(quote.finalAmount)}*`);
  if (quote.advancePayment > 0) {
    lines.push(`Advance Payment: ${formatINR(quote.advancePayment)}`);
    lines.push(`Remaining Balance: ${formatINR(quote.remainingAmount)}`);
  }

  if (quote.specialNotes.trim()) {
    lines.push('');
    lines.push(`Notes: ${quote.specialNotes.trim()}`);
  }

  lines.push('');
  lines.push(`Thank you for choosing *${STUDIO_INFO.name}*.`);
  lines.push(`Call or WhatsApp us anytime: ${STUDIO_INFO.contact}`);

  return lines.join('\n');
}

export function formatPackageTemplateShareMessage(
  categoryName: string,
  pkg: PackageTemplate,
  facilityNames: string[]
): string {
  const lines = [
    `*${STUDIO_INFO.name}*`,
    `Contact: ${STUDIO_INFO.contact}`,
    '',
    `*${categoryName} — ${pkg.name} (${pkg.tier} Package)*`,
    `Investment: ${formatINR(pkg.basePrice)}`,
    pkg.description,
    '',
    '*Included Facilities:*',
    ...facilityNames.map((name) => `- ${name}`),
    '',
    `Book or customize this quotation with *${STUDIO_INFO.name}* at ${STUDIO_INFO.contact}.`,
  ];
  return lines.join('\n');
}

export function getWhatsAppShareUrl(message: string, rawPhone?: string): string {
  const cleanDigits = (rawPhone || '').replace(/\D/g, '');
  const phonePrefix =
    cleanDigits.length === 10
      ? `91${cleanDigits}`
      : cleanDigits.length >= 11
      ? cleanDigits
      : '';
  const encoded = encodeURIComponent(message);
  return phonePrefix
    ? `https://wa.me/${phonePrefix}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}
