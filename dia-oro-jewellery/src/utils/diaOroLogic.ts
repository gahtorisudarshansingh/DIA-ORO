import type { AudienceMode, DailyHours, SiteConfig } from '../config';

/**
 * Computes completed years in business from establishedYear (2001).
 */
export function getYearsInBusiness(
  currentYear: number = new Date().getFullYear(),
  establishedYear: number = 2001
): number {
  return Math.max(0, currentYear - establishedYear);
}

/**
 * Formats the "25+ years" style heritage label.
 */
export function formatYearsInBusinessLabel(
  currentYear: number = new Date().getFullYear(),
  establishedYear: number = 2001
): string {
  return `${getYearsInBusiness(currentYear, establishedYear)}+ years`;
}

/**
 * Builds a WhatsApp click-to-chat URL with properly URL-encoded text.
 */
export function buildWhatsAppUrl(baseUrl: string, message: string): string {
  const trimmed = message.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export interface CollectionEnquiryInput {
  collectionName: string;
  shape?: string;
  carat?: string;
  goldColour?: string;
  budget?: string;
}

/**
 * Builds the exact collection modal WhatsApp message, omitting empty fields.
 * Template:
 * "Hello Dia Oro Jewellery, I'd like to enquire about {collection}. Shape: {shape}. Carat: {carat}. Gold: {gold}. Budget: {budget}. Could you share carat weights and prices?"
 */
export function buildCollectionEnquiryMessage(input: CollectionEnquiryInput): string {
  const parts: string[] = [
    `Hello Dia Oro Jewellery, I'd like to enquire about ${input.collectionName.trim()}.`,
  ];

  const shape = input.shape?.trim();
  const carat = input.carat?.trim();
  const gold = input.goldColour?.trim();
  const budget = input.budget?.trim();

  if (shape) parts.push(`Shape: ${shape}.`);
  if (carat) parts.push(`Carat: ${carat}.`);
  if (gold) parts.push(`Gold: ${gold}.`);
  if (budget) parts.push(`Budget: ${budget}.`);

  parts.push('Could you share carat weights and prices?');
  return parts.join(' ');
}

export interface ContactEnquiryInput {
  name: string;
  phone?: string;
  interest: string;
  preferredDate?: string;
  budget?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    interest?: string;
  };
}

/**
 * Validates required Contact form fields (Name and Interest).
 */
export function validateContactEnquiry(
  input: ContactEnquiryInput,
  messages: { nameRequired: string; interestRequired: string }
): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!input.name.trim()) {
    errors.name = messages.nameRequired;
  }
  if (!input.interest.trim()) {
    errors.interest = messages.interestRequired;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a single prefilled WhatsApp message from the contact form, omitting empty optional fields.
 */
export function buildContactEnquiryMessage(input: ContactEnquiryInput): string {
  const parts: string[] = [
    `Hello Dia Oro Jewellery, my name is ${input.name.trim()}.`,
    `I'm interested in: ${input.interest.trim()}.`,
  ];

  if (input.phone?.trim()) {
    parts.push(`Phone: ${input.phone.trim()}.`);
  }
  if (input.preferredDate?.trim()) {
    parts.push(`Preferred viewing date: ${input.preferredDate.trim()}.`);
  }
  if (input.budget?.trim()) {
    parts.push(`Budget: ${input.budget.trim()}.`);
  }
  if (input.message?.trim()) {
    parts.push(`Message: ${input.message.trim()}`);
  }

  return parts.join(' ');
}

/**
 * Predefined WhatsApp messages specified in the business brief.
 */
export const PRESET_WHATSAPP_MESSAGES = {
  privateViewing:
    "Hello Dia Oro Jewellery, I'd like to book a private diamond viewing.",
  caratAndPrice:
    "Hello Dia Oro Jewellery, could you share carat weights and prices for your handmade diamond and gold collections?",
  fourCs:
    "Hello Dia Oro Jewellery, I'd like guidance on choosing a diamond and understanding my options.",
  bespoke:
    "Hello Dia Oro Jewellery, I'd like to discuss a custom handmade diamond and gold piece.",
  trade:
    "Hello Dia Oro Jewellery, I'm a trade buyer interested in wholesale or manufacturing. Designs: … Quantity: … Timeline: …",
  general:
    "Hello Dia Oro Jewellery, I'd like to enquire about your handmade diamond and gold jewellery.",
} as const;

/**
 * Audience visibility rules from config.audience ("both" | "private" | "trade").
 */
export function getAudienceVisibility(audience: AudienceMode): {
  showPrivateViewing: boolean;
  showTrade: boolean;
} {
  return {
    showPrivateViewing: audience !== 'trade',
    showTrade: audience !== 'private',
  };
}

/**
 * Builds Google Maps search link from a verified street address.
 */
export function buildGoogleMapsSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export interface DubaiTimeStatus {
  mode: 'appointment' | 'open' | 'closed';
  todayDayIndex: number;
}

function parseTimeToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return -1;
  return h * 60 + m;
}

