# ElevenLabs Brand Guide

**Source:** [elevenlabs.io](https://elevenlabs.io/) · **Evidence:** live homepage HTML, CSS, navigation SVG, page metadata, and preserved image assets. Last measured 2026-04-16.

## Brand in one sentence
ElevenLabs presents advanced voice and audio AI as a calm, human, technically credible product platform: light editorial type, near-white space, quiet stone surfaces, and vivid media rather than decorative chrome.

## Core tokens

| Role | Token | Use |
|---|---|---|
| Canvas | `#FDFCFC` | The page field; almost white with a warm cast. |
| Surface | `#F5F3F1` | Cream panels and featured product framing. |
| Ink | `#000000` | Wordmark, type, and high-contrast CTA controls. |
| Muted | `#777169` | Secondary type and quiet metadata. |
| Border | `#D7D2CC` | Subtle rules and interactive outlines. |
| Focus | `#0A59D2` | Visible keyboard focus and restrained active emphasis. |
| Signal | `#F41A2F` | Audio, alert, and high-salience moments—not general decoration. |

## Typography

- **Display — Waldenburg (300, 400, 700):** set major display copy at weight 300, close tracking, and compressed leading. It should feel quiet, not fragile.
- **Body — Inter (100–900):** use for prose, navigation, labels, and utility UI. Default to 400; body type is compact, legible, and neutral.
- **UI emphasis — WaldenburgFH (700):** use only for uppercase action labels where the source does. This proprietary face remains referenced by the live site.
- **Mono — Geist Mono (100–900):** for technical, code, or data-adjacent content.

## Layout and components

1. Build from a near-white canvas with a centered content container; keep the negative space deliberate.
2. Use 4px increments. The live homepage uses a 64px header and broad section cadence rather than dense card grids.
3. Use full pills for concise CTAs; use 14px rounding for compact controls and 24–32px for major product frames.
4. Define edges with a fine ring or low-opacity inset shadow before adding elevation. Heavy shadows are off-brand.
5. Show rich product and editorial imagery in large rounded frames. Let the media carry expressive color.
6. Keep focus states clearly blue and never make hover labels lower contrast.

## Voice

Lead with a practical outcome, then name the capability. Prefer sentences such as “Create lifelike speech” and “Deploy voice agents” over abstract AI claims. The voice is direct, specific, and technically credible without becoming cold.

## Preserved assets

- `logos/header.svg` — literal live header wordmark markup; primary brand mark.
- `logos/icon.svg`, `logos/favicon-2.svg`, `logos/apple-touch-icon.png` — product/icon alternatives.
- `imagery/social-cover.png`, `imagery/agents-product.webp`, `imagery/creative-product.webp`, `imagery/speech-to-speech.webp` — live site representative imagery.

## Provenance caveat

Waldenburg, WaldenburgFH, and Geist Mono are served from ElevenLabs’ own CDN and are recorded as proprietary families. Inter is available from Google Fonts for local specimen rendering.
