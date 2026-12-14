---
name: KOIN
description: Navy ink, hairline cards, one gold coin. Calm, trustworthy, fast to scan.
colors:
  navy: "#0B2A5B"        # logo navy: primary buttons, sidebar, headings on marketing pages
  navy-deep: "#071B3D"   # footer
  navy-hover: "#16408A"  # hover, active nav item, focus ring
  navy-raised: "#12356E" # cards on a navy surface
  ink: "#0F1E33"         # body text (never pure black)
  ink-secondary: "#3B4A61"
  ink-mute: "#55637A"    # captions, labels (4.5:1 on white and on canvas-soft)
  logo-grey: "#5F6062"   # "CBC" in the wordmark only
  canvas: "#FFFFFF"
  canvas-soft: "#F5F7FA" # app background, alternating marketing bands
  hairline: "#E3E8EF"    # 1px card and table borders
  hairline-input: "#C5CFDC"
  gold: "#C99A2E"        # KOIN Score ring, marks. Never text on white
  gold-button: "#E9C566" # the one CTA on navy surfaces, with navy text
  gold-soft: "#F6EBCB"   # Gold tier chip background, text #5A4A1E
  on-navy-mute: "#B5C2D8"
  success-bg: "#E4F4EA"
  success-text: "#17603C"
  warning-bg: "#FDEBD3"
  warning-text: "#8A4B08"
  info-bg: "#E6ECF6"
  neutral-bg: "#EEF1F6"
typography:
  wordmark: "Montserrat 900 (KOIN) / 800 (CBC)"
  display: "Manrope 700, tight tracking"
  body: "Inter 400/500/600"
  numeric: "Manrope 700 with tabular-nums"
radius: { input: 8px, tile: 10px, card: 14px, button: 9999px, chip: 9999px }
spacing: { base: 8px, card-padding: "20–28px", section: 96px, container: 1200px }
---

# KOIN design system

## Principles
1. **Navy does the structure, gold does the reward.** Navy is for navigation, primary actions and headlines. Gold appears only for the KOIN Score and for the single most important button on a navy surface. If two gold things are on one screen, remove one.
2. **Whatever needs action is at the top.** Dashboards open with "waiting on you", not with vanity totals.
3. **One minute, one thumb.** Recording a referral, a thank-you or a one-to-one must fit on one phone screen with touch targets of 44px or more.
4. **State is shown in shape and words, not colour alone.** Every status is a chip with a label.
5. **Flat and quiet.** Hairline borders instead of shadows. One soft shadow is allowed for the hero product preview.

## Type scale
| Role | Font | Size / line / tracking |
|---|---|---|
| Hero | Manrope 700 | 60 / 1.04 / -1.8px |
| Section heading | Manrope 700 | 40 / 1.12 / -1px |
| Page title (portal) | Manrope 700 | 26 / 1.2 / -0.5px |
| Card title | Manrope 700 | 17–22 / 1.3 |
| Big number | Manrope 700 tabular | 24–34 |
| Body | Inter 400 | 15–17 / 1.6 (marketing), 14 / 1.5 (portal) |
| Label / caption | Inter 500–600 | 12–13 |
| Eyebrow | Inter 600 uppercase | 12 / +1.4px |

## Components
- **Button, primary:** navy fill, white text, pill, min-height 44px (46 on marketing), 600 weight.
- **Button, secondary:** white fill, 1px hairline-input border (portal) or 1px navy border (marketing).
- **Button, on navy:** gold-button fill, navy text. One per surface.
- **Card:** white, 1px hairline, radius 14px, padding 20–28px, no shadow.
- **Stat tile:** label (13px mute) → number (Manrope 700) → one line of context in a semantic colour.
- **Chip:** pill, 12px/600, semantic background + dark text of the same hue.
- **Table:** header row 12px/600 mute on #F9FAFC, 14px rows, hairline between rows, right-aligned tabular money.
- **Sidebar:** navy, 232px, 44px rows, active row navy-hover; stacks above content on phones.
- **Form field:** label above, 44px input, radius 8px, hairline-input border, 2px navy-hover focus outline.
- **KOIN Score ring:** 12px stroke, gold on neutral-bg track, number centred, tier chip beside it.
- **Avatar:** initials on info-bg (navy text) or gold-soft, 36–44px circle.

## Tiers
Bronze (below 50) · Silver (50–69) · Gold (70–84) · Platinum (85+). Tier is always written out next to the colour.

## Do not
- Use gold for body text or links (fails contrast on white).
- Use pure black, gradients, emoji as icons, or cards with a coloured left border.
- Put more than one primary button in a row of actions.
- Reuse another network's terms, icons or layouts.
