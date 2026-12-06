import React, { useId, useState } from 'react';
import { siteConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import {
  buildContactEnquiryMessage,
  buildGoogleMapsSearchUrl,
  buildWhatsAppUrl,
  evaluateDubaiHoursStatus,
  PRESET_WHATSAPP_MESSAGES,
  validateContactEnquiry,
} from '../utils/diaOroLogic';
import {
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MetroIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from './Icons';
import { RevealBlock, SectionHeading } from './MotionPrimitives';

interface VisitAndContactSectionsProps {
  locale: Locale;
  t: Translations;
}

export function VisitAndContactSections({
  locale,
  t,
}: VisitAndContactSectionsProps) {
  const dubaiStatus = evaluateDubaiHoursStatus(siteConfig.hours);
  const mapsUrl = buildGoogleMapsSearchUrl(siteConfig.address.full);
  const generalWhatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.general
  );

  // Contact form state (zero server calls; builds WhatsApp URL client-side)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; interest?: string }>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );

  const nameId = useId();
  const phoneId = useId();
  const interestId = useId();
  const dateId = useId();
  const budgetId = useId();
  const messageId = useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactEnquiry(
      { name, phone, interest, preferredDate, budget, message },
      {
        nameRequired: t.contact.validationNameRequired,
        interestRequired: t.contact.validationInterestRequired,
      }
    );

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedWhatsappUrl(null);
      return;
    }

    setErrors({});
    const compiledMessage = buildContactEnquiryMessage({
      name,
      phone,
      interest,
      preferredDate,
      budget,
      message,
    });
    const url = buildWhatsAppUrl(
      siteConfig.contact.whatsappBaseUrl,
      compiledMessage
    );
    setSubmittedWhatsappUrl(url);

    // Open in a new tab via an anchor element (avoids window.open inside embedded sandboxes)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* 9. Visit the Showroom (Champagne Two-Column) */}
      <section
        id="visit"
        aria-labelledby="visit-heading"
        className="bg-champagne py-20 text-ink sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5">
          <RevealBlock>
            <div id="visit-heading">
              <SectionHeading
                eyebrow={t.visit.eyebrow}
                title={t.visit.heading}
                tone="light"
              />
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Address, Directions, Hours */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <RevealBlock>
                <div className="space-y-8">
                  {/* Verified Address */}
                  <div>
                    <p className="text-xs font-medium tracking-[0.2em] uppercase text-walnut">
                      {t.visit.addressHeading}
                    </p>
                    <address
                      dir="ltr"
                      className="mt-2.5 not-italic font-display text-2xl leading-snug text-ink"
                    >
                      {siteConfig.address.full}
                    </address>
                  </div>

                  {/* How to Find Us */}
                  <div className="border-t border-walnut/20 pt-6">
                    <p className="text-xs font-medium tracking-[0.2em] uppercase text-walnut">
                      {t.visit.directionsHeading}
                    </p>
                    <ul className="mt-4 space-y-3.5 text-base text-ink/85">
                      <li className="flex items-start gap-3">
                        <MetroIcon size={18} className="mt-1 shrink-0 text-walnut" />
                        <span>
                          <strong className="font-semibold text-ink">
                            {t.visit.metroLabel}:
                          </strong>{' '}
                          <span dir="ltr">{siteConfig.metro.full}</span>
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <PinIcon size={18} className="mt-1 shrink-0 text-walnut" />
                        <span>
                          <strong className="font-semibold text-ink">
                            {t.visit.landmarksLabel}:
                          </strong>{' '}
                          <span dir="ltr">{siteConfig.landmarks.join(' · ')}</span>
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Showroom Hours Card */}
                  <div className="border border-walnut/25 bg-ivory/75 p-6">
                    <div className="flex items-center gap-2.5">
                      <ClockIcon size={17} className="text-walnut" />
                      <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-walnut">
                        {t.visit.hoursHeading}
                      </h3>
                    </div>

                    {!siteConfig.hours ? (
                      <p className="mt-3 text-base leading-relaxed text-ink/85">
                        {t.visit.appointmentNotice}
                      </p>
                    ) : (
                      <dl className="mt-4 divide-y divide-walnut/15 text-sm">
                        {siteConfig.hours.map((entry) => {
                          const isToday = entry.day === dubaiStatus.todayDayIndex;
                          return (
                            <div
                              key={entry.day}
                              className={`flex items-center justify-between py-2 ${
                                isToday ? 'font-semibold text-ink' : 'text-ink/80'
                              }`}
                            >
                              <dt className="flex items-center gap-2">
                                <span>
                                  {locale === 'ar' ? entry.labelAr : entry.label}
                                </span>
                                {isToday ? (
                                  <span className="text-xs tracking-[0.12em] uppercase text-walnut">
                                    · {t.visit.todayLabel}
                                  </span>
                                ) : null}
                              </dt>
                              <dd dir="ltr" className="tabular-nums">
                                {entry.ranges.length === 0
                                  ? t.visit.closedLabel
                                  : entry.ranges
                                      .map((r) => `${r.open} – ${r.close}`)
                                      .join(', ')}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                    )}
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* Right Column: Styled Map Card or Embed + 3 Action Buttons */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <RevealBlock delay={0.1} className="flex flex-1 flex-col">
                {siteConfig.googleMapsPinUrl ? (
                  <div className="min-h-[340px] flex-1 overflow-hidden border border-walnut/25 bg-obsidian">
                    <iframe
                      src={siteConfig.googleMapsPinUrl}
                      title="Dia Oro Jewellery LLC — Dubai Gold Souq Map"
                      className="h-full min-h-[340px] w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden border border-walnut/30 bg-obsidian p-7 text-ivory sm:p-9">
                    {/* Subtle architectural Deira street grid lines */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 600 400"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <g stroke="#C8A862" strokeWidth="0.8" fill="none">
                        <path d="M0 90 H600 M0 190 H600 M0 295 H600" />
                        <path d="M110 0 V400 M260 0 V400 M420 0 V400 M525 0 V400" />
                        <path d="M60 400 L280 0 M230 400 L480 0" strokeDasharray="4 6" />
                        <circle cx="315" cy="190" r="64" strokeOpacity="0.65" />
                        <circle cx="315" cy="190" r="118" strokeOpacity="0.3" />
                      </g>
                    </svg>

                    <div className="relative z-10 flex items-center justify-between text-xs tracking-[0.2em] uppercase text-brass-light">
                      <span>GOLD SOUQ · DEIRA</span>
                      <span>DUBAI, UAE</span>
                    </div>

                    {/* Center Pin Marker */}
                    <div className="relative z-10 my-8 flex flex-col items-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center border border-brass bg-espresso/90 text-brass-light">
                        <PinIcon size={24} />
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-normal text-ivory">
                        {t.visit.mapCardTitle}
                      </h3>
                      <p className="mt-1.5 text-sm text-champagne/80">
                        {t.visit.mapCardSub}
                      </p>
                    </div>

                    <div className="relative z-10 flex justify-center">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brass-fill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-obsidian transition-opacity hover:opacity-95"
                      >
                        <span>{t.visit.openInMaps}</span>
                        <ExternalLinkIcon size={15} />
                      </a>
                    </div>
                  </div>
                )}

                {/* Showroom Quick Action Row */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-walnut/35 bg-ivory/80 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ivory"
                  >
                    <PinIcon size={15} className="text-walnut" />
                    <span>{t.visit.openInMaps}</span>
                  </a>

                  <a
                    href={siteConfig.contact.landlineHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-walnut/35 bg-ivory/80 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ivory"
                  >
                    <PhoneIcon size={15} className="text-walnut" />
                    <span>{t.visit.callShowroom}</span>
                  </a>

                  <a
                    href={generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-obsidian px-4 py-3 text-sm font-medium text-ivory transition-colors hover:bg-espresso"
                  >
                    <WhatsAppIcon size={15} className="text-brass-light" />
                    <span>{t.visit.whatsappUs}</span>
                  </a>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Contact & Enquiry Form (Obsidian with subtle diamond macro backdrop) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative overflow-hidden bg-obsidian py-20 text-ivory sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src={siteConfig.media.diamondMacroBackdrop}
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: '70% 50%' }}
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/92 to-obsidian/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5">
          <RevealBlock>
            <div id="contact-heading">
              <SectionHeading
                eyebrow={t.contact.eyebrow}
                title={t.contact.heading}
                intro={t.contact.intro}
                tone="dark"
              />
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            {/* Form */}
            <div className="lg:col-span-7">
              <RevealBlock>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-brass/25 bg-espresso/60 p-6 backdrop-blur-xs sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name (required) */}
                    <div>
                      <label
                        htmlFor={nameId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.nameLabel} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={nameId}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${nameId}-error` : undefined}
                        placeholder={t.contact.namePlaceholder}
                        className={`mt-2 min-h-[46px] w-full border bg-obsidian/70 px-4 py-2.5 text-base text-ivory placeholder:text-champagne/40 focus:border-brass focus:outline-none ${
                          errors.name ? 'border-red-400' : 'border-walnut'
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id={`${nameId}-error`}
                          role="alert"
                          className="mt-1.5 text-sm text-red-300"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    {/* Phone (optional) */}
                    <div>
                      <label
                        htmlFor={phoneId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.phoneLabel}{' '}
                        <span className="font-normal normal-case tracking-normal text-champagne/60">
                          ({t.contact.optional})
                        </span>
                      </label>
                      <input
                        id={phoneId}
                        name="phone"
                        type="tel"
                        dir="ltr"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="mt-2 min-h-[46px] w-full border border-walnut bg-obsidian/70 px-4 py-2.5 text-base text-ivory placeholder:text-champagne/40 focus:border-brass focus:outline-none"
                      />
                    </div>

                    {/* Interest (required) */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={interestId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.interestLabel} <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id={interestId}
                        name="interest"
                        required
                        value={interest}
                        onChange={(e) => {
                          setInterest(e.target.value);
                          if (errors.interest) {
                            setErrors((prev) => ({ ...prev, interest: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.interest)}
                        aria-describedby={
                          errors.interest ? `${interestId}-error` : undefined
                        }
                        className={`mt-2 min-h-[46px] w-full border bg-obsidian/85 px-4 py-2.5 text-base text-ivory focus:border-brass focus:outline-none ${
                          errors.interest ? 'border-red-400' : 'border-walnut'
                        }`}
                      >
                        <option value="">{t.contact.interestPlaceholder}</option>
                        {t.contact.interestOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.interest ? (
                        <p
                          id={`${interestId}-error`}
                          role="alert"
                          className="mt-1.5 text-sm text-red-300"
                        >
                          {errors.interest}
                        </p>
                      ) : null}
                    </div>

                    {/* Preferred viewing date (optional) */}
                    <div>
                      <label
                        htmlFor={dateId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.dateLabel}{' '}
                        <span className="font-normal normal-case tracking-normal text-champagne/60">
                          ({t.contact.optional})
                        </span>
                      </label>
                      <input
                        id={dateId}
                        name="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-walnut bg-obsidian/70 px-4 py-2.5 text-base text-ivory [color-scheme:dark] focus:border-brass focus:outline-none"
                      />
                    </div>

                    {/* Budget (optional) */}
                    <div>
                      <label
                        htmlFor={budgetId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.budgetLabel}{' '}
                        <span className="font-normal normal-case tracking-normal text-champagne/60">
                          ({t.contact.optional})
                        </span>
                      </label>
                      <input
                        id={budgetId}
                        name="budget"
                        type="text"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder={t.contact.budgetPlaceholder}
                        className="mt-2 min-h-[46px] w-full border border-walnut bg-obsidian/70 px-4 py-2.5 text-base text-ivory placeholder:text-champagne/40 focus:border-brass focus:outline-none"
                      />
                    </div>

                    {/* Message (optional) */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={messageId}
                        className="block text-xs font-medium tracking-[0.16em] uppercase text-brass-light"
                      >
                        {t.contact.messageLabel}{' '}
                        <span className="font-normal normal-case tracking-normal text-champagne/60">
                          ({t.contact.optional})
                        </span>
                      </label>
                      <textarea
                        id={messageId}
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contact.messagePlaceholder}
                        className="mt-2 w-full border border-walnut bg-obsidian/70 px-4 py-3 text-base text-ivory placeholder:text-champagne/40 focus:border-brass focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-whatsapp px-7 py-3.5 text-base font-semibold text-obsidian transition-opacity hover:opacity-95"
                    >
                      <WhatsAppIcon size={18} />
                      <span>{t.contact.submitCta}</span>
                    </button>
                    <p className="text-xs leading-relaxed text-champagne/75">
                      {t.contact.noServerNote}
                    </p>
                  </div>

                  {submittedWhatsappUrl ? (
                    <div
                      role="status"
                      className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-brass/40 bg-obsidian/80 px-4 py-3 text-sm text-champagne"
                    >
                      <span>{t.contact.submittedNotice}</span>
                      <a
                        href={submittedWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brass-light underline decoration-brass underline-offset-4 hover:text-ivory"
                      >
                        {t.contact.openWhatsappAgain}
                      </a>
                    </div>
                  ) : null}
                </form>
              </RevealBlock>
            </div>

            {/* Direct Contact Channels */}
            <div className="lg:col-span-5">
              <RevealBlock delay={0.1}>
                <div className="border-t border-brass/30 pt-6 lg:border-t-0 lg:pt-0">
                  <p className="text-xs font-medium tracking-[0.22em] uppercase text-brass-light">
                    {t.contact.directChannelsHeading}
                  </p>

                  <div className="mt-6 divide-y divide-walnut/60 border-y border-walnut/60">
                    {/* WhatsApp / Mobile */}
                    <a
                      href={generalWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[68px] items-center gap-4 py-5 transition-colors hover:text-brass-light"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-brass/35 bg-espresso/80 text-whatsapp">
                        <WhatsAppIcon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs tracking-[0.16em] uppercase text-champagne/70">
                          {t.contact.whatsappChannelLabel}
                        </span>
                        <span
                          dir="ltr"
                          className="mt-1 inline-block text-lg font-medium text-ivory tabular-nums group-hover:text-brass-light"
                        >
                          {siteConfig.contact.whatsappDisplay}
                        </span>
                      </span>
                    </a>

                    {/* Landline */}
                    <a
                      href={siteConfig.contact.landlineHref}
                      className="group flex min-h-[68px] items-center gap-4 py-5 transition-colors hover:text-brass-light"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-brass/35 bg-espresso/80 text-brass-light">
                        <PhoneIcon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs tracking-[0.16em] uppercase text-champagne/70">
                          {t.contact.landlineChannelLabel}
                        </span>
                        <span
                          dir="ltr"
                          className="mt-1 inline-block text-lg font-medium text-ivory tabular-nums group-hover:text-brass-light"
                        >
                          {siteConfig.contact.landlineDisplay}
                        </span>
                      </span>
                    </a>

                    {/* Email */}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="group flex min-h-[68px] items-center gap-4 py-5 transition-colors hover:text-brass-light"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-brass/35 bg-espresso/80 text-brass-light">
                        <MailIcon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs tracking-[0.16em] uppercase text-champagne/70">
                          {t.contact.emailChannelLabel}
                        </span>
                        <span
                          dir="ltr"
                          className="mt-1 block break-all text-base font-medium text-ivory group-hover:text-brass-light sm:text-lg"
                        >
                          {siteConfig.contact.email}
                        </span>
                      </span>
                    </a>
                  </div>

                  {/* Showroom reminder */}
                  <div className="mt-7 border border-walnut/60 bg-espresso/45 p-5">
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-brass-light">
                      {siteConfig.legalName}
                    </p>
                    <p dir="ltr" className="mt-2 text-sm leading-relaxed text-champagne/85">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
