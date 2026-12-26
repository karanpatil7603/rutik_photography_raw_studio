import { EventCategory, Facility, PackageTemplate, QuotationRecord } from '../types/studio';

export const STUDIO_INFO = {
  name: 'RUTIK Photography',
  contact: '9930161034',
  displayPhone: '+91 99301 61034',
  location: 'Mumbai & Destination Weddings Across India',
  email: 'studio@rutikphotography.in',
};

export const HERO_SLIDES = [
  {
    id: 'slide-wedding',
    kicker: 'Signature Wedding Stories',
    title: 'Timeless Portraits Framed in Golden Light',
    subtitle:
      'Editorial wedding, candid, and cinema storytelling crafted by RUTIK Photography with bespoke heirloom albums and multi-event coverage.',
    image: '/src/assets/images/hero_royal_wedding_1797535128316.jpg',
    cameraMeta: '85mm Prime · f/1.4 · 1/1000s · ISO 160',
    categoryFocus: 'cat-wedding',
  },
  {
    id: 'slide-haldi',
    kicker: 'Candid Celebrations & Rituals',
    title: 'Vibrant Haldi, Sangeet & Family Emotion',
    subtitle:
      'Unscripted laughter, floating marigold petals, and high-energy dance floors captured with natural film warmth and rapid prime lenses.',
    image: '/src/assets/images/hero_haldi_sangeet_1797535128211.jpg',
    cameraMeta: '35mm Documentary · f/1.8 · 1/1600s · ISO 250',
    categoryFocus: 'cat-haldi',
  },
  {
    id: 'slide-drone',
    kicker: 'Aerial Cinema & Grand Perspectives',
    title: 'Sweeping Drone Angles Above Every Mandap',
    subtitle:
      'Precision 4K stabilized aerial cinematography revealing the architectural grandeur of your venue from twilight to pheras.',
    image: '/src/assets/images/hero_aerial_drone_1797535128193.jpg',
    cameraMeta: '24mm Aerial Gimbal · 4K 60fps · D-Log M',
    categoryFocus: 'cat-wedding',
  },
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'fac-trad-photo',
    name: 'Traditional Photography',
    description: 'Complete ritual and family group coverage with studio-grade flash and natural framing.',
    type: 'Photography',
    defaultPrice: 10000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-trad-video',
    name: 'Traditional Videography',
    description: 'Full-length ceremony recording with crisp audio capture and multi-angle coverage.',
    type: 'Videography',
    defaultPrice: 12000,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-candid-photo',
    name: 'Candid Photography',
    description: 'Unposed emotional storytelling, couple portraits, and fine-art detail frames.',
    type: 'Photography',
    defaultPrice: 15000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-cinematic-video',
    name: 'Cinematic Video',
    description: '4K gimbal-stabilized highlight film and narrative wedding cinema edit.',
    type: 'Videography',
    defaultPrice: 16000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-drone-photo',
    name: 'Drone Photography',
    description: 'High-resolution overhead aerial stills of venue architecture, baraat, and portraits.',
    type: 'Aerial & Drone',
    defaultPrice: 8000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-drone-video',
    name: 'Drone Video',
    description: 'Sweeping 4K aerial cinema flyovers and establishing shots of the celebration.',
    type: 'Aerial & Drone',
    defaultPrice: 14000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-edited-photos',
    name: 'Edited Photos',
    description: 'Color-graded and retouched high-resolution gallery ready for print and sharing.',
    type: 'Post-Production & Delivery',
    defaultPrice: 4000,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-raw-data',
    name: 'All Raw Data',
    description: 'Complete unedited original photo and video archives delivered on client drive.',
    type: 'Post-Production & Delivery',
    defaultPrice: 3500,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-pendrive',
    name: 'Traditional Video Pen Drive',
    description: 'Custom presentation USB pen drive containing full edited traditional video.',
    type: 'Post-Production & Delivery',
    defaultPrice: 2000,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-youtube',
    name: 'YouTube Delivery',
    description: 'Unlisted 4K private YouTube premiere link for effortless family streaming.',
    type: 'Post-Production & Delivery',
    defaultPrice: 1500,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-ig-posts',
    name: 'Instagram Posts',
    description: 'Curated vertical carousel selects formatted and color-graded for Instagram.',
    type: 'Social & Reels',
    defaultPrice: 3000,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-ig-reels',
    name: 'Instagram Reels',
    description: 'Beat-synced vertical highlight reels crafted for instant social sharing.',
    type: 'Social & Reels',
    defaultPrice: 4500,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-pdf-delivery',
    name: 'PDF Photo Delivery',
    description: 'Curated interactive PDF e-booklet of selected highlights for instant sharing.',
    type: 'Post-Production & Delivery',
    defaultPrice: 1500,
    unit: 'per event',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-digital-album',
    name: 'Digital Album',
    description: 'Interactive web and mobile flipbook album with private family share link.',
    type: 'Albums & Prints',
    defaultPrice: 4000,
    unit: 'per album',
    active: true,
    isAdditionalService: false,
  },
  {
    id: 'fac-printed-album',
    name: 'Printed Photo Album',
    description: 'Handcrafted lay-flat archival coffee-table album with velvet presentation box.',
    type: 'Albums & Prints',
    defaultPrice: 10000,
    unit: 'per album',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-maternity-shoot',
    name: 'Maternity Photoshoot',
    description: 'Gentle studio or outdoor portrait session celebrating motherhood in warm light.',
    type: 'Photography',
    defaultPrice: 10000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-cinematic-maternity',
    name: 'Cinematic Maternity Shoot',
    description: 'Fine-art maternity film and styled portrait session with slow-motion storytelling.',
    type: 'Videography',
    defaultPrice: 16000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-one-reel',
    name: 'One Reel',
    description: 'Single bespoke vertical cinematic reel edited with licensed soundtrack.',
    type: 'Social & Reels',
    defaultPrice: 2500,
    unit: 'per reel',
    active: true,
    isAdditionalService: true,
  },
  {
    id: 'fac-multiple-reels',
    name: 'Multiple Reels',
    description: 'Bundle of 3-4 curated vertical reels covering outfits, rituals, and highlights.',
    type: 'Social & Reels',
    defaultPrice: 6000,
    unit: 'per event',
    active: true,
    isAdditionalService: true,
  },
];

