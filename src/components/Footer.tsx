import { MapPin, MessageCircle } from 'lucide-react';
import { getText } from '../config/cabinet.schema';
import { buildWhatsAppUrl, fillTemplate } from '../utils/whatsapp';
import type { SectionProps } from './types';

export function Footer({ config, copy, lang }: SectionProps) {
  const { identity, contact } = config;
  const text = copy.footer;
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    contact.rawPhone,
    fillTemplate(copy.messages.general, { cabinet: identity.name }),
  );

  return (
    <footer className="border-t border-border bg-bg-alt">
      <div className="shell flex flex-col gap-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft font-display text-sm font-bold text-accent">
              {identity.logo.monogram}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-text">{identity.name}</p>
              <p className="text-xs text-muted-strong">{getText(identity.specialty, lang)}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-text transition hover:text-accent"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span dir="ltr">{contact.whatsappDisplay}</span>
            </a>
            <a
              href={identity.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-body transition hover:text-accent"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span><bdi dir="ltr">{identity.address}</bdi></span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-5">
          <p className="text-xs leading-relaxed text-muted-strong">{text.disclaimer}</p>
          <p className="text-xs text-muted-strong">
            © {year} {identity.name}. {text.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
