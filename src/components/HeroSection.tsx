import React, { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config';
import type { Locale, Translations } from '../i18n';
import {
  buildWhatsAppUrl,
  evaluateDubaiHoursStatus,
  getYearsInBusiness,
  PRESET_WHATSAPP_MESSAGES,
} from '../utils/diaOroLogic';
import {
  ClockIcon,
  DiamondFacetIcon,
  MetroIcon,
  PauseIcon,
  PinIcon,
  PlayIcon,
  WhatsAppIcon,
} from './Icons';
import { SparkleStar, usePrefersReducedMotion } from './MotionPrimitives';

interface HeroSectionProps {
  locale: Locale;
  t: Translations;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

export function HeroSection({ locale, t }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [videoCanPlay, setVideoCanPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const yearsCount = getYearsInBusiness(
    new Date().getFullYear(),
    siteConfig.establishedYear
  );
  const dubaiStatus = evaluateDubaiHoursStatus(siteConfig.hours);

  const bookViewingUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.privateViewing
  );
  const requestPriceUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappBaseUrl,
    PRESET_WHATSAPP_MESSAGES.caratAndPrice
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInformationLike })
      .connection;
    const shouldSaveData = Boolean(conn?.saveData);
    setSaveData(shouldSaveData);

    const video = videoRef.current;
    if (!video) return;

    if (prefersReduced || shouldSaveData) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [prefersReduced]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => {
          setVideoCanPlay(true);
          setIsPlaying(true);
        })
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const allowAutoplay = !prefersReduced && !saveData;

  const lineStyle = (delayMs: number): React.CSSProperties | undefined => {
    if (prefersReduced) return undefined;
    return {
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
      transitionProperty: 'opacity, transform',
      transitionDuration: '700ms',
      transitionTimingFunction: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      transitionDelay: `${delayMs}ms`,
    };
  };

  return (
    <section
      id="top"
      aria-label="Dia Oro Jewellery introduction"
      className="relative flex min-h-[640px] w-full flex-col justify-between overflow-hidden bg-obsidian pt-24 text-ivory lg:min-h-[100svh]"
    >
      {/* Background Poster + Video Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Eager-loaded hero poster fallback */}
        <img
          src={siteConfig.media.heroPoster}
          alt="Handmade gold and diamond couture necklace on dark velvet"
          width={1920}
          height={1080}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          style={{ objectPosition: '70% 50%' }}
          className="h-full w-full object-cover"
        />

        {/* Video fades in gently from poster once ready (skipped when reduced-motion or saveData) */}
        <video
          ref={videoRef}
          autoPlay={allowAutoplay}
          muted
          loop
          playsInline
          preload={allowAutoplay ? 'metadata' : 'none'}
          poster={siteConfig.media.heroPoster}
          onCanPlay={() => setVideoCanPlay(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            videoCanPlay && isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {siteConfig.media.heroVideoWebm ? (
            <source src={siteConfig.media.heroVideoWebm} type="video/webm" />
          ) : null}
          <source src={siteConfig.media.heroVideoMp4} type="video/mp4" />
        </video>

        {/* Specified readability overlays: left 70% -> transparent 10% + uniform 35% black scrim (stronger on narrow mobile) */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/50 md:bg-black/35" />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            locale === 'ar'
              ? 'bg-gradient-to-l from-black/75 via-black/42 to-black/10'
              : 'bg-gradient-to-r from-black/75 via-black/42 to-black/10'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
        />

        {/* Subtle diamond edge sparkles (2 of max 6 on screen) */}
        <SparkleStar
          size={13}
          duration="4.4s"
          delay="0.4s"
          className="absolute end-[16%] top-[24%] hidden sm:block"
        />
        <SparkleStar
          size={10}
          duration="3.8s"
          delay="1.9s"
          className="absolute end-[26%] top-[44%] hidden md:block"
        />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 items-center px-5 py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p
            style={lineStyle(0)}
            className="text-xs font-medium tracking-[0.26em] uppercase text-brass-light"
          >
            {t.hero.kicker}
          </p>

          <h1 className="mt-5 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-ivory sm:text-5xl lg:text-[3.75rem] [text-wrap:balance]">
            <span style={lineStyle(120)} className="block">
              {t.hero.h1Line1}
            </span>
            <span
              style={lineStyle(240)}
              className="mt-2 block italic text-brass-light"
            >
              {t.hero.h1Line2}
            </span>
          </h1>

          <p
            style={lineStyle(360)}
            className="mt-6 max-w-xl text-base leading-[1.7] text-champagne/92 sm:text-lg"
          >
            {t.hero.subtext}
          </p>

          <div
            style={lineStyle(480)}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={bookViewingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brass-fill-gradient inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-obsidian transition-opacity hover:opacity-95"
            >
              <WhatsAppIcon size={18} />
              <span>{t.hero.primaryCta}</span>
            </a>

            <a
              href={requestPriceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-brass/70 bg-obsidian/55 px-6 py-3.5 text-base font-medium text-ivory backdrop-blur-xs transition-colors hover:border-brass-light hover:bg-obsidian/80 hover:text-brass-light"
            >
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Info Strip + Video Pause/Play Button */}
      <div className="relative z-10 border-t border-brass/25 bg-obsidian/80 pb-16 backdrop-blur-sm md:pb-0">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 md:pe-24 2xl:pe-5">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-sm text-champagne/90">
            <span className="inline-flex items-center gap-2">
              <PinIcon size={15} className="shrink-0 text-brass" />
              <span>{t.hero.stripSuite}</span>
            </span>

            <span className="inline-flex items-center gap-2">
              <MetroIcon size={15} className="shrink-0 text-brass" />
              <span>{t.hero.stripMetro}</span>
            </span>

            <span className="inline-flex items-center gap-2 tabular-nums">
              <DiamondFacetIcon size={15} className="shrink-0 text-ice" />
              <span>
                {t.hero.stripSincePrefix}
                {yearsCount}
                {t.hero.yearsSuffix}
              </span>
            </span>

            {/* Live Dubai status only if config.hours is filled; otherwise appointment notice */}
            <span className="inline-flex items-center gap-2">
              {dubaiStatus.mode === 'appointment' ? (
                <>
                  <ClockIcon size={15} className="shrink-0 text-brass" />
                  <span>{t.hero.appointmentStatus}</span>
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      dubaiStatus.mode === 'open' ? 'bg-whatsapp' : 'bg-brass/70'
                    }`}
                  />
                  <span>
                    {dubaiStatus.mode === 'open' ? t.hero.openNow : t.hero.closedNow}
                  </span>
                </>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={handleTogglePlayback}
            aria-label={isPlaying ? t.hero.pauseVideo : t.hero.playVideo}
            aria-pressed={!isPlaying}
            className="inline-flex min-h-[44px] items-center gap-2 border border-brass/40 bg-obsidian/80 px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-brass-light transition-colors hover:border-brass hover:text-ivory"
          >
            {isPlaying ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
            <span>
              {isPlaying
                ? locale === 'ar'
                  ? 'إيقاف'
                  : 'Pause'
                : locale === 'ar'
                ? 'تشغيل'
                : 'Play'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
