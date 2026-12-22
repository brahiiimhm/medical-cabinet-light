# Light Single-Page Cabinet Template

Concise, light-mode one-page site for local clinics and cabinets. Built with Vite, React 19, TypeScript and Tailwind CSS. All content comes from one typed config file, so one config swap rebuilds the site for another business.

The page highlights three things:

1. **Working days** — hours with today highlight, live open/closed status in `Africa/Algiers` time, address and directions.
2. **Services offered** — compact card grid fed by `services[]`.
3. **Direct WhatsApp reservation button** — in the navbar, hero, closing call-to-action, footer and floating button.

## Quick start

```bash
npm install
npm run dev       # local preview
npm run build     # tsc --noEmit && vite build
npm run test      # vitest (phone normalisation, config, opening hours)
npm run preview   # serve the production build
```

The seed business is **Clinique Cerine Alaa MSD** (Chlef) with French, Arabic (RTL) and English dictionaries and a clean light palette (default accent `#047857`).

## Where everything lives

| Path | Purpose |
| --- | --- |
| `src/config/cabinet.config.ts` | Current cabinet data and FR/AR/EN copy (edit this to onboard a new business) |
| `src/config/cabinet.schema.ts` | Types, `validateCabinetConfig`, `applyPreset`, theme, open-status helper |
| `src/config/presets/` | Example overrides: `dental.ts`, `specialist.ts`, `legal.ts` |
| `src/utils/whatsapp.ts` | `normalizeAlgerianPhone`, `buildWhatsAppUrl`, `buildTelUrl`, `fillTemplate` |
| `src/utils/theme.ts`, `seo.ts` | CSS theme variables, meta tags and JSON-LD |
| `src/components/` | Decoupled sections: `Navbar`, `Hero`, `Hours`, `Services`, `ReservationCta`, `Footer`, `WhatsAppFab` |
| `public/assets/` | `favicon.svg` |
| `src/config/*.test.ts`, `src/utils/whatsapp.test.ts` | Config/preset validation, opening-hours logic, phone normalisation tests |

## Map a Google Sheet row into `cabinet.config.ts`

Sheet columns: `Name`, `Phone Number`, `Category`, `Address`, `Rating`, `Reviews`, `Website/Social`, `Google Maps Link`.

| Sheet column | Config path | Notes |
| --- | --- | --- |
| Name | `identity.name` | Display name. `identity.logo.monogram` takes 2 letters. |
| Phone Number | `contact.rawPhone` | Paste the scraped number as-is (`0558 73 15 61`, `027 77 18 63`). All phone CTAs are generated from it. `contact.whatsappDisplay` is what visitors see. |
| Category | `identity.category` | Kept for reference. Set `identity.specialty` and `identity.jsonLdType` to match the real activity. |
| Address | `identity.address` | Also set `identity.city` and `identity.embed` (`lat`, `lng`, optional `zoom`). |
| Rating | `proof.rating` | Out of 5. |
| Reviews | `proof.reviewCount` | Shown next to the rating in the hero. |
| Google Maps Link | `identity.mapsUrl`, `proof.googleReviewsUrl` | Used by the rating pill and directions link. |

Then fill `identity.headline`, `identity.subheadline`, `contact.workingHours`, `services[]` and the `i18n` dictionaries. Opening hours and services are **sample copy**: replace them with the clinic's real information before publishing.

## WhatsApp-first phone wiring

- `normalizeAlgerianPhone(raw)` strips spaces, dashes, dots, parentheses and `+`; turns `00213…` and local `0…` numbers into `213…`; returns `{ digits, isMobile }`.
- Mobiles (`05/06/07`) return `isMobile: true`.
- Landlines (`02/03/04`, including Chlef `027`) return `isMobile: false`, log a one-time console warning, and make the working-days card render a secondary `tel:` call button.
- `buildWhatsAppUrl(raw, message)` returns `https://wa.me/<digits>?text=<encoded message>`; `buildTelUrl(raw)` returns `tel:+<digits>`.
- Every CTA uses these helpers and the localised `i18n[lang].messages.general` template.

## Presets (60-second onboarding)

Apply an example preset instead of editing the base config:

```ts
import { applyPreset } from './config/cabinet.schema';
import { cabinetConfig } from './config/cabinet.config';
import dentalPreset from './config/presets/dental';

export const activeConfig = applyPreset(cabinetConfig, dentalPreset);
```

- `dental.ts`: Cabinet Dentaire Atlas, clinical teal `#0F766E`, 6 dental services, `Dentist` JSON-LD.
- `specialist.ts`: Centre Cardiologie Al Amal, champagne `#8A6A3B`, 4 cardiology services.
- `legal.ts`: Cabinet El Amane (droit & fiscalité), champagne accent and legal copy overrides.

Presets use sample phone numbers, addresses and copy. Arrays replace base values; plain objects merge.

## i18n and RTL

- French is the default (`fr`). Arabic (`ar`) sets `<html lang="ar" dir="rtl">`; English (`en`) is included.
- Fonts: `Plus Jakarta Sans` for FR/EN, `IBM Plex Sans Arabic` for AR.
- Layout uses logical Tailwind utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) so the FAB and grids mirror in RTL.
- The language toggle stores the choice in `localStorage` (`cabinet-lang`) and updates `<title>`, meta description, Open Graph tags and JSON-LD.

## Theme and SEO

- `theme.accentColor` is the only colour required. Light surfaces default to `#F6F8F7`, `#EEF3F0` and `#FFFFFF`, with text `#10201A` / `#3F4C46` and borders `rgba(16,32,26,0.10)`.
- `resolveTheme` derives soft/border/glow accent tints and exposes CSS variables consumed by Tailwind.
- `applySeo` writes `<title>`, description, canonical URL, Open Graph/Twitter tags and JSON-LD populated with telephone, address, geo, aggregateRating and openingHoursSpecification.
- `validateCabinetConfig` runs in dev and logs issues to the console; tests assert the base config and presets are valid.

## Deploy

`vercel.json` rewrites all routes to `/index.html` (single page, no client router). Build command `npm run build`, output `dist`.

## Verify

```bash
npm run build
npm run test
```

Tests cover normalising `0550 12 34 56`, `+213 661 00 00 00`, `00213770123456` and a `027 77 18 63` Chlef landline (including the warning), URL encoding, preset validation and Algiers opening-hours boundaries.
