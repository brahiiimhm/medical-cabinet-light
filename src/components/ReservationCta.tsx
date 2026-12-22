import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, fillTemplate } from '../utils/whatsapp';
import type { SectionProps } from './types';

export function ReservationCta({ config, copy }: SectionProps) {
  const text = copy.sections.cta;
  const url = buildWhatsAppUrl(
    config.contact.rawPhone,
    fillTemplate(copy.messages.general, { cabinet: config.identity.name }),
  );

  return (
    <section aria-labelledby="cta-title" className="pb-16 pt-4 lg:pb-20">
      <div className="shell">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-accent-border bg-accent-soft px-6 py-10 text-center lg:flex-row lg:justify-between lg:px-10 lg:text-start">
          <div className="max-w-xl">
            <h2 id="cta-title" className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              {text.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">{text.subtitle}</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent !min-h-[3.25rem] w-full shrink-0 !px-7 text-base shadow-lg shadow-accent/20 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {copy.hero.book}
          </a>
        </div>
      </div>
    </section>
  );
}