export const INITIAL_CATEGORIES: EventCategory[] = [
  {
    id: 'cat-wedding',
    name: 'Wedding',
    tagline: 'Royal Pheras & Bridal Elegance',
    description: 'Full-day documentary, candid portraits, cinema films, and aerial mandap coverage.',
    portraitImage: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
    cameraMeta: '85mm · f/1.4 · Bridal Suite',
    active: true,
    sortOrder: 1,
  },
  {
    id: 'cat-engagement',
    name: 'Engagement',
    tagline: 'Ring Ceremony & Couple Portraits',
    description: 'Intimate ring exchange storytelling paired with warm architectural couple frames.',
    portraitImage: '/src/assets/images/portrait_prewedding_couple_1797535129623.jpg',
    cameraMeta: '50mm · f/1.2 · Golden Hour',
    active: true,
    sortOrder: 2,
  },
  {
    id: 'cat-haldi',
    name: 'Haldi',
    tagline: 'Sunlit Turmeric & Marigold Joy',
    description: 'Vibrant candid expressions, floral showers, and natural afternoon courtyard light.',
    portraitImage: '/src/assets/images/hero_haldi_sangeet_1797535128211.jpg',
    cameraMeta: '35mm · f/1.8 · Courtyard Sun',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'cat-sangeet',
    name: 'Sangeet',
    tagline: 'Choreography, Lights & Celebration',
    description: 'Stage performances, family toasts, and cinematic low-light dance floor energy.',
    portraitImage: '/src/assets/images/hero_royal_wedding_1797535128316.jpg',
    cameraMeta: '24-70mm · f/2.8 · Stage Glow',
    active: true,
    sortOrder: 4,
  },
  {
    id: 'cat-mehndi',
    name: 'Mehndi',
    tagline: 'Henna Artistry & Intimate Gatherings',
    description: 'Macro details of bridal henna, folk melodies, and sunlit afternoon portraits.',
    portraitImage: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
    cameraMeta: '85mm · f/1.8 · Natural Shade',
    active: true,
    sortOrder: 5,
  },
  {
    id: 'cat-pre-wedding',
    name: 'Pre-Wedding',
    tagline: 'Destination & Heritage Stories',
    description: 'Styled editorial couple sessions at palaces, beaches, and quiet sunrise estates.',
    portraitImage: '/src/assets/images/portrait_prewedding_couple_1797535129623.jpg',
    cameraMeta: '50mm · f/1.4 · Colonnade',
    active: true,
    sortOrder: 6,
  },
  {
    id: 'cat-maternity',
    name: 'Maternity Shoot',
    tagline: 'Serene Motherhood Portraits',
    description: 'Warm, graceful studio and window-light sessions celebrating new beginnings.',
    portraitImage: '/src/assets/images/portrait_maternity_cream_1797535128915.jpg',
    cameraMeta: '85mm · f/1.8 · Soft Window',
    active: true,
    sortOrder: 7,
  },
  {
    id: 'cat-baby-shower',
    name: 'Baby Shower',
    tagline: 'Blessings & Family Warmth',
    description: 'Heartfelt rituals, pastel decor details, and affectionate family portraits.',
    portraitImage: '/src/assets/images/portrait_maternity_cream_1797535128915.jpg',
    cameraMeta: '50mm · f/2.0 · Indoor Daylight',
    active: true,
    sortOrder: 8,
  },
  {
    id: 'cat-model-shoot',
    name: 'Model Shoot',
    tagline: 'Editorial Fashion & Lookbooks',
    description: 'High-contrast studio lighting, styling direction, and magazine-grade retouching.',
    portraitImage: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
    cameraMeta: '85mm · f/2.2 · Studio Strobe',
    active: true,
    sortOrder: 9,
  },
  {
    id: 'cat-pre-birthday',
    name: 'Pre-Birthday Shoot',
    tagline: 'Playful Milestone Portraits',
    description: 'Themed studio portraits capturing childhood wonder before the big celebration.',
    portraitImage: '/src/assets/images/portrait_maternity_cream_1797535128915.jpg',
    cameraMeta: '50mm · f/1.8 · Softbox Light',
    active: true,
    sortOrder: 10,
  },
  {
    id: 'cat-birthday',
    name: 'Birthday Shoot',
    tagline: 'Cake Smashes & Evening Galas',
    description: 'Lively candid moments, decor frames, and highlight reels for milestone birthdays.',
    portraitImage: '/src/assets/images/hero_haldi_sangeet_1797535128211.jpg',
    cameraMeta: '35mm · f/2.0 · Celebration',
    active: true,
    sortOrder: 11,
  },
  {
    id: 'cat-talan',
    name: 'Talan Ceremony',
    tagline: 'Sacred Traditional Blessings',
    description: 'Respectful documentation of ancestral rituals, elders, and family customs.',
    portraitImage: '/src/assets/images/hero_royal_wedding_1797535128316.jpg',
    cameraMeta: '35mm · f/2.0 · Courtyard',
    active: true,
    sortOrder: 12,
  },
  {
    id: 'cat-tilak',
    name: 'Tilak Ceremony',
    tagline: 'Groom Welcome & Heritage Rituals',
    description: 'Dignified coverage of ceremonial welcomes, gifts, and family camaraderie.',
    portraitImage: '/src/assets/images/hero_aerial_drone_1797535128193.jpg',
    cameraMeta: '50mm · f/1.8 · Heritage Hall',
    active: true,
    sortOrder: 13,
  },
  {
    id: 'cat-custom',
    name: 'Custom Event',
    tagline: 'Bespoke Coverage & Private Galas',
    description: 'Tailored photography, cinema, and drone teams built around your custom schedule.',
    portraitImage: '/src/assets/images/hero_aerial_drone_1797535128193.jpg',
    cameraMeta: '24-70mm · Custom Rig',
    active: true,
    sortOrder: 14,
  },
];

