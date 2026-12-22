import { describe, expect, it } from 'vitest';
import { cabinetConfig } from './cabinet.config';
import { applyPreset, getOpenStatus, localizeService, validateCabinetConfig } from './cabinet.schema';
import dentalPreset from './presets/dental';
import legalPreset from './presets/legal';
import specialistPreset from './presets/specialist';

describe('cabinetConfig', () => {
  it('passes validation', () => {
    expect(validateCabinetConfig(cabinetConfig)).toEqual([]);
  });

  it('has full FR, AR and EN copy', () => {
    expect(cabinetConfig.i18n.fr.nav.book).toBeTruthy();
    expect(cabinetConfig.i18n.ar.nav.book).toBeTruthy();
    expect(cabinetConfig.i18n.en?.nav.book).toBeTruthy();
    expect(cabinetConfig.i18n.ar.messages.general).toContain('{cabinet}');
  });

  it('has 8 services', () => {
    expect(cabinetConfig.services).toHaveLength(8);
  });

  it('reports validation errors for broken configs', () => {
    const broken = {
      ...cabinetConfig,
      contact: { ...cabinetConfig.contact, rawPhone: '123' },
      proof: { ...cabinetConfig.proof, rating: 9 },
      services: [],
    };
    const errors = validateCabinetConfig(broken);
    expect(errors.some((e) => e.includes('rawPhone'))).toBe(true);
    expect(errors.some((e) => e.includes('rating'))).toBe(true);
    expect(errors.some((e) => e.includes('services'))).toBe(true);
  });
});

describe('example presets', () => {
  it.each([
    ['dental', dentalPreset],
    ['specialist', specialistPreset],
    ['legal', legalPreset],
  ])('%s preset applies on top of the base config and stays valid', (_name, preset) => {
    const merged = applyPreset(cabinetConfig, preset);
    expect(validateCabinetConfig(merged)).toEqual([]);
    expect(merged.identity.name).not.toBe(cabinetConfig.identity.name);
    expect(merged.services.length).toBeGreaterThan(0);
  });

  it('legal preset switches copy to legal wording without losing other keys', () => {
    const merged = applyPreset(cabinetConfig, legalPreset);
    expect(merged.i18n.fr.sections.services.eyebrow).toBe('Domaines d’intervention');
    expect(merged.i18n.fr.sections.services.title).toBe('Nos prestations');
    expect(merged.i18n.fr.nav.book).toBe(cabinetConfig.i18n.fr.nav.book);
    expect(merged.i18n.ar.sections.hours.title).toBe('أيام الحضور');
    expect(merged.identity.logo.monogram).toBe('EA');
  });
});

describe('localizeService', () => {
  it('returns Arabic title when available and falls back otherwise', () => {
    const service = cabinetConfig.services[0];
    expect(localizeService(service, 'fr').title).toBe(service.title);
    expect(localizeService(service, 'ar').title).toBe('استشارة طب عام');
    expect(localizeService(service, 'en').title).toBe('General practice consultation');
  });
});

describe('getOpenStatus (Africa/Algiers)', () => {
  const hours = cabinetConfig.contact.workingHours;

  it('is open on Monday mid-morning', () => {
    // 09:00 UTC = 10:00 in Algiers (UTC+1).
    expect(getOpenStatus(hours, new Date('2026-12-21T09:00:00Z')).open).toBe(true);
  });

  it('is closed on Friday', () => {
    expect(getOpenStatus(hours, new Date('2026-12-25T10:00:00Z')).open).toBe(false);
  });

  it('closes exactly at the end of the day', () => {
    // Monday 17:00 Algiers = 16:00 UTC.
    expect(getOpenStatus(hours, new Date('2026-12-21T15:59:00Z')).open).toBe(true);
    expect(getOpenStatus(hours, new Date('2026-12-21T16:00:00Z')).open).toBe(false);
  });

  it('handles the Saturday short day', () => {
    // Saturday 13:59 Algiers = 12:59 UTC.
    expect(getOpenStatus(hours, new Date('2026-12-26T12:59:00Z')).open).toBe(true);
    expect(getOpenStatus(hours, new Date('2026-12-26T13:00:00Z')).open).toBe(false);
  });

  it('exposes today slot for highlighting', () => {
    expect(getOpenStatus(hours, new Date('2026-12-25T10:00:00Z')).today?.day).toBe('fri');
  });
});
