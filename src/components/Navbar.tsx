import { MessageCircle } from 'lucide-react';
import { LANGS, getText, type Lang } from '../config/cabinet.schema';
import { buildWhatsAppUrl, fillTemplate } from '../utils/whatsapp';
import type { SectionProps } from './types';

interface NavbarProps extends SectionProps {
  onLangChange: (lang: Lang) => void;
}

export function Navbar({ config, copy, lang, onLangChange }: NavbarProps) {
  const { identity, contact } = config;
  const bookUrl = buildWhatsAppUrl(
    contact.rawPhone,
    fillTemplate(copy.messages.general, { cabinet: identity.name }),
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a href="#accueil" className="flex min-w-0 items-center gap-3" aria-label={identity.name}>
          {identity.logo.image ? (
            <img src={identity.logo.image} alt="" className="h-9 w-9 rounded-xl object-cover" />
          ) : (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft font-display text-sm font-bold text-accent">
              {identity.logo.monogram}
            </span>
          )}
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="truncate font-display text-sm font-bold text-text">{identity.name}</span>
            <span className="truncate text-[0.7rem] text-muted-strong">{getText(identity.specialty, lang)}</span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={copy.nav.language}
            className="flex items-center rounded-full border border-border bg-bg p-0.5"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                aria-pressed={lang === code}
                className={`min-h-[2rem] rounded-full px-2.5 text-[0.7rem] font-bold uppercase tracking-wide transition ${
                  lang === code ? 'bg-accent text-accent-ink' : 'text-muted-strong hover:text-text'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent !min-h-[2.5rem] !px-4"
            aria-label={copy.nav.book}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">{copy.nav.book}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
