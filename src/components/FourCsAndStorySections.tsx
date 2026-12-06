import React from 'react';
import { siteConfig } from '../config';
import type { Translations } from '../i18n';
import {
  buildWhatsAppUrl,
  getAudienceVisibility,
  PRESET_WHATSAPP_MESSAGES,
} from '../utils/diaOroLogic';
import {
  CaratIcon,
  CheckIcon,
  ClarityIcon,
  ColourIcon,
  CutIcon,
  WhatsAppIcon,
} from './Icons';
import { ImageSlot } from './ImageSlot';
import { RevealBlock, SectionHeading, SparkleStar } from './MotionPrimitives';

interface FourCsAndStorySectionsProps {
  t: Translations;
}

const FOUR_C_ICONS = {
  carat: CaratIcon,
  cut: CutIcon,
  colour: ColourIcon,
  clarity: ClarityIcon,
} as const;

export function FourCsAndStorySections({ t }: FourCsAndStorySectionsProps) {
  const { showPrivateViewing, showTrade } = getAudienceVisibility(siteConfig.audience);

  const fourCsUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.fourCs
  );
  const privateViewingUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.privateViewing
  );
  const bespokeUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.bespoke
  );
  const tradeUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.trade
  );

  return (
    <>
      {/* 5. The 4Cs (Champagne with subtle diamond macro backdrop) */}
      <section
        id="4cs"
        aria-labelledby="four-cs-heading"
        className="relative overflow-hidden bg-champagne py-20 text-ink sm:py-24 lg:py-28"
      >
        {/* Subtle macro diamond backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={siteConfig.media.diamondMacroBackdrop}
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: '70% 50%' }}
            className="h-full w-full object-cover opacity-[0.11] mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-champagne/80 via-champagne/65 to-champagne/90" />
          {/* 2 subtle ice sparkles over the 4Cs backdrop */}
          <SparkleStar
            size={12}
            duration="4.8s"
            delay="0.8s"
            className="absolute end-[12%] top-[18%] !text-walnut/45"
          />
          <SparkleStar
            size={10}
            duration="3.9s"
            delay="2.1s"
            className="absolute end-[22%] bottom-[22%] !text-walnut/35"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5">
          <RevealBlock>
            <div id="four-cs-heading">
              <SectionHeading
                eyebrow={t.fourCs.eyebrow}
                title={t.fourCs.heading}
                intro={t.fourCs.intro}
                tone="light"
              />
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7">
            {t.fourCs.items.map((item, idx) => {
              const Icon = FOUR_C_ICONS[item.key];
              return (
                <RevealBlock key={item.key} delay={idx * 0.08}>
                  <article className="flex h-full flex-col border-t border-walnut/30 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-walnut">
                        <Icon size={28} />
                      </span>
                      <span className="text-xs font-medium tracking-[0.2em] text-walnut/70 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-normal text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.68] text-ink/80">
                      {item.body}
                    </p>
                  </article>
                </RevealBlock>
              );
            })}
          </div>

          <RevealBlock delay={0.18}>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-walnut/25 pt-8 md:flex-row md:items-center">
              <div>
                <p className="font-display text-xl italic text-ink sm:text-2xl">
                  {t.fourCs.closing}
                </p>
                {siteConfig.certificates.length > 0 ? (
                  <p className="mt-2 text-sm text-walnut">
                    {t.fourCs.certificationPrefix} ({siteConfig.certificates.join(', ')})
                    {t.fourCs.certificationSuffix}
                  </p>
                ) : null}
              </div>

              <a
                href={fourCsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 bg-obsidian px-6 py-3.5 text-base font-medium text-ivory transition-colors hover:bg-espresso"
              >
                <WhatsAppIcon size={17} className="text-brass-light" />
                <span>{t.fourCs.cta}</span>
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 6. Private Viewing (Dark Split — hidden if audience === "trade") */}
      {showPrivateViewing ? (
        <section
          id="private-viewing"
          aria-labelledby="private-viewing-heading"
          className="bg-obsidian py-20 text-ivory sm:py-24 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <RevealBlock>
                <div id="private-viewing-heading">
                  <SectionHeading
                    eyebrow={t.privateViewing.eyebrow}
                    title={t.privateViewing.heading}
                    intro={t.privateViewing.intro}
                    tone="dark"
                  />
                </div>
              </RevealBlock>

              <ol className="mt-10 space-y-6">
                {t.privateViewing.steps.map((step, idx) => (
                  <RevealBlock key={step.number} delay={idx * 0.08}>
                    <li className="flex items-start gap-5 border-b border-walnut/50 pb-6 last:border-b-0 last:pb-0">
                      <span className="font-display text-2xl leading-none text-brass tabular-nums">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-medium text-ivory">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed text-champagne/80">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  </RevealBlock>
                ))}
              </ol>

              <RevealBlock delay={0.2}>
                <div className="mt-10">
                  <a
                    href={privateViewingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brass-fill-gradient inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-obsidian transition-opacity hover:opacity-95"
                  >
                    <WhatsAppIcon size={18} />
                    <span>{t.privateViewing.cta}</span>
                  </a>
                </div>
              </RevealBlock>
            </div>

            {/* Right: 16:9 Private Salon with thin brass offset frame */}
            <div className="lg:col-span-6">
              <RevealBlock delay={0.12}>
                <div className="relative mb-3 me-3 sm:mb-4 sm:me-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 border border-brass/60 rtl:-translate-x-3 sm:translate-x-4 sm:translate-y-4 rtl:sm:-translate-x-4"
                  />
                  <ImageSlot
                    src={siteConfig.media.privateSalon}
                    alt={t.privateViewing.salonImageAlt}
                    aspect="16/9"
                    position="50% 50%"
                    placeholderLabel={t.placeholder.comingSoon}
                    className="relative z-10 border border-brass/30"
                  />
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. Handmade & Bespoke (Ivory Two-Column) */}
      <section
        id="bespoke"
        aria-labelledby="bespoke-heading"
        className="bg-ivory py-20 text-ink sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <RevealBlock>
              <ImageSlot
                src={siteConfig.media.bespokeSketch}
                alt={t.bespoke.sketchImageAlt}
                aspect="4/3"
                position="50% 50%"
                placeholderLabel={t.placeholder.comingSoon}
                className="border border-walnut/20"
              />
            </RevealBlock>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <RevealBlock delay={0.08}>
              <div id="bespoke-heading">
                <SectionHeading
                  eyebrow={t.bespoke.eyebrow}
                  title={t.bespoke.heading}
                  tone="light"
                />
              </div>
              <p className="mt-6 text-base leading-[1.78] text-ink/82 sm:text-lg">
                {t.bespoke.body}
              </p>
              <div className="mt-8">
                <a
                  href={bespokeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-ink bg-ink px-7 py-3.5 text-base font-medium text-ivory transition-colors hover:bg-walnut hover:border-walnut"
                >
                  <WhatsAppIcon size={17} className="text-brass-light" />
                  <span>{t.bespoke.cta}</span>
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 8. Trade & Wholesale (Espresso — hidden if audience === "private") */}
      {showTrade ? (
        <section
          id="trade"
          aria-labelledby="trade-heading"
          className="bg-espresso py-20 text-ivory sm:py-24 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <RevealBlock>
                <div id="trade-heading">
                  <SectionHeading
                    eyebrow={t.trade.eyebrow}
                    title={t.trade.heading}
                    intro={t.trade.body}
                    tone="dark"
                  />
                </div>

                <div className="mt-8 border-t border-brass/25 pt-7">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-brass-light">
                    {t.trade.checklistHeading}
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {t.trade.checklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base text-champagne"
                      >
                        <span className="mt-1 shrink-0 text-brass">
                          <CheckIcon size={16} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <a
                    href={tradeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brass-border-gradient inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3.5 text-base font-medium text-ivory transition-colors hover:text-brass-light"
                  >
                    <WhatsAppIcon size={18} className="text-brass-light" />
                    <span>{t.trade.cta}</span>
                  </a>
                </div>
              </RevealBlock>
            </div>

            <div className="lg:col-span-6">
              <RevealBlock delay={0.1}>
                <ImageSlot
                  src={siteConfig.media.tradeDesk}
                  alt={t.trade.deskImageAlt}
                  aspect="4/3"
                  position="50% 50%"
                  placeholderLabel={t.placeholder.comingSoon}
                  className="border border-brass/25"
                />
              </RevealBlock>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
