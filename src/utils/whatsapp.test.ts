import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildTelUrl, buildWhatsAppUrl, fillTemplate, normalizeAlgerianPhone } from './whatsapp';

describe('normalizeAlgerianPhone', () => {
  it('converts a local mobile number', () => {
    expect(normalizeAlgerianPhone('0550 12 34 56')).toEqual({ digits: '213550123456', isMobile: true });
  });

  it('converts an international +213 mobile number', () => {
    expect(normalizeAlgerianPhone('+213 661 00 00 00')).toEqual({ digits: '213661000000', isMobile: true });
  });

  it('converts a 00213 mobile number', () => {
    expect(normalizeAlgerianPhone('00213770123456')).toEqual({ digits: '213770123456', isMobile: true });
  });

  it('accepts punctuation and dots', () => {
    expect(normalizeAlgerianPhone('(0661) 22-33-44')).toEqual({ digits: '213661223344', isMobile: true });
  });

  it('flags a Chlef 027 landline and warns once', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      expect(normalizeAlgerianPhone('027 77 18 63')).toEqual({ digits: '21327771863', isMobile: false });
      expect(warn).toHaveBeenCalledTimes(1);
      expect(String(warn.mock.calls[0]?.[0])).toContain('WhatsApp Business');
      // Same landline again must not spam the console.
      normalizeAlgerianPhone('027 77 18 63');
      expect(warn).toHaveBeenCalledTimes(1);
    } finally {
      warn.mockRestore();
    }
  });

  it('flags an already-international 21327 landline', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      // Distinct landline from the previous test: the warning fires once per number.
      expect(normalizeAlgerianPhone('+213 27 11 22 33')).toEqual({ digits: '21327112233', isMobile: false });
      expect(warn).toHaveBeenCalled();
    } finally {
      warn.mockRestore();
    }
  });

  it('rejects invalid numbers', () => {
    expect(() => normalizeAlgerianPhone('')).toThrow();
    expect(() => normalizeAlgerianPhone('12345')).toThrow();
    expect(() => normalizeAlgerianPhone('0550 12')).toThrow();
  });
});

describe('buildWhatsAppUrl', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('builds a wa.me URL with encoded message for a mobile', () => {
    const url = buildWhatsAppUrl(
      '0558 73 15 61',
      'Bonjour Clinique Cerine Alaa MSD, je souhaite prendre un rendez-vous.',
    );
    expect(url).toBe(
      'https://wa.me/213558731561?text=Bonjour%20Clinique%20Cerine%20Alaa%20MSD%2C%20je%20souhaite%20prendre%20un%20rendez-vous.',
    );
    expect(url.startsWith('https://wa.me/213558731561?text=')).toBe(true);
  });

  it('still builds a wa.me URL for a landline', () => {
    expect(buildWhatsAppUrl('027 77 18 63', 'Bonjour')).toBe('https://wa.me/21327771863?text=Bonjour');
  });

  it('encodes Arabic messages', () => {
    const url = buildWhatsAppUrl('0550 12 34 56', 'مرحبًا، أود حجز موعد');
    expect(url).toBe(`https://wa.me/213550123456?text=${encodeURIComponent('مرحبًا، أود حجز موعد')}`);
  });

  it('builds a tel URL', () => {
    expect(buildTelUrl('027 77 18 63')).toBe('tel:+21327771863');
  });
});

describe('fillTemplate', () => {
  it('replaces known placeholders and leaves unknown ones untouched', () => {
    expect(fillTemplate('Bonjour {cabinet}, {missing}', { cabinet: 'Clinique' })).toBe(
      'Bonjour Clinique, {missing}',
    );
  });
});