function createStandardCategoryPackages(
  category: EventCategory,
  silverPrice: number,
  goldPrice: number,
  platinumPrice: number,
  customOverrides?: Partial<Record<'Silver' | 'Gold' | 'Platinum', { facilities: string[]; description: string }>>
): PackageTemplate[] {
  const defaultSilver = ['fac-trad-photo', 'fac-trad-video', 'fac-pendrive', 'fac-edited-photos'];
  const defaultGold = [
    'fac-trad-photo',
    'fac-trad-video',
    'fac-cinematic-video',
    'fac-youtube',
    'fac-pendrive',
    'fac-edited-photos',
  ];
  const defaultPlatinum = [
    'fac-trad-photo',
    'fac-trad-video',
    'fac-cinematic-video',
    'fac-candid-photo',
    'fac-drone-video',
    'fac-pdf-delivery',
    'fac-pendrive',
    'fac-ig-posts',
    'fac-edited-photos',
  ];

  return [
    {
      id: `pkg-${category.id}-silver`,
      categoryId: category.id,
      tier: 'Silver',
      name: `${category.name} Silver`,
      description:
        customOverrides?.Silver?.description ??
        `Essential traditional photo and video coverage for ${category.name} with pen drive delivery.`,
      basePrice: silverPrice,
      selectedFacilityIds: customOverrides?.Silver?.facilities ?? defaultSilver,
      optionalAddOnIds: ['fac-candid-photo', 'fac-one-reel', 'fac-printed-album'],
      active: true,
    },
    {
      id: `pkg-${category.id}-gold`,
      categoryId: category.id,
      tier: 'Gold',
      name: `${category.name} Gold`,
      description:
        customOverrides?.Gold?.description ??
        `Signature ${category.name} storytelling combining traditional coverage with 4K cinematic highlight film.`,
      basePrice: goldPrice,
      selectedFacilityIds: customOverrides?.Gold?.facilities ?? defaultGold,
      optionalAddOnIds: ['fac-candid-photo', 'fac-drone-video', 'fac-printed-album'],
      active: true,
    },
    {
      id: `pkg-${category.id}-platinum`,
      categoryId: category.id,
      tier: 'Platinum',
      name: `${category.name} Platinum`,
      description:
        customOverrides?.Platinum?.description ??
        `Complete luxury ${category.name} production with candid portraits, cinema film, aerials, and social deliverables.`,
      basePrice: platinumPrice,
      selectedFacilityIds: customOverrides?.Platinum?.facilities ?? defaultPlatinum,
      optionalAddOnIds: ['fac-printed-album', 'fac-multiple-reels', 'fac-raw-data'],
      active: true,
    },
  ];
}

