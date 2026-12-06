# Mystic Moon — Brand & Design System

> **Rule:** Always follow this design system in every task. Brand identity strings live in `lib/brand.ts` and contact details live in `lib/contact.ts` so they can be updated from a single place.

---

## 1. Brand Overview

- **Brand Name:** Mystic Moon (configured in `lib/brand.ts`)
- **Category:** Spiritual & Metaphysical Shop
- **Core Offerings:**
  1. **Tarot Card Readings** — Intuitive 1:1 sessions for clarity, guidance, and reflection.
  2. **Scented Candles** — Hand-poured ritual & aromatherapy candles infused with botanicals.
  3. **Crystal Bracelets** — Energetically cleansed natural gemstone bracelets for intention & balance.
- **Voice & Tone:** Mystical, warm, serene, elegant, and premium — never kitschy or cluttered.

---

## 2. Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Background** | `#120A1F` | Primary page canvas (`--background`) |
| **Card Surface** | `#1E1233` | Elevated cards, panels, modals, navbar backdrop (`--card`) |
| **Primary Text** | `#F5EFFF` | Headings, primary copy, high-contrast labels (`--foreground`) |
| **Muted Text** | `#B8A9D0` | Subtitles, descriptions, metadata, secondary links (`--muted`) |
| **Gradient Start** | `#6D28D9` | Deep royal violet for primary gradients & glows |
| **Gradient End** | `#A855F7` | Luminous amethyst for primary gradients & highlights |
| **Gold Accent** | `#D4AF37` | Buttons, thin borders, highlights, icons, dividers (`--gold`) |

### Gradient & Glow Rules
- **Main Gradient:** `linear-gradient(135deg, #6D28D9 0%, #A855F7 100%)`
- **Soft Purple Glow:** Subtle radial ambient blurs (`rgba(168, 85, 247, 0.18)` / `rgba(109, 40, 217, 0.25)`) behind hero elements and hovered cards.
- **Thin Gold Borders:** `1px solid rgba(212, 175, 55, 0.28)` at rest, brightening to `rgba(212, 175, 55, 0.65)` on hover or focus.

---

## 3. Typography

- **Headings:** `Cinzel` (Google Font, weights `500`, `600`, `700`)
  - Use for `h1`–`h4`, brand wordmark, section titles, and ritual/product titles.
  - Apply slight positive tracking (`tracking-wide` / `0.03em`–`0.06em`) for an editorial, timeless feel.
- **Body:** `Inter` (Google Font, weights `400`, `500`, `600`)
  - Use for body copy, descriptions, navigation links, prices, and UI controls.
  - Keep line-height relaxed (`1.6`–`1.75`) for comfortable reading on dark surfaces.

---

## 4. Visual Style & Surface Details

- **Rounded Corners:** Generous, soft geometry (`rounded-2xl` / `1rem` for cards, `rounded-full` for pills and primary CTAs, `rounded-xl` for inner badges/inputs).
- **Subtle Star & Sparkle Details:** Delicate 4-point star / sparkle SVGs and faint celestial dot accents in `#D4AF37` and `#F5EFFF` at low opacity (`0.2`–`0.7`). Avoid heavy visual noise.
- **Smooth Fade-In Animations:** Gentle `fade-in-up` entrance transitions (`0.6s–0.8s cubic-bezier(0.22, 1, 0.36, 1)`) and subtle slow floating/twinkle keyframes, respecting `prefers-reduced-motion`.
- **Mobile Responsiveness:** Mobile-first grid and flex layouts (`1` column on mobile, `2`–`3` columns on `md`/`lg`), comfortable tap targets (`>= 44px`), and clean responsive navigation.

---

## 5. Single-Source-of-Truth Files

- **`lib/brand.ts`**: Brand name (`Mystic Moon`), tagline, description, and structured catalog/offerings copy.
- **`lib/contact.ts`**: Official contact details — WhatsApp `+917440715167` (`https://wa.me/917440715167`) and prefilled inquiry link builder.
