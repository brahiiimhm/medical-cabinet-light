import { useEffect, useMemo, useState } from 'react';
import { cabinetConfig } from './config/cabinet.config';
import { LANGS, getCopy, validateCabinetConfig, type Lang } from './config/cabinet.schema';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Hours } from './components/Hours';
import { Navbar } from './components/Navbar';
import { ReservationCta } from './components/ReservationCta';
import { Services } from './components/Services';
import { WhatsAppFab } from './components/WhatsAppFab';
import { applySeo } from './utils/seo';
import { applyTheme } from './utils/theme';

const STORAGE_KEY = 'cabinet-lang';

function getInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (LANGS as readonly string[]).includes(stored)) return stored as Lang;
  } catch {
    // Storage can be unavailable in private mode; fall back to the default language.
  }
  return 'fr';
}

export default function App() {
  const config = cabinetConfig;
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const copy = useMemo(() => getCopy(config, lang), [config, lang]);
  const rtl = lang === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = rtl ? 'rtl' : 'ltr';
    applyTheme(root, config.theme, lang);
    applySeo(document, config, copy, lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures.
    }
  }, [config, copy, lang, rtl]);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const errors = validateCabinetConfig(config);
    if (errors.length > 0) console.warn('[cabinet.config] validation failed:', errors);
  }, [config]);

  return (
    <div className="min-h-screen bg-bg font-body text-body">
      <Navbar config={config} copy={copy} lang={lang} onLangChange={setLang} />
      <main>
        <Hero config={config} copy={copy} lang={lang} />
        <div className="border-b border-border py-14 lg:py-20">
          <div className="shell grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
            <Hours config={config} copy={copy} lang={lang} />
            <Services config={config} copy={copy} lang={lang} />
          </div>
        </div>
        <ReservationCta config={config} copy={copy} lang={lang} />
      </main>
      <Footer config={config} copy={copy} lang={lang} />
      <WhatsAppFab config={config} copy={copy} lang={lang} />
    </div>
  );
}
