export interface NormalizedAlgerianPhone {
  /** International format without "+", e.g. 213550123456. */
  digits: string;
  isMobile: boolean;
}

const warnedLandlines = new Set<string>();

/**
 * Normalizes an Algerian phone number for wa.me.
 * Mobile numbers (05/06/07) return isMobile: true. Landlines (02/03/04, e.g. Chlef 027)
 * return isMobile: false and emit a one-time warning to verify WhatsApp Business support.
 */
export function normalizeAlgerianPhone(raw: string): NormalizedAlgerianPhone {
  const input = (raw ?? '').trim();
  let digits = input.replace(/[^\d]/g, '');

  if (!digits) throw new Error(`Invalid Algerian phone number: "${input}"`);

  if (digits.startsWith('00213')) digits = digits.slice(2);

  let national: string;
  if (digits.startsWith('213')) national = digits.slice(3);
  else if (digits.startsWith('0')) national = digits.slice(1);
  else national = digits;

  const isMobile = /^[567]\d{8}$/.test(national);
  const isLandline = /^[2-4]\d{7}$/.test(national);
  if (!isMobile && !isLandline) {
    throw new Error(`Invalid Algerian phone number: "${input}"`);
  }

  if (!isMobile && !warnedLandlines.has(national)) {
    warnedLandlines.add(national);
    const region = national.startsWith('27') ? 'Chlef/regional 027' : 'regional';
    console.warn(
      `[whatsapp] "${input}" is a ${region} landline. Verify that this line supports WhatsApp Business; the UI also renders the secondary tel: call button.`,
    );
  }

  return { digits: `213${national}`, isMobile };
}

export function buildWhatsAppUrl(rawPhone: string, message: string): string {
  const { digits } = normalizeAlgerianPhone(rawPhone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(rawPhone: string): string {
  const { digits } = normalizeAlgerianPhone(rawPhone);
  return `tel:+${digits}`;
}

export function fillTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}
