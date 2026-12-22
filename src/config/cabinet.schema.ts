import { normalizeAlgerianPhone } from '../utils/whatsapp';

export type Lang = 'fr' | 'ar' | 'en';

export const LANGS: readonly Lang[] = ['fr', 'ar', 'en'];

export const DEFAULT_LANG: Lang = 'fr';

export type LocalizedText = string | { fr: string; ar?: string; en?: string };

export function getText(value: LocalizedText, lang: Lang): string {
  if (typeof value === 'string') return value;
  return value[lang] ?? value.fr;
}

export type IconName =
  | 'stethoscope'
  | 'clipboard-list'
  | 'heart-pulse'
  | 'scan'
  | 'bandage'
  | 'syringe'
  | 'baby'
  | 'message-circle'
  | 'shield-check'
  | 'sparkles'
  | 'map-pin'
  | 'phone'
  | 'scale'
  | 'file-text'
  | 'calculator'
  | 'building-2';

export type DayKey = 'sat' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri';

export interface WorkingHours {
  day: DayKey;
  closed?: boolean;
  /** 24h "HH:MM" in Africa/Algiers time. Required when closed is not true. */
  open?: string;
  /** 24h "HH:MM" in Africa/Algiers time. Required when closed is not true. */
  close?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  duration?: string;
  icon: IconName;
  translations?: Partial<
    Record<'ar' | 'en', Partial<Pick<Service, 'title' | 'shortDesc' | 'duration'>>>
  >;
}

export function localizeService(
  service: Service,
  lang: Lang,
): Pick<Service, 'title' | 'shortDesc' | 'duration'> {
  const base = { title: service.title, shortDesc: service.shortDesc, duration: service.duration };
  if (lang === 'fr') return base;
  return { ...base, ...(service.translations?.[lang] ?? {}) };
}

export interface Identity {
  name: string;
  /** Scraped category label, kept for reference and metadata. */
  category: string;
  specialty: LocalizedText;
  headline: LocalizedText;
  subheadline: LocalizedText;
  logo: { monogram: string; image?: string };
  city: LocalizedText;
  address: string;
  mapsUrl: string;
  embed: { lat: number; lng: number; zoom?: number };
  /** schema.org LocalBusiness subtype. */
  jsonLdType:
    | 'MedicalClinic'
    | 'MedicalBusiness'
    | 'Dentist'
    | 'Physician'
    | 'LegalService'
    | 'LocalBusiness';
}

export interface Contact {
  /** Scraped phone number. Every phone CTA is built from this through WhatsApp. */
  rawPhone: string;
  whatsappDisplay: string;
  email?: string;
  workingHours: WorkingHours[];
}

export interface Proof {
  rating: number;
  reviewCount: number;
  googleReviewsUrl: string;
}

export interface ThemeConfig {
  accentColor: string;
  accentInk?: string;
  bg?: string;
  bgAlt?: string;
  surface?: string;
  raised?: string;
  text?: string;
  body?: string;
  muted?: string;
  mutedStrong?: string;
  border?: string;
}

export interface ResolvedTheme {
  bg: string;
  bgAlt: string;
  surface: string;
  raised: string;
  text: string;
  body: string;
  muted: string;
  mutedStrong: string;
  border: string;
  accentColor: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
  accentGlow: string;
}

export const DEFAULT_ACCENT = '#047857';

export const LIGHT_DEFAULTS = {
  bg: '#F6F8F7',
  bgAlt: '#EEF3F0',
  surface: '#FFFFFF',
  raised: '#F9FBFA',
  text: '#10201A',
  body: '#3F4C46',
  muted: '#6B7280',
  mutedStrong: '#4B5563',
  border: 'rgba(16,32,26,0.10)',
  accentInk: '#FFFFFF',
} as const;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const value = Number.parseInt(full, 16);
  if (!/^[0-9a-fA-F]{6}$/.test(full) || Number.isNaN(value)) return [4, 120, 87];
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function resolveTheme(theme: ThemeConfig): ResolvedTheme {
  const accent = theme.accentColor || DEFAULT_ACCENT;
  const [r, g, b] = hexToRgb(accent);
  return {
    ...LIGHT_DEFAULTS,
    ...Object.fromEntries(Object.entries(theme).filter(([, v]) => typeof v === 'string' && v.length > 0)),
    accentColor: accent,
    accentInk: theme.accentInk ?? LIGHT_DEFAULTS.accentInk,
    accentSoft: `rgba(${r}, ${g}, ${b}, 0.08)`,
    accentBorder: `rgba(${r}, ${g}, ${b}, 0.28)`,
    accentGlow: `rgba(${r}, ${g}, ${b}, 0.12)`,
  } as ResolvedTheme;
}

export interface CopyDict {
  meta: { locale: string };
  nav: { book: string; language: string };
  hero: { book: string; ratingLabel: string; reviewsLabel: string };
  sections: {
    hours: {
      eyebrow: string;
      title: string;
      subtitle: string;
      today: string;
      open: string;
      closed: string;
      address: string;
      directions: string;
      call: string;
    };
    services: { eyebrow: string; title: string; subtitle: string };
    cta: { title: string; subtitle: string };
  };
  footer: { disclaimer: string; rights: string };
  days: Record<DayKey, string>;
  messages: { general: string };
}

export interface CabinetConfig {
  identity: Identity;
  contact: Contact;
  proof: Proof;
  theme: ThemeConfig;
  services: Service[];
  i18n: { fr: CopyDict; ar: CopyDict; en?: CopyDict };
}

type CopyBranchPatch<T> = {
  [K in keyof T]?: T[K] extends string ? string : Partial<T[K]>;
};

