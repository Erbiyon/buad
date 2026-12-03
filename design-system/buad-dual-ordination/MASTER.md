# Design System Master File — Buad Dual Ordination

> **Source:** Generated via UI/UX Pro Max (`https://uupm.cc/`, `ui-ux-pro-max-cli@2.15.0`) and refined for a traditional yet refined Thai Buddhist Dual Ordination Ceremony ("บวชนาคคู่") single-page invitation.

---

**Project:** Buad Dual Ordination (`ขอเชิญเพื่อน ๆ ร่วมงานอุปสมบท (บวชนาคคู่)`)
**Generated:** 2026-12-03
**Category:** Spiritual & Cultural Event Invitation
**Pattern:** Hero-Centric Design (Countdown + Schedule + Forgiveness Blessing + Venue Map)
**Style:** Ceremonial Minimalist & Sacred Warmth

---

## Global Rules

### Color Palette (WCAG AA/AAA Contrast Verified)

| Role | Hex | CSS Variable | Usage / Notes |
|------|-----|--------------|---------------|
| Canvas Background | `#FDFBF7` | `--bg-canvas` | Sacred Bai-Lan Warm Ivory |
| Surface Background | `#F7F1E5` | `--bg-surface` | Soft Lotus Parchment |
| Card Surface | `#FFFFFF` | `--bg-card` | Pure White Card Surface |
| Text Primary | `#1F1A17` | `--text-primary` | Deep Rosewood Charcoal (~16:1 on `#FDFBF7`) |
| Text Secondary | `#5C4F42` | `--text-secondary` | Warm Temple Umber (~7.2:1 on `#FDFBF7`) |
| Primary / Accent Saffron | `#9A3412` | `--accent-saffron` | Deep Kasaya Saffron Robe (~7.4:1 with `#FFFFFF` text) |
| Primary Hover | `#7C2D12` | `--accent-saffron-hover` | Deeper Saffron Hover State |
| Ceremonial Gold | `#C59638` / `#D4AF37` | `--accent-gold` | Decorative borders, hairline dividers, ornaments |
| Badge / Accent Text | `#6B4C12` | `--accent-gold-text` | Dark Gold Text on Light Ivory (>= 6.5:1 contrast) |
| Border Gold | `#E6D7B9` | `--border-gold` | Hairline Gold Card Frame |
| Ring / Focus | `#9A3412` | `--color-ring` | Visible `:focus-visible` ring |

### Thai Typography (`next/font/google`)

- **Heading / Ceremonial Serif:** `Noto_Serif_Thai` (`--font-heading`, weights `500`, `600`, `700`)
- **Body / UI Sans:** `Sarabun` (`--font-body`, weights `300`, `400`, `500`, `600`; base `16px+`, `line-height: 1.7` so Thai upper vowels and tone marks never clip)
- **Auspicious Accent Script:** `Charm` (`--font-accent`, weights `400`, `700` for short Pali/Thai auspicious headings)

### Spacing & Elevation

| Token | Value | Usage |
|-------|-------|-------|
| `--space-sm` | `8px` | Minimum gap between touch targets |
| `--space-md` | `16px` | Base component padding |
| `--space-lg` | `24px` | Card internal padding |
| `--space-xl` | `32px` | Section grid spacing |
| `--space-2xl` | `48px` | Section vertical rhythm |
| `--shadow-card` | `0 8px 30px -12px rgba(107, 76, 18, 0.14)` | Soft ceremonial elevation |

---

## Style & Pattern Guidelines (from UUPM)

- **Page Pattern:** Hero-Centric Design
  - Hero dominates initial viewport with clear invitation headline, date banner, dual ordinand medallions, live countdown, and primary action buttons without hiding the schedule cue below.
  - Under `prefers-reduced-motion: reduce`, all hero transitions and animations remain static.
- **Sections:**
  1. Hero Invitation Frame (`#top`) — Headline, date banner, dual Naga cards, live countdown, primary CTAs
  2. Ceremony Schedule (`#schedule`) — Morning (`ปลงผมนาค`) & Afternoon (`เดินทางสู่วัด`) timeline
  3. Traditional Apology & Blessing (`#blessing`) — Sincere Thai ordination apology (`ขอขมาลาบวช`)
  4. Venue & Directions (`#location`) — วัดศรีสมบูรณ์ address, embedded Google Map, navigation & copy helpers
  5. Footer — Auspicious closing & quick share

---

## Anti-Patterns & Pre-Delivery Checklist

- [x] No emojis used as icons — 100% crisp SVG via `lucide-react` and custom `SacredOrnaments.tsx` (`aria-hidden="true"`)
- [x] `cursor-pointer` on all clickable buttons and links
- [x] Touch targets >= `44x44px` with `8px+` spacing
- [x] Hover states with smooth transitions (`150-300ms`)
- [x] Light mode contrast >= 4.5:1 on all body/label text
- [x] Focus states visible for keyboard navigation (`:focus-visible`)
- [x] `prefers-reduced-motion` respected globally
- [x] Responsive across `375px`, `768px`, `1024px`, `1440px` with zero horizontal overflow
- [x] Zero CLS on hydration (fixed dimensions for countdown tiles prior to mount)
- [x] Thai upper vowels/tone marks never clipped (`leading-relaxed` / `line-height >= 1.65`)
