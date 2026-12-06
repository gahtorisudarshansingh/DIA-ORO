/**
 * Dia Oro Jewellery LLC — Single Source of Truth Configuration
 *
 * Edit this file to update contact details, hours, social links,
 * certifications, audience targeting, or media file paths.
 * Unconfirmed fields are intentionally null/empty and remain hidden in the UI until filled.
 */

export type AudienceMode = 'both' | 'private' | 'trade';

export interface DailyHours {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  day: number;
  label: string;
  labelAr: string;
  /** 24-hour HH:MM intervals in Asia/Dubai time. Empty array means closed. */
  ranges: Array<{ open: string; close: string }>;
}

export interface CollectionItemConfig {
  id: 'necklaces' | 'rings' | 'earrings-pendants' | 'bangles-bracelets';
  name: string;
  nameAr: string;
  shortInterestLabel: string;
  shortInterestLabelAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  fallbackImage?: string;
  objectPosition: string;
  alt: string;
  altAr: string;
}

export interface SiteConfig {
  legalName: string;
  displayName: string;
  establishedYear: number;
  category: string;
  address: {
    suite: string;
    building: string;
    street: string;
    district: string;
    area: string;
    city: string;
    country: string;
    countryCode: string;
    full: string;
    streetAddressSchema: string;
    localitySchema: string;
  };
  metro: {
    station: string;
    line: string;
    exits: string;
    full: string;
  };
  landmarks: string[];
  contact: {
    whatsappDisplay: string;
    whatsappDigits: string;
    whatsappBaseUrl: string;
    landlineDisplay: string;
    landlineHref: string;
    email: string;
  };
  media: {
    heroVideoMp4: string;
    heroVideoWebm: string | null;
    heroPoster: string;
    emblem: string;
    privateSalon: string;
    tradeDesk: string;
    diamondMacroBackdrop: string;
    bespokeSketch: string;
    ogShare: string;
  };
  collections: CollectionItemConfig[];

  // --- Unconfirmed fields (kept empty/null/disabled until confirmed by owner) ---
  /** Fill with 7 DailyHours entries to activate live Asia/Dubai Open/Closed status & hours table. */
  hours: DailyHours[] | null;
  domain: string;
  social: {
    instagram: string;
    facebook: string;
    linkedin: string;
  };
  /** Paste a Google Maps embed URL (https://www.google.com/maps/embed?...) to switch from card to iframe. */
  googleMapsPinUrl: string;
  /** Example: ["GIA", "IGI"] — hidden in UI while empty. */
  certificates: string[];
  /** Example: ["18K", "22K"] — hidden in UI while empty. */
  purities: string[];
  /** Controls visibility of Private Viewing and Trade sections: "both" | "private" | "trade". */
  audience: AudienceMode;
  reviewBadge: {
    enabled: boolean;
    text: string;
  };
  /** Kept empty and hidden unless explicitly confirmed by owner. */
  tradeAffiliation: string;
  /** Toggle to false once all illustrative photography is replaced with official showroom photography. */
  illustrativeImagesNotice: boolean;
}