export function buildInitialPackages(categories: EventCategory[]): PackageTemplate[] {
  const packages: PackageTemplate[] = [];

  for (const cat of categories) {
    if (cat.id === 'cat-engagement') {
      packages.push(
        ...createStandardCategoryPackages(cat, 20000, 40000, 60000, {
          Silver: {
            facilities: ['fac-trad-photo', 'fac-trad-video', 'fac-pendrive'],
            description: 'Traditional Photography, Traditional Videography, and Pen Drive delivery for your Engagement.',
          },
          Gold: {
            facilities: ['fac-trad-photo', 'fac-trad-video', 'fac-cinematic-video', 'fac-youtube', 'fac-pendrive'],
            description:
              'Traditional coverage elevated with Cinematic Video highlight film, YouTube Delivery, and Pen Drive.',
          },
          Platinum: {
            facilities: [
              'fac-trad-photo',
              'fac-trad-video',
              'fac-cinematic-video',
              'fac-candid-photo',
              'fac-pdf-delivery',
              'fac-pendrive',
              'fac-ig-posts',
            ],
            description:
              'Complete Engagement experience featuring Candid Photography, Cinematic Video, PDF Delivery, Pen Drive, and Instagram Posts.',
          },
        })
      );
    } else if (cat.id === 'cat-wedding') {
      packages.push(
        ...createStandardCategoryPackages(cat, 35000, 55000, 130000, {
          Silver: {
            facilities: ['fac-trad-photo', 'fac-trad-video', 'fac-pendrive'],
            description: 'Traditional Photography, Traditional Videography, and Pen Drive delivery on your Wedding Day.',
          },
          Gold: {
            facilities: ['fac-trad-photo', 'fac-trad-video', 'fac-cinematic-video', 'fac-youtube', 'fac-pendrive'],
            description:
              'Traditional Photography & Videography paired with Cinematic Video on Wedding Day, YouTube Delivery, and Pen Drive.',
          },
          Platinum: {
            facilities: [
              'fac-trad-photo',
              'fac-trad-video',
              'fac-cinematic-video',
              'fac-candid-photo',
              'fac-drone-video',
              'fac-pdf-delivery',
              'fac-pendrive',
              'fac-ig-posts',
            ],
            description:
              'Grand Wedding production including Candid Photography, Cinematic Video, Drone Video on Wedding Day, PDF Delivery, Pen Drive, and Instagram Posts.',
          },
        })
      );
    } else if (cat.id === 'cat-maternity') {
      packages.push(
        ...createStandardCategoryPackages(cat, 10000, 16000, 26000, {
          Silver: {
            facilities: ['fac-maternity-shoot', 'fac-edited-photos', 'fac-pdf-delivery'],
            description: 'Intimate Maternity Photoshoot with curated color-graded portraits and PDF Photo Delivery.',
          },
          Gold: {
            facilities: ['fac-maternity-shoot', 'fac-cinematic-maternity', 'fac-edited-photos', 'fac-one-reel'],
            description: 'Maternity Photoshoot plus Cinematic Maternity Shoot and one bespoke Instagram reel.',
          },
          Platinum: {
            facilities: [
              'fac-maternity-shoot',
              'fac-cinematic-maternity',
              'fac-candid-photo',
              'fac-multiple-reels',
              'fac-digital-album',
            ],
            description: 'Full Maternity portrait & cinema production with multiple reels and digital heirloom album.',
          },
        })
      );
    } else if (cat.id === 'cat-haldi' || cat.id === 'cat-mehndi') {
      packages.push(...createStandardCategoryPackages(cat, 18000, 34000, 52000));
    } else if (cat.id === 'cat-sangeet' || cat.id === 'cat-pre-wedding') {
      packages.push(...createStandardCategoryPackages(cat, 22000, 42000, 68000));
    } else if (cat.id === 'cat-model-shoot' || cat.id === 'cat-pre-birthday') {
      packages.push(...createStandardCategoryPackages(cat, 12000, 22000, 36000));
    } else {
      packages.push(...createStandardCategoryPackages(cat, 16000, 30000, 48000));
    }
  }

  return packages;
}

