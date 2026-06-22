# Design

## Overview

Premium medical landing page for a senior gynecology and obstetrics specialist. The design should communicate calm clinical trust with a polished hospital-adjacent finish: dark navy structure, blue confidence accents, pink warmth, generous whitespace, glass-like surfaces, and smooth but restrained motion.

## Color

- Ink: `#15294d`
- Muted text: `#51617f`
- Soft background: `#f4f7fc`
- Page background: `#fafbff`
- Line: `#e4e9f3`
- Primary blue: `#2f6df0`
- Warm medical accent: `#d6377f`
- Soft rose: `#ffc9dd`
- White: `#ffffff`

Use navy and blue for authority, pink as a humane accent, and light cool surfaces for cleanliness. Avoid beige spa palettes, harsh hospital gray, and color-heavy decoration.

## Typography

Use **Noto Sans** as the primary family across the page. Create hierarchy through weight, size, spacing, and line-height rather than multiple font families. Headings should feel precise and premium, not playful. Body copy should prioritize readability for patients on mobile.

## Layout

The page is a single static HTML landing page with semantic sections: hero, trust, about, services/procedures, locations, reviews, FAQs, and contact. Use responsive grids for comparison and scanning, with special care around the location section because patients need to distinguish Satélite/Naucalpan from CDMX quickly.

## Components

- Hero: full-bleed medical image background with dark overlay, clear headline, and direct CTAs.
- Navigation: fixed compact pill-style nav with clear anchor links.
- Services: concise cards for core service categories.
- Procedure carousel: horizontally scrollable, SEO-friendly cards with real HTML text.
- Locations: dual-sede cards with hospital names, addresses, hospital links, and Google Maps links.
- FAQs: native `<details>` elements so content remains accessible and crawlable.
- Contact: direct WhatsApp, phone, and location links.
- Consultorio images: real figure/grid imagery from the consultorio and Hospital San Ángel Inn Satélite, with descriptive captions and stable dimensions.

## Imagery

Use real doctor, consultorio, and hospital-context photos whenever possible. Avoid generic smiling doctor stock photography. Maintain optimized derivatives for web performance and preserve descriptive alt text.

## Motion

Motion should feel smooth, premium, and quiet: subtle hover lift, soft fades, or carousel scroll snapping. Any future animation must preserve visible default content and include reduced-motion support.

## Accessibility

Maintain one `<h1>`, semantic regions, descriptive alt text, visible focus states, and strong contrast. Do not hide key SEO or medical content behind JavaScript-only interactions.