export const siteConfig: SiteConfig = {
  legalName: 'Dia Oro Jewellery LLC',
  displayName: 'Dia Oro',
  establishedYear: 2001,
  category:
    'Fine diamond and gold jewellery. Retail, manufacturing and wholesale trading. Handmade.',

  address: {
    suite: 'Suite 108',
    building: 'Al Budoor Diamond Building',
    street: 'Sikka 12 Street',
    district: 'Al Daghaya',
    area: 'Gold Souq',
    city: 'Deira, Dubai',
    country: 'UAE',
    countryCode: 'AE',
    full: '108 Al Budoor Diamond Building, Sikka 12 Street, Al Daghaya, Gold Souq, Deira, Dubai, UAE',
    streetAddressSchema:
      '108 Al Budoor Diamond Building, Sikka 12 Street, Al Daghaya, Gold Souq',
    localitySchema: 'Deira, Dubai',
  },

  metro: {
    station: 'Gold Souq Metro Station',
    line: 'Dubai Metro Green Line',
    exits: 'Exits facing Al Daghaya / Al Khor Street',
    full: 'Gold Souq Metro Station (Dubai Metro Green Line), exits facing Al Daghaya / Al Khor Street',
  },

  landmarks: [
    'Heart of the Dubai Gold Souq',
    'Al Khor Street',
    'Al Daghaya Commercial District',
  ],

  contact: {
    whatsappDisplay: '+971 55 425 3609',
    whatsappDigits: '971554253609',
    whatsappBaseUrl: 'https://wa.me/971554253609',
    landlineDisplay: '+971 4 228 3614',
    landlineHref: 'tel:+97142283614',
    email: 'Diaorojewellery@gmail.com',
  },

  media: {
    heroVideoMp4: '/media/dia-oro-showcase.mp4',
    heroVideoWebm: null,
    heroPoster: '/images/hero-diamond-necklace.jpg',
    emblem: '/images/dia-oro-emblem.jpg',
    privateSalon: '/images/gold-souq-private-salon.jpg',
    tradeDesk: '/images/trade-desk.png',
    diamondMacroBackdrop: '/images/diamond-macro-backdrop.png',
    bespokeSketch: '/images/bespoke-sketch.png',
    ogShare: '/images/og-share.png',
  },

  collections: [
    {
      id: 'necklaces',
      name: 'Diamond Necklace Sets',
      nameAr: 'أطقم عقود الألماس',
      shortInterestLabel: 'Necklace set',
      shortInterestLabelAr: 'طقم عقد ألماس',
      description: 'Statement bridal collars and couture diamond sets.',
      descriptionAr: 'عقود زفاف فاخرة وأطقم ألماس مصاغة بعناية.',
      image: '/images/collection-necklace-sets.png',
      fallbackImage: '/images/hero-diamond-necklace.jpg',
      objectPosition: '50% 50%',
      alt: 'Handmade diamond necklace set with pear-drop diamonds and matching earrings on charcoal velvet',
      altAr: 'طقم عقد ألماس مصنوع يدوياً مع أقراط متناسقة على مخمل داكن',
    },
    {
      id: 'rings',
      name: 'Diamond Rings',
      nameAr: 'خواتم الألماس',
      shortInterestLabel: 'Ring',
      shortInterestLabelAr: 'خاتم ألماس',
      description: 'Solitaire, halo and pavé eternity styles in gold.',
      descriptionAr: 'تصاميم السوليتير والهالو وخواتم الإيترنيتي المرصعة بالألماس والذهب.',
      image: '/images/collection-diamond-rings.jpg',
      objectPosition: '50% 50%',
      alt: 'Three handmade diamond rings in gold featuring solitaire, cushion halo and eternity styles on dark stone',
      altAr: 'ثلاثة خواتم ألماس مصنوعة يدوياً من الذهب بتصاميم السوليتير والهالو والإيترنيتي',
    },
    {
      id: 'earrings-pendants',
      name: 'Earrings & Pendant Sets',
      nameAr: 'أطقم الأقراط والتعليقات',
      shortInterestLabel: 'Earrings & pendant',
      shortInterestLabelAr: 'أقراط وتعليقة',
      description: 'Matching handmade drops, studs and pendant sets.',
      descriptionAr: 'أقراط متدلية ومرصعة وتعليقات متناسقة مصنوعة يدوياً.',
      image: '/images/collection-earrings-pendants.jpg',
      objectPosition: '50% 50%',
      alt: 'Matching handmade gold diamond drop earrings and circular halo pendant set on dark suede',
      altAr: 'طقم متناسق من أقراط الألماس المتدلية وتعليقة هالو من الذهب',
    },
    {
      id: 'bangles-bracelets',
      name: 'Bangles & Tennis Bracelets',
      nameAr: 'الأساور وأساور التنس',
      shortInterestLabel: 'Bangle or bracelet',
      shortInterestLabelAr: 'سوار أو سوار تنس',
      description: 'Hinged diamond bangles and classic tennis bracelets.',
      descriptionAr: 'أساور ألماس مفصلية وأساور تنس كلاسيكية من الذهب.',
      image: '/images/collection-diamond-bangles.jpg',
      objectPosition: '50% 50%',
      alt: 'Hinged gold diamond bangles alongside classic diamond tennis bracelets resting on travertine stone',
      altAr: 'أساور ألماس مفصلية من الذهب بجانب أساور تنس كلاسيكية على حجر الترافرتين',
    },
  ],

  // Unconfirmed details — remain hidden in the UI until populated by the owner
  hours: null,
  domain: '',
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  googleMapsPinUrl: '',
  certificates: [],
  purities: [],
  audience: 'both',
  reviewBadge: {
    enabled: false,
    text: 'Rated 5.0 on Yello UAE (1 review)',
  },
  tradeAffiliation: '',
  illustrativeImagesNotice: true,
};