export type CopyDictPatch = {
  [K in keyof CopyDict]?: CopyDict[K] extends string
    ? string
    : CopyDict[K] extends Record<string, unknown>
      ? CopyBranchPatch<CopyDict[K]>
      : never;
};

/** Partial overrides accepted by applyPreset. Arrays replace the base value. */
export interface CabinetPreset {
  identity?: Partial<Omit<Identity, 'logo' | 'embed'>> & {
    logo?: Partial<Identity['logo']>;
    embed?: Partial<Identity['embed']>;
  };
  contact?: Partial<Contact>;
  proof?: Partial<Proof>;
  theme?: ThemeConfig;
  services?: Service[];
  i18n?: Partial<Record<Lang, CopyDictPatch>>;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function mergeDeep<T>(base: T, patch: unknown): T {
  if (patch === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch as T;
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    out[key] = isPlainObject(value) && isPlainObject(base[key]) ? mergeDeep(base[key], value) : value;
  }
  return out as T;
}

export function applyPreset(base: CabinetConfig, preset: CabinetPreset): CabinetConfig {
  return mergeDeep(base, preset);
}

export function getCopy(config: CabinetConfig, lang: Lang): CopyDict {
  return config.i18n[lang] ?? config.i18n.fr;
}

/** Returns human-readable validation errors. Empty array means the config is valid. */
export function validateCabinetConfig(config: CabinetConfig): string[] {
  const errors: string[] = [];
  const { identity, contact, proof, theme, services, i18n } = config;

  if (!identity?.name?.trim()) errors.push('identity.name is required.');
  if (!identity?.specialty) errors.push('identity.specialty is required.');
  if (!identity?.headline) errors.push('identity.headline is required.');
  if (!identity?.subheadline) errors.push('identity.subheadline is required.');
  if (!identity?.address?.trim()) errors.push('identity.address is required.');
  if (!identity?.mapsUrl?.startsWith('http')) errors.push('identity.mapsUrl must be an http(s) URL.');
  if (!identity?.logo?.monogram?.trim()) errors.push('identity.logo.monogram is required.');
  if (!Number.isFinite(identity?.embed?.lat) || !Number.isFinite(identity?.embed?.lng)) {
    errors.push('identity.embed must contain numeric lat and lng.');
  }

  if (!contact?.rawPhone) {
    errors.push('contact.rawPhone is required.');
  } else {
    try {
      normalizeAlgerianPhone(contact.rawPhone);
    } catch {
      errors.push('contact.rawPhone must be a valid Algerian phone number.');
    }
  }
  if (!Array.isArray(contact?.workingHours) || contact.workingHours.length === 0) {
    errors.push('contact.workingHours must contain at least one day.');
  } else {
    for (const slot of contact.workingHours) {
      if (!slot.day) errors.push('contact.workingHours entry is missing day.');
      if (!slot.closed && (!/^\d{2}:\d{2}$/.test(slot.open ?? '') || !/^\d{2}:\d{2}$/.test(slot.close ?? ''))) {
        errors.push(`contact.workingHours.${slot.day} must use HH:MM open/close or closed: true.`);
      }
    }
  }

  if (!(proof?.rating >= 0 && proof?.rating <= 5)) errors.push('proof.rating must be between 0 and 5.');
  if (!(proof?.reviewCount >= 0)) errors.push('proof.reviewCount must be 0 or more.');
  if (!proof?.googleReviewsUrl?.startsWith('http')) errors.push('proof.googleReviewsUrl must be an http(s) URL.');

  if (!/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(theme?.accentColor ?? '')) {
    errors.push('theme.accentColor must be a hex colour such as #047857.');
  }

  if (!Array.isArray(services) || services.length === 0) {
    errors.push('services must contain at least one service.');
  } else {
    const ids = new Set<string>();
    for (const service of services) {
      if (!service.id || ids.has(service.id)) errors.push(`services id "${service.id}" is missing or duplicated.`);
      ids.add(service.id);
      if (!service.title || !service.shortDesc) errors.push(`services.${service.id} needs title and shortDesc.`);
    }
  }

  if (!i18n?.fr) errors.push('i18n.fr is required.');
  if (!i18n?.ar) errors.push('i18n.ar is required.');
  for (const lang of ['fr', 'ar', 'en'] as const) {
    const copy = i18n?.[lang];
    if (
      copy &&
      (!copy.nav?.book ||
        !copy.sections?.hours?.title ||
        !copy.sections?.services?.title ||
        !copy.sections?.cta?.title ||
        !copy.messages?.general)
    ) {
      errors.push(`i18n.${lang} is missing required copy keys.`);
    }
  }

  return errors;
}

export interface OpenStatus {
  open: boolean;
  today?: WorkingHours;
}

/** Computes the open/closed state using Africa/Algiers time, independent of the visitor's timezone. */
export function getOpenStatus(workingHours: WorkingHours[], now: Date = new Date()): OpenStatus {
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Algiers', weekday: 'short' }).format(now);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Algiers',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const dayMap: Record<string, DayKey> = {
    Sat: 'sat',
    Sun: 'sun',
    Mon: 'mon',
    Tue: 'tue',
    Wed: 'wed',
    Thu: 'thu',
    Fri: 'fri',
  };
  const todayKey = dayMap[weekday] ?? 'fri';
  const today = workingHours.find((slot) => slot.day === todayKey);
  if (!today || today.closed || !today.open || !today.close) return { open: false, today };
  const toMinutes = (value: string) => {
    const [h, m] = value.split(':').map(Number);
    return h * 60 + m;
  };
  const current = hour * 60 + minute;
  return { open: current >= toMinutes(today.open) && current < toMinutes(today.close), today };
}