export const INITIAL_PACKAGES: PackageTemplate[] = buildInitialPackages(INITIAL_CATEGORIES);

export const INITIAL_QUOTATIONS: QuotationRecord[] = [
  {
    id: 'quote-sample-1',
    quoteNumber: 'RP-2026-104',
    createdAt: '2026-12-10T10:30:00.000Z',
    customerName: 'Aarav & Meera Kulkarni',
    mobileNumber: '9820411290',
    events: [
      {
        id: 'ev-sample-1',
        categoryId: 'cat-engagement',
        categoryName: 'Engagement',
        eventDate: '2026-12-28',
        eventVenue: 'Taj Lands End Courtyard, Mumbai',
        packageId: 'pkg-cat-engagement-gold',
        packageTier: 'Gold',
        packageName: 'Engagement Gold',
        packageBasePrice: 40000,
        facilities: [
          { id: 'qf-1', facilityId: 'fac-trad-photo', name: 'Traditional Photography', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-2', facilityId: 'fac-trad-video', name: 'Traditional Videography', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-3', facilityId: 'fac-cinematic-video', name: 'Cinematic Video', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-4', facilityId: 'fac-youtube', name: 'YouTube Delivery', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-5', facilityId: 'fac-pendrive', name: 'Traditional Video Pen Drive', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
        ],
      },
      {
        id: 'ev-sample-2',
        categoryId: 'cat-wedding',
        categoryName: 'Wedding',
        eventDate: '2026-12-30',
        eventVenue: 'Heritage Palace Lawn, Udaipur',
        packageId: 'pkg-cat-wedding-platinum',
        packageTier: 'Platinum',
        packageName: 'Wedding Platinum',
        packageBasePrice: 130000,
        facilities: [
          { id: 'qf-6', facilityId: 'fac-trad-photo', name: 'Traditional Photography', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-7', facilityId: 'fac-trad-video', name: 'Traditional Videography', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-8', facilityId: 'fac-cinematic-video', name: 'Cinematic Video', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-9', facilityId: 'fac-candid-photo', name: 'Candid Photography', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-10', facilityId: 'fac-drone-video', name: 'Drone Video', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-11', facilityId: 'fac-pdf-delivery', name: 'PDF Photo Delivery', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-12', facilityId: 'fac-pendrive', name: 'Traditional Video Pen Drive', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
          { id: 'qf-13', facilityId: 'fac-ig-posts', name: 'Instagram Posts', price: 0, unit: 'per event', included: true, isBasePackageIncluded: true },
        ],
      },
    ],
    additionalServices: [
      { id: 'add-1', facilityId: 'fac-one-reel', name: 'One Reel', price: 2500, quantity: 2, unit: 'per reel' },
    ],
    albumSelected: true,
    albumPrice: 10000,
    albumQuantity: 1,
    customCharges: [],
    discount: 5000,
    advancePayment: 45000,
    specialNotes: 'Same-day teaser reel requested after pheras. Raw data drive provided by client.',
    templateStyle: 'Royal Ivory',
    subtotal: 185000,
    finalAmount: 180000,
    remainingAmount: 135000,
  },
];
