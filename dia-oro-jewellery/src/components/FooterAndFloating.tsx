import React from 'react';
import { siteConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import {
  buildWhatsAppUrl,
  getActiveSocialLinks,
  getAudienceVisibility,
  PRESET_WHATSAPP_MESSAGES,
} from '../utils/diaOroLogic';
import { MailIcon, PhoneIcon, SocialIcon, WhatsAppIcon } from './Icons';

interface FooterAndFloatingProps {
  locale: Locale;
  t: Translations;
}

export function FooterAndFloating({ locale, t }: FooterAndFloatingProps) {
  const { showPrivateViewing, showTrade } = getAudienceVisibility(siteConfig.audience);
  const socialLinks = getActiveSocialLinks(siteConfig.social);

  const floatingWhatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.caratAndPrice
  );

  const quickLinks = [
    { href: '#collections', label: t.nav.collections, visible: true },
    { href: '#4cs', label: t.nav.fourCs, visible: true },
    { href: '#private-viewing', label: t.nav.privateViewing, visible: showPrivateViewing },
    { href: '#trade', label: t.nav.trade, visible: showTrade },
    { href: '#visit', label: t.nav.visit, visible: true },
    { href: '#contact', label: t.nav.contact, visible: true },
  ].filter((link) => link.visible);

  return (
    <>
      {/* 11. Footer (extra bottom padding on mobile so sticky bar never overlaps text) */}
      <footer className="bg-obsidian pb-28 pt-16 text-ivory md:pb-14">
        <div className="brass-hairline mx-auto mb-14 max-w-[1200px] opacity-60" aria-hidden="true" />

        <div className="mx-auto max-w-[1200px] px-5">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand & Positioning */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.media.emblem}
                  alt="Dia Oro Jewellery emblem"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-10 rounded-full border border-brass/35 object-cover"
                />
                <div className="leading-none">
                  <p className="font-display text-xl tracking-[0.18em] text-ivory">
                    DIA ORO
                  </p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-brass-light/85">
                    {t.brandSubtitle}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-champagne/80">
                {t.footer.positioning}
              </p>

              {socialLinks.length > 0 ? (
                <div className="mt-6">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-brass-light">
                    {t.footer.followHeading}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-11 w-11 items-center justify-center border border-brass/35 text-champagne transition-colors hover:border-brass hover:text-brass-light"
                      >
                        <SocialIcon platform={social.platform} size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-brass-light">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-champagne/85">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center transition-colors hover:text-brass-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-brass-light">
                {t.footer.contactHeading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-champagne/85">
                <li>
                  <a
                    href={floatingWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-brass-light"
                  >
                    <WhatsAppIcon size={15} className="shrink-0 text-whatsapp" />
                    <span dir="ltr" className="tabular-nums">
                      {siteConfig.contact.whatsappDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.landlineHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-brass-light"
                  >
                    <PhoneIcon size={15} className="shrink-0 text-brass" />
                    <span dir="ltr" className="tabular-nums">
                      {siteConfig.contact.landlineDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-brass-light"
                  >
                    <MailIcon size={15} className="shrink-0 text-brass" />
                    <span dir="ltr" className="break-all">
                      {siteConfig.contact.email}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Showroom & Hours */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-brass-light">
                {t.footer.showroomHeading}
              </h3>
              <address
                dir="ltr"
                className="mt-4 not-italic text-sm leading-relaxed text-champagne/85"
              >
                {siteConfig.address.full}
              </address>

              <h3 className="mt-6 text-xs font-semibold tracking-[0.2em] uppercase text-brass-light">
                {t.footer.hoursHeading}
              </h3>
              {!siteConfig.hours ? (
                <p className="mt-2 text-sm text-champagne/80">
                  {t.footer.appointmentLine}
                </p>
              ) : (
                <ul className="mt-2 space-y-1 text-xs text-champagne/80">
                  {siteConfig.hours.map((entry) => (
                    <li key={entry.day} className="flex justify-between gap-2">
                      <span>{locale === 'ar' ? entry.labelAr : entry.label}</span>
                      <span dir="ltr" className="tabular-nums">
                        {entry.ranges.length === 0
                          ? t.visit.closedLabel
                          : entry.ranges.map((r) => `${r.open}–${r.close}`).join(', ')}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-walnut/60 pt-6 text-xs text-champagne/70 md:flex-row md:items-center">
            <p>{t.footer.copyright}</p>
            {siteConfig.illustrativeImagesNotice ? (
              <p>{t.footer.disclaimer}</p>
            ) : null}
          </div>
        </div>
      </footer>

      {/* 12. Desktop/Tablet Floating WhatsApp Button (56px, 5s pulse, hover tooltip) */}
      <div className="fixed bottom-6 end-6 z-40 hidden items-center gap-3 md:flex">
        <a
          href={floatingWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.whatsappAria}
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-obsidian shadow-[0_12px_30px_rgba(0,0,0,0.45)] animate-whatsapp-pulse transition-transform duration-200 hover:scale-105"
        >
          <span
            role="tooltip"
            className="pointer-events-none absolute end-[4.25rem] whitespace-nowrap border border-brass/35 bg-obsidian/95 px-3.5 py-2 text-xs font-medium tracking-[0.04em] text-ivory opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {t.floating.tooltip}
          </span>
          <WhatsAppIcon size={25} />
        </a>
      </div>

      {/* 12. Mobile Sticky Bottom Bar (Call + WhatsApp, safe-area padding) */}
      <div
        role="region"
        aria-label="Quick contact bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-brass/30 bg-obsidian/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href={siteConfig.contact.landlineHref}
            className="flex min-h-[44px] items-center justify-center gap-2 border border-brass/50 bg-espresso/60 px-4 py-2 text-sm font-medium text-ivory"
          >
            <PhoneIcon size={16} className="text-brass-light" />
            <span>{t.floating.mobileCall}</span>
          </a>
          <a
            href={floatingWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 bg-whatsapp px-4 py-2 text-sm font-semibold text-obsidian"
          >
            <WhatsAppIcon size={17} />
            <span>{t.floating.mobileWhatsapp}</span>
          </a>
        </div>
      </div>
    </>
  );
}
