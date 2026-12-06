import React, { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import {
  buildWhatsAppUrl,
  getAudienceVisibility,
  PRESET_WHATSAPP_MESSAGES,
} from '../utils/diaOroLogic';
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface HeaderProps {
  locale: Locale;
  t: Translations;
  onToggleLocale: (next: Locale) => void;
}

export function Header({ locale, t, onToggleLocale }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const { showPrivateViewing, showTrade } = getAudienceVisibility(siteConfig.audience);
  const viewingWhatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.privateViewing
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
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
    };
  }, [drawerOpen]);

  const navItems = [
    { href: '#collections', label: t.nav.collections, visible: true },
    { href: '#4cs', label: t.nav.fourCs, visible: true },
    { href: '#private-viewing', label: t.nav.privateViewing, visible: showPrivateViewing },
    { href: '#trade', label: t.nav.trade, visible: showTrade },
    { href: '#visit', label: t.nav.visit, visible: true },
    { href: '#contact', label: t.nav.contact, visible: true },
  ].filter((item) => item.visible);

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header
        style={
          prefersReduced
            ? undefined
            : {
                opacity: mounted ? 1 : 0,
                transition: 'opacity 450ms cubic-bezier(0.2, 0.7, 0.2, 1) 300ms, background-color 300ms ease, box-shadow 300ms ease',
              }
        }
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-obsidian/85 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4 px-5">
          {/* Brand Lockup: 36px emblem + Bodoni wordmark + tracked Manrope caps */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-brass"
          >
            <img
              src={siteConfig.media.emblem}
              alt="Dia Oro Jewellery emblem"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full border border-brass/35 object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg tracking-[0.18em] text-ivory sm:text-xl">
                DIA ORO
              </span>
              <span className="mt-1 text-xs font-normal tracking-[0.16em] text-brass-light/90">
                {t.brandSubtitle}
              </span>
            </span>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative shrink-0 whitespace-nowrap py-2 text-sm font-normal tracking-[0.02em] text-ivory/85 transition-colors hover:text-brass-light after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Toggle + Brass-outline Private Viewing WhatsApp CTA */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center gap-1.5 text-xs tracking-[0.1em] text-champagne/80"
            >
              <button
                type="button"
                onClick={() => onToggleLocale('en')}
                aria-pressed={locale === 'en'}
                className={`min-h-[44px] px-1.5 transition-colors ${
                  locale === 'en'
                    ? 'font-semibold text-brass-light underline decoration-brass underline-offset-4'
                    : 'text-champagne/70 hover:text-ivory'
                }`}
              >
                EN
              </button>
              <span aria-hidden="true" className="text-brass/50">
                |
              </span>
              <button
                type="button"
                onClick={() => onToggleLocale('ar')}
                aria-pressed={locale === 'ar'}
                className={`min-h-[44px] px-1.5 font-arabic text-sm transition-colors ${
                  locale === 'ar'
                    ? 'font-bold text-brass-light underline decoration-brass underline-offset-4'
                    : 'text-champagne/70 hover:text-ivory'
                }`}
              >
                عربي
              </button>
            </div>

            <a
              href={viewingWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brass-border-gradient inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:text-brass-light"
            >
              <WhatsAppIcon size={15} className="text-brass-light" />
              <span>{t.nav.bookViewing}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onToggleLocale(locale === 'en' ? 'ar' : 'en')}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-xs font-medium tracking-[0.1em] text-brass-light"
              aria-label={locale === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {locale === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t.nav.openMenu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/35 text-ivory transition-colors hover:border-brass hover:text-brass-light"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>

        {/* Thin brass hairline appears after 40px scroll */}
        <div
          aria-hidden="true"
          className={`brass-hairline w-full transition-opacity duration-300 ${
            scrolled ? 'opacity-70' : 'opacity-0'
          }`}
        />
      </header>

      {/* Full-Height Mobile Obsidian Drawer */}
      {drawerOpen ? (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-6 pb-8 pt-5 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-brass/25 pb-5">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.media.emblem}
                alt="Dia Oro Jewellery emblem"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-brass/35 object-cover"
              />
              <span className="font-display text-lg tracking-[0.18em] text-ivory">
                DIA ORO
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleCloseDrawer}
              aria-label={t.nav.closeMenu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/35 text-ivory"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="my-auto flex flex-col gap-2 py-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[52px] items-center border-b border-walnut/50 font-display text-2xl text-ivory transition-colors hover:text-brass-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-4">
            <a
              href={viewingWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2.5 bg-whatsapp px-5 py-3 text-base font-semibold text-obsidian transition-opacity hover:opacity-95"
            >
              <WhatsAppIcon size={18} />
              <span>{t.nav.bookViewing}</span>
            </a>
            <a
              href={siteConfig.contact.landlineHref}
              className="flex min-h-[48px] items-center justify-center gap-2.5 border border-brass/50 px-5 py-3 text-base font-medium text-ivory"
            >
              <PhoneIcon size={17} className="text-brass-light" />
              <span dir="ltr" className="tabular-nums">
                {siteConfig.contact.landlineDisplay}
              </span>
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
