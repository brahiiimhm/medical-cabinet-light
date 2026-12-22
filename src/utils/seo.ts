import {
  getText,
  type CabinetConfig,
  type CopyDict,
  type DayKey,
  type Lang,
} from '../config/cabinet.schema';
import { normalizeAlgerianPhone } from './whatsapp';

const SCHEMA_DAYS: Record<DayKey, string> = {
  sat: 'Saturday',
  sun: 'Sunday',
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
};

function setMeta(doc: Document, attr: 'name' | 'property', key: string, content: string): void {
  let element = doc.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = doc.createElement('meta');
    element.setAttribute(attr, key);
    doc.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function absoluteUrl(doc: Document, path: string): string {
  try {
    return new URL(path, doc.location.origin).href;
  } catch {
    return path;
  }
}

/** Updates <title>, meta description, Open Graph/Twitter tags, canonical URL and JSON-LD from the config. */
export function applySeo(doc: Document, config: CabinetConfig, copy: CopyDict, lang: Lang): void {
  const { identity, contact, proof } = config;
  const specialty = getText(identity.specialty, lang);
  const city = getText(identity.city, lang);
  const title = `${identity.name} — ${specialty} | ${city}`;
  const rawDescription = `${getText(identity.headline, lang)} ${getText(identity.subheadline, lang)}`.replace(/\s+/g, ' ').trim();
  const description = rawDescription.length > 160 ? `${rawDescription.slice(0, 157).trimEnd()}…` : rawDescription;
  const image = absoluteUrl(doc, '/assets/favicon.svg');
  const url = `${doc.location.origin}${doc.location.pathname}`;

  doc.title = title;
  setMeta(doc, 'name', 'description', description);
  setMeta(doc, 'property', 'og:title', title);
  setMeta(doc, 'property', 'og:description', description);
  setMeta(doc, 'property', 'og:type', 'website');
  setMeta(doc, 'property', 'og:site_name', identity.name);
  setMeta(doc, 'property', 'og:locale', copy.meta.locale);
  setMeta(doc, 'property', 'og:url', url);
  setMeta(doc, 'property', 'og:image', image);
  setMeta(doc, 'name', 'twitter:card', 'summary_large_image');
  setMeta(doc, 'name', 'twitter:title', title);
  setMeta(doc, 'name', 'twitter:description', description);
  setMeta(doc, 'name', 'twitter:image', image);

  let canonical = doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = doc.createElement('link');
    canonical.rel = 'canonical';
    doc.head.appendChild(canonical);
  }
  canonical.href = url;

  let phone = '';
  try {
    phone = `+${normalizeAlgerianPhone(contact.rawPhone).digits}`;
  } catch {
    phone = contact.rawPhone;
  }

  const sameAs = Array.from(new Set([identity.mapsUrl, proof.googleReviewsUrl].filter(Boolean)));
  const openingHoursSpecification = contact.workingHours
    .filter((slot) => !slot.closed && slot.open && slot.close)
    .map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${SCHEMA_DAYS[slot.day]}`,
      opens: slot.open,
      closes: slot.close,
    }));

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': identity.jsonLdType,
    name: identity.name,
    description,
    url,
    telephone: phone,
    image,
    address: {
      '@type': 'PostalAddress',
      streetAddress: identity.address,
      addressLocality: getText(identity.city, 'fr').split(',')[0]?.trim() ?? 'Chlef',
      addressCountry: 'DZ',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: identity.embed.lat,
      longitude: identity.embed.lng,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: proof.rating,
      reviewCount: proof.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    openingHoursSpecification,
    sameAs,
  };

  let script = doc.getElementById('cabinet-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = doc.createElement('script');
    script.id = 'cabinet-jsonld';
    script.type = 'application/ld+json';
    doc.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}
