import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig, type DailyHours } from '../config';
import {
  buildCollectionEnquiryMessage,
  buildContactEnquiryMessage,
  buildGoogleMapsSearchUrl,
  buildJewelryStoreJsonLd,
  buildWhatsAppUrl,
  evaluateDubaiHoursStatus,
  formatYearsInBusinessLabel,
  getActiveSocialLinks,
  getAudienceVisibility,
  getYearsInBusiness,
  validateContactEnquiry,
} from './diaOroLogic';

test('computes years in business dynamically from 2001', () => {
  assert.equal(getYearsInBusiness(2026, 2001), 25);
  assert.equal(formatYearsInBusinessLabel(2026, 2001), '25+ years');
  assert.equal(formatYearsInBusinessLabel(2030, 2001), '29+ years');
});

test('collection enquiry message includes filled fields and omits empty fields', () => {
  const full = buildCollectionEnquiryMessage({
    collectionName: 'Diamond Rings',
    shape: 'Cushion',
    carat: '1.5 ct',
    goldColour: 'White',
    budget: 'AED 25,000',
  });
  assert.equal(
    full,
    "Hello Dia Oro Jewellery, I'd like to enquire about Diamond Rings. Shape: Cushion. Carat: 1.5 ct. Gold: White. Budget: AED 25,000. Could you share carat weights and prices?"
  );

  const sparse = buildCollectionEnquiryMessage({
    collectionName: 'Diamond Necklace Sets',
    shape: 'Pear',
    carat: '   ',
    goldColour: '',
    budget: '',
  });
  assert.equal(
    sparse,
    "Hello Dia Oro Jewellery, I'd like to enquire about Diamond Necklace Sets. Shape: Pear. Could you share carat weights and prices?"
  );
  assert.equal(sparse.includes('Carat:'), false);
  assert.equal(sparse.includes('Gold:'), false);
  assert.equal(sparse.includes('Budget:'), false);
});

test('WhatsApp URL encodes message cleanly against official number', () => {
  const msg = "Hello Dia Oro Jewellery, I'd like to book a private diamond viewing.";
  const url = buildWhatsAppUrl(siteConfig.contact.whatsappBaseUrl, msg);
  assert.equal(
    url,
    `https://wa.me/971554253609?text=${encodeURIComponent(msg)}`
  );
});

test('contact form validation catches missing required fields and formats message cleanly', () => {
  const invalid = validateContactEnquiry(
    { name: '   ', interest: '' },
    { nameRequired: 'Name required', interestRequired: 'Interest required' }
  );
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, 'Name required');
  assert.equal(invalid.errors.interest, 'Interest required');

  const valid = validateContactEnquiry(
    { name: 'Amina', interest: 'Necklace set' },
    { nameRequired: 'Name required', interestRequired: 'Interest required' }
  );
  assert.equal(valid.valid, true);

  const msg = buildContactEnquiryMessage({
    name: 'Amina',
    interest: 'Necklace set',
    preferredDate: '2026-12-15',
    phone: '',
    budget: '',
    message: 'Bridal collar viewing',
  });
  assert.equal(
    msg,
    "Hello Dia Oro Jewellery, my name is Amina. I'm interested in: Necklace set. Preferred viewing date: 2026-12-15. Message: Bridal collar viewing"
  );
  assert.equal(msg.includes('Phone:'), false);
  assert.equal(msg.includes('Budget:'), false);
});

test('audience visibility hides Trade for private mode and Private Viewing for trade mode', () => {
  assert.deepEqual(getAudienceVisibility('both'), {
    showPrivateViewing: true,
    showTrade: true,
  });
  assert.deepEqual(getAudienceVisibility('private'), {
    showPrivateViewing: true,
    showTrade: false,
  });
  assert.deepEqual(getAudienceVisibility('trade'), {
    showPrivateViewing: false,
    showTrade: true,
  });
});

test('Dubai hours evaluator returns appointment mode when hours are null and evaluates open/closed accurately when provided', () => {
  assert.equal(evaluateDubaiHoursStatus(null).mode, 'appointment');

  const sampleHours: DailyHours[] = [
    { day: 0, label: 'Sunday', labelAr: 'الأحد', ranges: [{ open: '10:00', close: '20:00' }] },
    { day: 1, label: 'Monday', labelAr: 'الإثنين', ranges: [{ open: '10:00', close: '20:00' }] },
    { day: 2, label: 'Tuesday', labelAr: 'الثلاثاء', ranges: [{ open: '10:00', close: '20:00' }] },
    { day: 3, label: 'Wednesday', labelAr: 'الأربعاء', ranges: [{ open: '10:00', close: '20:00' }] },
    { day: 4, label: 'Thursday', labelAr: 'الخميس', ranges: [{ open: '10:00', close: '20:00' }] },
    { day: 5, label: 'Friday', labelAr: 'الجمعة', ranges: [] },
    { day: 6, label: 'Saturday', labelAr: 'السبت', ranges: [{ open: '10:00', close: '20:00' }] },
  ];

  // Monday 14:00 Dubai time (UTC+4 -> 10:00Z)
  const mondayOpen = new Date('2026-12-07T10:00:00Z');
  assert.equal(evaluateDubaiHoursStatus(sampleHours, mondayOpen).mode, 'open');

  // Monday 22:00 Dubai time (UTC+4 -> 18:00Z)
  const mondayClosed = new Date('2026-12-07T18:00:00Z');
  assert.equal(evaluateDubaiHoursStatus(sampleHours, mondayClosed).mode, 'closed');

  // Friday 15:00 Dubai time (UTC+4 -> 11:00Z)
  const fridayClosed = new Date('2026-12-11T11:00:00Z');
  assert.equal(evaluateDubaiHoursStatus(sampleHours, fridayClosed).mode, 'closed');
});

test('JSON-LD JewelryStore obeys strict verified-facts policy', () => {
  const ld = buildJewelryStoreJsonLd(siteConfig);
  assert.equal(ld['@type'], 'JewelryStore');
  assert.equal(ld.name, 'Dia Oro Jewellery LLC');
  assert.equal(ld.foundingDate, '2001');
  assert.equal(ld.telephone, '+971 4 228 3614');
  assert.equal(ld.email, 'Diaorojewellery@gmail.com');
  assert.equal('aggregateRating' in ld, false);
  assert.equal('sameAs' in ld, false);
  assert.equal('openingHoursSpecification' in ld, false);

  const enriched = buildJewelryStoreJsonLd({
    ...siteConfig,
    social: {
      instagram: 'https://instagram.com/diaoro',
      facebook: '',
      linkedin: '',
    },
    hours: [
      { day: 1, label: 'Monday', labelAr: 'الإثنين', ranges: [{ open: '10:00', close: '20:00' }] },
    ],
  });
  assert.deepEqual(enriched.sameAs, ['https://instagram.com/diaoro']);
  assert.ok(Array.isArray(enriched.openingHoursSpecification));
  assert.equal(getActiveSocialLinks(siteConfig.social).length, 0);
});

test('Google Maps URL encodes exact Gold Souq address', () => {
  const url = buildGoogleMapsSearchUrl(siteConfig.address.full);
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(url.includes('Al%20Budoor%20Diamond%20Building'));
});