/**
 * Computes current Dubai weekday (0=Sun..6=Sat) and open/closed state in Asia/Dubai timezone.
 * When hours is null, strictly returns mode "appointment" without guessing hours.
 */
export function evaluateDubaiHoursStatus(
  hours: DailyHours[] | null,
  now: Date = new Date()
): DubaiTimeStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dubai',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const todayDayIndex = weekdayMap[weekdayPart] ?? 0;

  if (!hours || hours.length === 0) {
    return { mode: 'appointment', todayDayIndex };
  }

  const normalizedHour = hourPart === 24 ? 0 : hourPart;
  const currentMinutes = normalizedHour * 60 + minutePart;
  const todayEntry = hours.find((entry) => entry.day === todayDayIndex);

  if (!todayEntry || todayEntry.ranges.length === 0) {
    return { mode: 'closed', todayDayIndex };
  }

  const isOpen = todayEntry.ranges.some((range) => {
    const start = parseTimeToMinutes(range.open);
    const end = parseTimeToMinutes(range.close);
    return start >= 0 && end >= 0 && currentMinutes >= start && currentMinutes < end;
  });

  return {
    mode: isOpen ? 'open' : 'closed',
    todayDayIndex,
  };
}

/**
 * Returns only non-empty configured social links.
 */
export function getActiveSocialLinks(social: SiteConfig['social']): Array<{
  platform: 'instagram' | 'facebook' | 'linkedin';
  label: string;
  url: string;
}> {
  const items: Array<{
    platform: 'instagram' | 'facebook' | 'linkedin';
    label: string;
    url: string;
  }> = [];

  if (social.instagram.trim()) {
    items.push({ platform: 'instagram', label: 'Instagram', url: social.instagram.trim() });
  }
  if (social.facebook.trim()) {
    items.push({ platform: 'facebook', label: 'Facebook', url: social.facebook.trim() });
  }
  if (social.linkedin.trim()) {
    items.push({ platform: 'linkedin', label: 'LinkedIn', url: social.linkedin.trim() });
  }

  return items;
}

const SCHEMA_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/**
 * Builds Schema.org JewelryStore JSON-LD strictly from verified config facts.
 * - Never adds aggregateRating (1 review only).
 * - Adds sameAs only for filled social handles.
 * - Adds openingHoursSpecification only when config.hours is filled.
 */
export function buildJewelryStoreJsonLd(config: SiteConfig): Record<string, unknown> {
  const sameAs = getActiveSocialLinks(config.social).map((item) => item.url);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: config.legalName,
    description: config.category,
    foundingDate: String(config.establishedYear),
    telephone: config.contact.landlineDisplay,
    email: config.contact.email,
    image: config.media.ogShare,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address.streetAddressSchema,
      addressLocality: config.address.localitySchema,
      addressCountry: config.address.countryCode,
    },
  };

  if (config.domain.trim()) {
    schema.url = config.domain.trim();
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  if (config.hours && config.hours.length > 0) {
    const specs = config.hours.flatMap((entry) =>
      entry.ranges.map((range) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: SCHEMA_DAYS[entry.day],
        opens: range.open,
        closes: range.close,
      }))
    );

    if (specs.length > 0) {
      schema.openingHoursSpecification = specs;
    }
  }

  return schema;
}
