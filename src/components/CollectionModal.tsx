import React, { useEffect, useId, useRef, useState } from 'react';
import { siteConfig, type CollectionItemConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import { buildCollectionEnquiryMessage, buildWhatsAppUrl } from '../utils/diaOroLogic';
import { CloseIcon, WhatsAppIcon } from './Icons';
import { ImageSlot } from './ImageSlot';

interface CollectionModalProps {
  collection: CollectionItemConfig | null;
  locale: Locale;
  t: Translations;
  onClose: () => void;
}

const ENGLISH_SHAPES = ['Round', 'Cushion', 'Pear', 'Marquise', 'Emerald', 'Not sure'] as const;
const ENGLISH_GOLDS = ['Yellow', 'White', 'Not sure'] as const;

export function CollectionModal({
  collection,
  locale,
  t,
  onClose,
}: CollectionModalProps) {
  const [shape, setShape] = useState<string>('');
  const [carat, setCarat] = useState<string>('');
  const [goldColour, setGoldColour] = useState<string>('');
  const [budget, setBudget] = useState<string>('');

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const caratId = useId();
  const budgetId = useId();

  useEffect(() => {
    if (!collection) return;
    setShape('');
    setCarat('');
    setGoldColour('');
    setBudget('');
  }, [collection]);

  useEffect(() => {
    if (!collection) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus inside dialog on open
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [collection, onClose]);

  if (!collection) return null;

  const displayName = locale === 'ar' ? collection.nameAr : collection.name;
  const displayDescription =
    locale === 'ar' ? collection.descriptionAr : collection.description;
  const displayAlt = locale === 'ar' ? collection.altAr : collection.alt;

  // Always compose the canonical English WhatsApp message so the Gold Souq team receives clean structured fields
  const message = buildCollectionEnquiryMessage({
    collectionName: collection.name,
    shape,
    carat,
    goldColour,
    budget,
  });
  const whatsappUrl = buildWhatsAppUrl(siteConfig.contact.whatsappBaseUrl, message);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-brass/35 bg-obsidian text-ivory shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t.collections.modal.close}
          className="absolute end-4 top-4 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/35 bg-obsidian/85 text-ivory transition-colors hover:border-brass hover:text-brass-light"
        >
          <CloseIcon size={20} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Large 4:3 photograph */}
          <div className="border-b border-brass/20 bg-espresso/45 lg:col-span-6 lg:border-b-0 lg:border-e">
            <ImageSlot
              src={collection.image}
              fallbackSrc={collection.fallbackImage}
              alt={displayAlt}
              aspect="4/3"
              position={collection.objectPosition}
              eager
              placeholderLabel={t.placeholder.comingSoon}
              className="w-full"
            />
            <div className="border-t border-brass/20 p-6 sm:p-7">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-brass-light">
                {t.collections.priceOnRequest}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-champagne/85">
                {displayDescription}
              </p>
              <div className="mt-5 border-t border-walnut/70 pt-4">
                <p className="text-xs tracking-[0.14em] uppercase text-brass/80">
                  {t.collections.modal.previewLabel}
                </p>
                <p dir="ltr" className="mt-1.5 text-xs leading-relaxed text-champagne/80">
                  {message}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Builder */}
          <div className="p-6 sm:p-8 lg:col-span-6">
            <h3
              id={titleId}
              className="pe-12 font-display text-2xl font-normal text-ivory sm:text-3xl"
            >
              {displayName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-champagne/80">
              {t.collections.modal.subtitle}
            </p>

            <div className="mt-6 space-y-5">
              {/* Shape */}
              <fieldset>
                <legend className="text-xs font-medium tracking-[0.18em] uppercase text-brass-light">
                  {t.collections.modal.shapeLabel}
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {ENGLISH_SHAPES.map((enShape, index) => {
                    const label = t.collections.modal.shapes[index] ?? enShape;
                    const active = shape === enShape;
                    return (
                      <button
                        key={enShape}
                        type="button"
                        onClick={() => setShape(active ? '' : enShape)}
                        aria-pressed={active}
                        className={`min-h-[44px] border px-3 py-2 text-sm transition-colors ${
                          active
                            ? 'border-brass-light bg-brass font-semibold text-obsidian'
                            : 'border-walnut bg-espresso/40 text-champagne/85 hover:border-brass/60 hover:text-ivory'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Approx. Carat */}
              <div>
                <label
                  htmlFor={caratId}
                  className="block text-xs font-medium tracking-[0.18em] uppercase text-brass-light"
                >
                  {t.collections.modal.caratLabel}{' '}
                  <span className="font-normal normal-case tracking-normal text-champagne/60">
                    ({t.collections.modal.optionalTag})
                  </span>
                </label>
                <input
                  id={caratId}
                  type="text"
                  value={carat}
                  onChange={(e) => setCarat(e.target.value)}
                  placeholder={t.collections.modal.caratPlaceholder}
                  className="mt-2 min-h-[44px] w-full border border-walnut bg-espresso/40 px-3.5 py-2.5 text-base text-ivory placeholder:text-champagne/45 focus:border-brass focus:outline-none"
                />
              </div>

              {/* Gold colour */}
              <fieldset>
                <legend className="text-xs font-medium tracking-[0.18em] uppercase text-brass-light">
                  {t.collections.modal.goldLabel}
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {ENGLISH_GOLDS.map((enGold, index) => {
                    const label = t.collections.modal.golds[index] ?? enGold;
                    const active = goldColour === enGold;
                    return (
                      <button
                        key={enGold}
                        type="button"
                        onClick={() => setGoldColour(active ? '' : enGold)}
                        aria-pressed={active}
                        className={`min-h-[44px] border px-3 py-2 text-sm transition-colors ${
                          active
                            ? 'border-brass-light bg-brass font-semibold text-obsidian'
                            : 'border-walnut bg-espresso/40 text-champagne/85 hover:border-brass/60 hover:text-ivory'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Budget (optional) */}
              <div>
                <label
                  htmlFor={budgetId}
                  className="block text-xs font-medium tracking-[0.18em] uppercase text-brass-light"
                >
                  {t.collections.modal.budgetLabel}{' '}
                  <span className="font-normal normal-case tracking-normal text-champagne/60">
                    ({t.collections.modal.optionalTag})
                  </span>
                </label>
                <input
                  id={budgetId}
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder={t.collections.modal.budgetPlaceholder}
                  className="mt-2 min-h-[44px] w-full border border-walnut bg-espresso/40 px-3.5 py-2.5 text-base text-ivory placeholder:text-champagne/45 focus:border-brass focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-whatsapp px-6 py-3.5 text-base font-semibold text-obsidian transition-opacity hover:opacity-95"
              >
                <WhatsAppIcon size={18} />
                <span>{t.collections.modal.submitCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
