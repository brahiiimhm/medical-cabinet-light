import { resolveTheme, type Lang, type ThemeConfig } from '../config/cabinet.schema';

const FONTS = {
  latin: "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  arabic: "'IBM Plex Sans Arabic', 'Cairo', ui-sans-serif, system-ui, sans-serif",
};

/** Applies theme colour tokens and the right font stack as CSS variables on <html>. */
export function applyTheme(root: HTMLElement, theme: ThemeConfig, lang: Lang): void {
  const resolved = resolveTheme(theme);
  const style = root.style;
  style.setProperty('--color-bg', resolved.bg);
  style.setProperty('--color-bg-alt', resolved.bgAlt);
  style.setProperty('--color-surface', resolved.surface);
  style.setProperty('--color-raised', resolved.raised);
  style.setProperty('--color-text', resolved.text);
  style.setProperty('--color-body', resolved.body);
  style.setProperty('--color-muted', resolved.muted);
  style.setProperty('--color-muted-strong', resolved.mutedStrong);
  style.setProperty('--color-border', resolved.border);
  style.setProperty('--color-accent', resolved.accentColor);
  style.setProperty('--color-accent-ink', resolved.accentInk);
  style.setProperty('--color-accent-soft', resolved.accentSoft);
  style.setProperty('--color-accent-border', resolved.accentBorder);
  style.setProperty('--color-accent-glow', resolved.accentGlow);

  const font = lang === 'ar' ? FONTS.arabic : FONTS.latin;
  style.setProperty('--font-display', font);
  style.setProperty('--font-body', font);
  style.setProperty('--font-arabic', FONTS.arabic);
}
