# Design System: KryptonIX

## 1. Visual Theme & Atmosphere

A precision-engineered, enterprise-dark interface with confident asymmetric layouts and calibrated motion. The atmosphere is clinical authority — like a Bloomberg terminal crossed with a well-lit aerospace command center. Density: 5 (balanced). Variance: 7 (offset asymmetric). Motion: 6 (fluid CSS). Creativity: 9.

Dark-first. Every surface carries depth — not through gradients, but through layered elevation using subtle border luminosity and directional shadow. The brand accent is a cold, electric cyan that signals precision and forward momentum without neon toxicity. White text on deep slate, never washed out, never over-lit.

## 2. Color Palette & Roles

- **Abyss Black** (#09090B) — Root background, full-page canvas. Zinc-950 depth
- **Deep Slate** (#111113) — Section fills, primary containers
- **Surface Charcoal** (#18181B) — Cards, modals, elevated containers (Zinc-900)
- **Lifted Zinc** (#27272A) — Borders, dividers, hover states
- **Fog Border** (rgba(255,255,255,0.06)) — Glassmorphism card borders, 1px lines
- **Glacier White** (#FAFAFA) — Primary text, headings, max contrast
- **Ash Gray** (#A1A1AA) — Secondary text, descriptions, metadata (Zinc-400)
- **Dust Gray** (#52525B) — Disabled text, placeholders (Zinc-600)
- **Krypton Cyan** (#00D4FF) — Single accent: CTAs, active states, focus rings, highlights. Saturation calibrated to 70% — precise, not garish
- **Krypton Glow** (rgba(0,212,255,0.12)) — Accent background tints for CTA sections, hover fills
- **Success Malachite** (#10B981) — Positive states, checkmarks
- **Alert Amber** (#F59E0B) — Warning, attention states
- **Critical Red** (#EF4444) — Error states only

**BANNED:** Pure white on pure black. Purple glow. Neon gradients. Multiple accent colors.

## 3. Typography Rules

- **Display/Headlines:** `Outfit` — Track-tight (-0.03em), controlled scale. Weight-driven hierarchy: 800 for hero, 700 for section heads, 600 for card titles. NOT screaming — powerful but restrained
- **Body/UI:** `Outfit` — Weight 400, relaxed leading (1.7), max 65ch per line. Secondary color Ash Gray (#A1A1AA)
- **Mono/Code/Data:** `JetBrains Mono` — For metrics, code snippets, timestamps, technical labels
- **Scale:** Display 64px/clamp(42px, 6vw, 80px) → H2 40px → H3 28px → H4 20px → Body 16px → Caption 13px
- **BANNED:** Inter (too generic for premium contexts). Times New Roman, Georgia, Garamond. Pure decorative serif in UI contexts.

## 4. Component Stylings

- **Primary Button:** Krypton Cyan fill (#00D4FF), Abyss Black text, 10px radius, 44px height, 20px horizontal padding. On active: -1px Y translate, no outer glow. On hover: background lightens 8%, shadow: `0 0 20px rgba(0,212,255,0.2)`
- **Secondary/Ghost Button:** Fog Border (1px), Glacier White text, transparent fill. On hover: Krypton Glow fill, Krypton Cyan border
- **Cards:** Border `rgba(255,255,255,0.08)`, background Surface Charcoal (#18181B), radius 16px. Shadow: `0 4px 24px rgba(0,0,0,0.4)`. Hover: border lightens to `rgba(0,212,255,0.2)`, translate Y -4px
- **Navigation:** Sticky, backdrop-blur 24px, background `rgba(9,9,11,0.85)`. Logo left, links center, CTA right. Active link: Krypton Cyan underline dot
- **Inputs/Forms:** Label above, 1px Lifted Zinc border, Surface Charcoal fill, Glacier White text. Focus: Krypton Cyan ring (2px, 2px offset). Error text below in Critical Red
- **Loaders:** Skeletal shimmer shimmer gradient matching exact layout — no circular spinners
- **Tags/Badges:** Krypton Glow background, Krypton Cyan text, 20px radius, uppercase 11px Mono tracking-widest
- **Service Icons:** 48px container, Surface Charcoal bg, 1px Fog Border, Krypton Cyan icon stroke

## 5. Layout Principles

- CSS Grid primary. No `calc()` percentage hacks. Max-width 1400px centered
- **Hero:** Left-aligned asymmetric split — 55% content, 45% visual. NEVER centered for this variance level
- **Feature Sections:** 2-column zig-zag alternating layout. BANNED: 3 equal cards horizontal
- **Service Grid:** 3-column on desktop (unequal weights: large/small/medium), 2 on tablet, 1 on mobile
- **Full-height sections:** `min-height: 100dvh` — never `height: 100vh`
- **Spacing system:** 8px base unit. Section gaps: `clamp(5rem, 10vw, 8rem)`. Component padding: 24px/32px. Card padding: 28px
- **No absolute-position stacking.** Every element owns its clear spatial zone
- Generous whitespace between sections — breathing room is a premium signal

## 6. Motion & Interaction

- **Spring physics feel:** `transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)` for interactive elements (subtle spring overshoot)
- **Page entrance:** Elements fade + slide up 24px on scroll-into-view via IntersectionObserver. Cascade delay 80ms per item
- **Hero animation:** Typewriter effect on headline span, 60ms per character
- **Perpetual micro-loops:** Stats counter animation (count up on enter). Service cards shimmer border pulse on hover
- **Navigation:** Smooth scroll. Active section tracking with indicator dot
- **Performance:** `transform` and `opacity` only. No `top/left/width/height` animation. `will-change: transform` on animated elements
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` — all transitions snap to instant

## 7. Anti-Patterns (Banned)

- ❌ No emojis anywhere in the UI
- ❌ No `Inter` font
- ❌ No generic serif fonts (Times, Georgia, Garamond)
- ❌ No pure black (#000000) — use Abyss Black (#09090B)
- ❌ No neon outer glows or purple aesthetic
- ❌ No oversaturated accents
- ❌ No excessive gradient text on large headers
- ❌ No custom mouse cursors
- ❌ No overlapping elements — every element owns a clean zone
- ❌ No 3-column equal feature card rows
- ❌ No generic names ("John Doe", "Acme Corp", "Jane Smith")
- ❌ No fabricated statistics or metrics (99.98% uptime, 124ms response)
- ❌ No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen", "Revolutionary")
- ❌ No "Scroll to explore" text, scroll arrows, bouncing chevrons
- ❌ No broken image links — use picsum.photos or CSS-generated visuals
- ❌ No centered Hero layout (variance > 4)
- ❌ No "SYSTEM // 2024" label formatting
- ❌ No `height: 100vh` — use `min-height: 100dvh`
