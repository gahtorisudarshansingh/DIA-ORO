import React, { useState } from 'react';
import { siteConfig, type CollectionItemConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import {
  ArrowRightIcon,
  ClockIcon,
  DiamondFacetIcon,
  MetroIcon,
  PinIcon,
} from './Icons';
import { ImageSlot } from './ImageSlot';
import { RevealBlock, SectionHeading, SparkleStar } from './MotionPrimitives';

interface TrustAndCollectionsProps {
  locale: Locale;
  t: Translations;
  onSelectCollection: (collection: CollectionItemConfig) => void;
}

export function TrustAndCollections({
  locale,
  t,
  onSelectCollection,
}: TrustAndCollectionsProps) {
  const trustItems = [
    { icon: <ClockIcon size={17} />, label: t.trust.established },
    { icon: <DiamondFacetIcon size={17} />, label: t.trust.handmade },
    { icon: <PinIcon size={17} />, label: t.trust.businessModel },
    { icon: <MetroIcon size={17} />, label: t.trust.metro },
  ];

  return (
    <>
      {/* 3. Trust Band */}
      <section
        aria-label="Dia Oro credentials"
        className="border-y border-brass/25 bg-espresso text-ivory"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 text-sm font-normal tracking-[0.01em] text-champagne"
              >
                <span className="shrink-0 text-ice">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {siteConfig.reviewBadge.enabled ? (
            <div className="mt-4 border-t border-brass/20 pt-3 text-center text-xs tracking-[0.08em] text-brass-light">
              {siteConfig.reviewBadge.text}
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. Collections Section (Ivory) */}
      <section
        id="collections"
        aria-labelledby="collections-heading"
        className="bg-ivory py-20 text-ink sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5">
          <RevealBlock>
            <div id="collections-heading">
              <SectionHeading
                eyebrow={t.collections.eyebrow}
                title={t.collections.heading}
                intro={t.collections.intro}
                tone="light"
              />
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16 lg:gap-10">
            {siteConfig.collections.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.08}>
                <CollectionCard
                  item={item}
                  locale={locale}
                  t={t}
                  onSelect={() => onSelectCollection(item)}
                />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

interface CollectionCardProps {
  item: CollectionItemConfig;
  locale: Locale;
  t: Translations;
  onSelect: () => void;
}

function CollectionCard({ item, locale, t, onSelect }: CollectionCardProps) {
  const [cursorGlow, setCursorGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const name = locale === 'ar' ? item.nameAr : item.name;
  const description = locale === 'ar' ? item.descriptionAr : item.description;
  const alt = locale === 'ar' ? item.altAr : item.alt;

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y, active: true });
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorGlow((prev) => ({ ...prev, active: false }))}
      aria-label={`${t.collections.openModalAriaPrefix} ${name}`}
      className="group relative flex w-full flex-col overflow-hidden border border-walnut/18 bg-white/70 text-start transition-colors duration-300 hover:border-brass focus-visible:outline-brass"
    >
      {/* Subtle cursor-following champagne-ice glow on desktop */}
      <span
        aria-hidden="true"
        style={{
          background: `radial-gradient(360px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(234, 241, 245, 0.22), transparent 65%)`,
          opacity: cursorGlow.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 z-10 hidden transition-opacity duration-300 lg:block"
      />

      {/* 4:3 Photo Frame with 1.04 zoom, ice glint sweep, corner sparkle on hover */}
      <div className="relative w-full overflow-hidden">
        <ImageSlot
          src={item.image}
          fallbackSrc={item.fallbackImage}
          alt={alt}
          aspect="4/3"
          position={item.objectPosition}
          placeholderLabel={t.placeholder.comingSoon}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Soft ice-white glint sweep across photo on desktop hover */}
        <span
          aria-hidden="true"
          className="ice-glint pointer-events-none absolute inset-y-0 -start-1/3 w-1/3 bg-gradient-to-r from-transparent via-ice/45 to-transparent opacity-0"
        />

        {/* Subtle corner diamond sparkle visible on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-4 top-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <SparkleStar size={12} duration="3.4s" />
        </span>

        {/* Rising desktop hover enquiry cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian/85 via-obsidian/55 to-transparent px-6 pb-4 pt-10 opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.04em] text-ivory">
            <span>{t.collections.enquireHover}</span>
            <ArrowRightIcon
              size={15}
              className={`text-brass-light transition-transform duration-300 ${
                locale === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
              }`}
            />
          </span>
        </div>
      </div>

      {/* Card Editorial Copy */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-normal text-ink transition-colors group-hover:text-walnut sm:text-[1.65rem]">
            {name}
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-ink/75">
            {description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-walnut/15 pt-4">
          <span className="text-xs font-medium tracking-[0.16em] uppercase text-walnut">
            {t.collections.priceOnRequest}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink/80 transition-colors group-hover:text-walnut">
            <span>{t.collections.enquireHover}</span>
            <ArrowRightIcon
              size={14}
              className={locale === 'ar' ? 'rotate-180' : ''}
            />
          </span>
        </div>
      </div>
    </button>
  );
}
