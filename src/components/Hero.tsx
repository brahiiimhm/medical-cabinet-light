import { MapPin, MessageCircle, Star } from 'lucide-react';
import { getText } from '../config/cabinet.schema';
import { buildWhatsAppUrl, fillTemplate } from '../utils/whatsapp';
import type { SectionProps } from './types';

export function Hero({ config, copy, lang }: SectionProps) {
  const { identity, contact, proof } = config;
  const heroUrl = buildWhatsAppUrl(
    contact.rawPhone,
    fillTemplate(copy.messages.general, { cabinet: identity.name }),
  );

  return (
    <section id="accueil" className="relative overflow-hidden border-b border-border bg-surface">
      <div className="shell py-14 lg:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="eyebrow rounded-full border border-accent-border bg-accent-soft px-3.5 py-1.5">
            {getText(identity.specialty, lang)}
          </span>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-[3.5rem]">
            {getText(identity.headline, lang)}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {getText(identity.subheadline, lang)}
          </p>

          <a
            href={heroUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent !min-h-[3.25rem] w-full !px-7 text-base shadow-lg shadow-accent/20 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {copy.hero.book}
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <a
              href={proof.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.hero.ratingLabel} : ${proof.rating.toFixed(1)} / 5, ${proof.reviewCount} ${copy.hero.reviewsLabel}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3.5 py-1.5 text-text transition hover:border-accent-border"
            >
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
              <span className="font-bold">{proof.rating.toFixed(1)}</span>
              <span className="text-muted-strong">
                ({proof.reviewCount} {copy.hero.reviewsLabel})
              </span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-muted-strong">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {getText(identity.city, lang)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
