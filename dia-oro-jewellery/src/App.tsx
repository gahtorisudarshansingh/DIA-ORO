import React, { useEffect, useMemo, useState } from 'react';
import { siteConfig, type CollectionItemConfig } from './config';
import { translations, type Locale } from './i18n';
import { buildJewelryStoreJsonLd } from './utils/diaOroLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustAndCollections } from './components/TrustAndCollections';
import { FourCsAndStorySections } from './components/FourCsAndStorySections';
import { VisitAndContactSections } from './components/VisitAndContactSections';
import { FooterAndFloating } from './components/FooterAndFloating';
import { CollectionModal } from './components/CollectionModal';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [selectedCollection, setSelectedCollection] =
    useState<CollectionItemConfig | null>(null);

  const t = translations[locale];

  // Sync <html lang dir> with selected locale
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  // Build Schema.org JewelryStore JSON-LD strictly from verified config
  const jsonLdString = useMemo(
    () => JSON.stringify(buildJewelryStoreJsonLd(siteConfig)),
    []
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-obsidian text-ivory">
      {/* Structured Data (JewelryStore — no aggregateRating, conditional hours & sameAs) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />

      {/* Accessible Skip to Content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:border focus:border-brass focus:bg-obsidian focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory"
      >
        {t.skipToContent}
      </a>

      <Header locale={locale} t={t} onToggleLocale={setLocale} />

      <main id="main-content">
        <HeroSection locale={locale} t={t} />
        <TrustAndCollections
          locale={locale}
          t={t}
          onSelectCollection={setSelectedCollection}
        />
        <FourCsAndStorySections t={t} />
        <VisitAndContactSections locale={locale} t={t} />
      </main>

      <FooterAndFloating locale={locale} t={t} />

      <CollectionModal
        collection={selectedCollection}
        locale={locale}
        t={t}
        onClose={() => setSelectedCollection(null)}
      />
    </div>
  );
}
