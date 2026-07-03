# Design Brief

## Direction

POTROSA — A premium Indian café website blending luxury editorial warmth with modern clarity, rooted in the "From Soil To Soul" philosophy.

## Tone

Luxury editorial warmth: inviting cream tones with coffee-brown depth and warm-gold accents, executed with the precision of a high-end hospitality brand.

## Differentiation

The warm-cream + coffee-brown + soft-gold palette paired with elegant Fraunces serif headings creates an unmistakably premium Indian café identity that feels both authentic and internationally refined.

## Color Palette

| Token      | OKLCH         | Role                        |
| ---------- | ------------- | --------------------------- |
| background | 0.96 0.015 75 | Warm ivory page background  |
| foreground | 0.18 0.03 50  | Deep coffee brown text      |
| card       | 0.98 0.01 75  | Soft warm white surfaces    |
| primary    | 0.38 0.10 45  | Coffee brown — CTAs, brand  |
| accent     | 0.70 0.14 80  | Warm gold — highlights, hover |
| muted      | 0.92 0.02 75  | Light cream — secondary bg  |
| border     | 0.88 0.025 75 | Warm subtle dividers        |
| ring       | 0.70 0.14 80  | Gold focus indicators       |

## Typography

- Display: Fraunces — elegant serif for headlines, hero text, section titles
- Body: DM Sans — clean modern sans-serif for paragraphs, UI labels, forms
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base`

## Elevation & Depth

Warm subtle shadows (coffee-brown tinted at low opacity) for cards and buttons; no harsh blacks. Surfaces float gently above the warm ivory background.

## Structural Zones

| Zone    | Background              | Border        | Notes                              |
| ------- | ----------------------- | ------------- | ---------------------------------- |
| Header  | bg-card + border-b      | border-border | Sticky, warm white with subtle line |
| Hero    | bg-primary              | —             | Dark coffee overlay on image       |
| Content | bg-background           | —             | Alternate bg-muted/30 per section  |
| Footer  | bg-muted/40 + border-t  | border-border | Warm cream footer with top line    |

## Spacing & Rhythm

Section gaps: `py-16 md:py-24`. Content grouping: `gap-6 md:gap-8`. Micro-spacing: `px-4 md:px-6` for cards. Generous whitespace for premium breathing room.

## Component Patterns

- Buttons: `rounded-lg`, bg-primary, text-primary-foreground, hover glow shadow-glow, transition-smooth
- Cards: `rounded-xl`, bg-card, shadow-warm, hover shadow-elevated, transition-smooth
- Badges: `rounded-full`, bg-accent/15, text-accent, uppercase tracking-wide

## Motion

- Entrance: fade-up on scroll with 0.6s cubic-bezier(0.4, 0, 0.2, 1), stagger 0.1s between siblings
- Hover: scale(1.02) + shadow-elevated on cards, glow on buttons, 0.3s ease
- Decorative: subtle float animation on hero decorative elements, gentle pulse on CTA focus

## Constraints

- No dark mode toggle (light mode primary; dark mode reserved for admin dashboard)
- No Instagram feed integration or auto-sync
- No newsletter subscription
- No multi-language support
- No real-time booking availability

## Signature Detail

Warm gold accent rings and focus states on coffee-brown primary buttons — a subtle glow that feels like candlelight in a cozy café, applied sparingly to maintain premium restraint.
