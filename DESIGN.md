---
name: ROSCO S&R
description: Property maintenance in Perth — clean, careful, kept in order.
colors:
  primary: "#0c4a6e"
  primary-hover: "#083344"
  primary-light: "#e0f2fe"
  secondary: "#b45309"
  secondary-hover: "#92400e"
  secondary-light: "#fef3c7"
  bg-base: "#fafafa"
  surface: "#ffffff"
  surface-alt: "#f4f4f5"
  text-primary: "#0f172a"
  text-secondary: "#475569"
  text-body: "#1e293b"
  text-subtitle: "#334155"
  text-muted: "#94a3b8"
  border: "#e4e4e7"
  border-strong: "#d4d4d8"
typography:
  display:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.625rem, 3.4vw, 2.625rem)"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "0.01em"
  title:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.2em"
rounded:
  none: "0px"
spacing:
  inset-sm: "20px"
  inset-md: "32px"
  inset-lg: "64px"
  section-y: "clamp(72px, 11vh, 132px)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#fafafa"
    rounded: "{rounded.none}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    textColor: "{colors.primary}"
    border: "1px solid rgb(12 74 110 / 0.4)"
    rounded: "{rounded.none}"
    padding: "12px 28px"
  spec-row:
    borderTop: "1px solid rgb(15 23 42 / 0.14)"
    padding: "16px 0"
    hoverBackground: "{colors.secondary-light}"
  figure:
    backgroundColor: "{colors.surface}"
    border: "1px solid rgb(15 23 42 / 0.14)"
    rounded: "{rounded.none}"
---

# Design System: ROSCO S&R

## Overview

**Creative North Star: "The Clean Slate"**

The room stripped bare, swept, and ready for what comes next. The site shows honest states — bare render, a scraped slab, a yard after the green waste leaves — and presents them with quiet competence. Rubble is not something to apologise for. It is the product, photographed without garnish.

**Character:** Editorial and plainspoken. A serif headline over a ruled spec sheet, the way a well-run local trade business would print its list of work. Deep Ocean Blue acts and carries the one dark band; Warm Sand marks the rules, labels and the strip-back blade. Surfaces stay light and flat. The photography does the arguing.

**Key Characteristics:**

- Cool off-white stage (#fafafa), pure white figures, Washed Concrete alternates (#f4f4f5).
- Hairline rules (14% ink) structure everything; almost no boxes, no rounded corners, no resting shadows.
- Deep Ocean Blue is the only action colour and the ground of the Recent Work band.
- Warm Sand is the accent: section rules, step labels, arrow icons, link underlines, the strip-back blade.
- Prata for headings and figures, Hanken Grotesk for body and labels. Two self-hosted families, no third.
- One authored motion language: the hero settles and its lines rise; sections rise 24px into view as you scroll; a Warm Sand blade strips a before photo back to its after.

## Colors

A cool off-white stage, one deep confident action colour, one warm accent, neutrals carry the content.

### Primary
- **Deep Ocean Blue** (#0c4a6e): The action colour. Primary buttons, the header quote button, the contact Call button, the "Recent work" band, the pressed Before/After state. Reserved for things the visitor can do, or where the business proves itself.
- **Deep Ocean Blue Hover** (#083344): Pressed or hovered actions; the tile ground inside the Recent work band.
- **Deep Ocean Blue Tint** (#e0f2fe): Outline-button hover flood, text selection, soft attention states.

### Secondary
- **Warm Sand** (#b45309): Accent voice. Short rules above headings, step labels, table arrows, link underlines, focus rings, the strip-reveal blade, hover on quiet links. Never used on plain body copy, where it would read as a link.
- **Warm Sand Hover** (#92400e): Hover for accent text and controls.

### Neutral
- **Bone** (#fafafa): Page ground.
- **Pure White** (#ffffff): Figures, header bar on inner pages, cards.
- **Washed Concrete** (#f4f4f5): Section alternates.
- **Ink** (#0f172a): Headings, footer, photo overlays.
- **Slate** (#1e293b): Body text.
- **Fog** (#475569): Captions, supporting text, table labels (7.6:1 on white).
- **Mist** (#94a3b8): Placeholders and disabled states only.
- **Hairline** (rgb(15 23 42 / 0.14)): Rules, borders, figure edges. **Hairline Strong** (0.32) for emphasis.

**The One-Action Rule.** Deep Ocean Blue marks things you can do, or proof of work. If a blue element is not interactive, it is a badge or a photograph of a job.

## Typography

**Display Font:** Prata (self-hosted, latin subset, 400 only)
**Body Font:** Hanken Grotesk (self-hosted, variable 400–700, latin + latin-ext)

**Character:** Prata is a high-contrast didone-leaning serif that gives headings and captions an editorial, printed feel. Hanken Grotesk is a humanist sans that keeps body copy plain and legible. Headings are always regular weight — scale and the serif do the work, not bold.

### Hierarchy
- **Display** (Prata, 400, clamp(30px, 5vw, 64px), 1.08): The hero statement. One per page. Home only.
- **Headline** (Prata, 400, clamp(26px, 3.4vw, 42px), 1.22): Section openers and page H1s (clamp(34px, 4.6vw, 56px)).
- **Title** (Prata, 400, 1.25rem, 1.3): Card titles, step titles, figure captions on dark tiles.
- **Body** (Hanken Grotesk, 400, 17px base, 1.65): Reading copy, 48–56ch measure. Service lists 18px.
- **Label** (Hanken Grotesk, 700, 11px, uppercase, 0.2em tracking): Section eyebrows, table headers, step numbers, buttons, nav links.

**The One-Weight Rule.** Sans labels and buttons are the only bold text on the page. Headings never take a bold weight — Prata has one.

## Layout

A single responsive column: sections span the viewport, content sits in `max-w-[1080px]` (spec sections) or `max-w-[1240px]` (image grids), with horizontal padding `clamp(20px, 4.5vw, 64px)` and vertical rhythm `clamp(72px, 11vh, 132px)`.

- Inner pages open with a breadcrumb (service pages) and an asymmetric split: copy left, figure right.
- The home page runs: full-bleed photo hero with masked-line H1, intro, a parallax photo band, the ruled spec table, a split "for property managers" block on Washed Concrete, a full-bleed Deep Ocean Blue band of three linked work tiles, a strip-reveal feature, the three-step process, closing CTA.
- The spec table is the site's signature layout: `Work · What it covers · Who it's for`, hairline rows, hover tint, arrows only where a page exists.
- Figures are square-cornered with a 1px hairline edge and a caption bar beneath — never floating, never shadowed.
- The full-bleed band is 64svh; the hero is 92svh.

**The Section-As-Sentence Rule.** One section, one claim, one grid. Sections never carry two competing header ideas.

## Elevation & Depth

Flat. Depth is tonal: white figures on bone or wash, ink overlays over photographs. No drop shadows at rest, no lifts. Hover feedback is colour, underline, a 1.04–1.06 image zoom, or a 4px arrow slide.

**The State-Reactive Rule.** Nothing moves or changes unless the visitor is on it. Surfaces are flat at rest.

## Shapes

Square. No rounded corners on buttons, figures, tiles, cards or inputs. Hairlines (`1px`, 14% ink) define every edge. The only circles in the system are the 6px step badges in the compact contact list.

## Motion

**One authored moment, one shared grammar.**

- **Hero settle:** the hero photograph comes to rest from 1.1 scale over 2.4s (`cubic-bezier(0.16, 1, 0.3, 1)`); the two headline lines rise out of their clip boxes, staggered 120ms.
- **Scroll reveal (`.rv`):** every section block, table row and tile rises 24px and fades in over 0.8s, staggered 70ms inside a group via `--rv-delay`. Armed only when JS is present (`html.js`), so content is fully visible without it.
- **Band parallax:** the full-bleed photograph drifts ±5% across its scroll range where `animation-timeline: view()` is supported.
- **Strip reveal:** a Warm Sand blade sweeps a before photo back to its after over 1000ms in view; Before/After buttons replay it. Only on aligned pairs cut from the same composite.
- **Page continuity:** crossfade out 160ms, in 260ms; the header holds still (`view-transition-name: site-header`).
- **Scroll progress:** a 2px Warm Sand hairline scales across the top of the page.
- **Hover:** image zooms 1.04–1.06 over 1.2–1.4s; arrows slide 4px; spec rows tint Warm Sand at 7%.
- **Reduced motion:** no settle, rise, reveal, parallax, sweep, zoom or crossfade. Colour and opacity feedback stay.

## Components

### Buttons (`CtaButtons.astro`)
- **Primary:** Deep Ocean Blue fill, Bone text, 12px 28px padding, 12px uppercase bold label, 2px arrow that slides on hover; hover deepens to #083344; active scales to 98%.
- **Outline:** 1px Deep Ocean Blue at 40%, Deep Ocean Blue text; hover fills with Deep Ocean Blue Tint.
- **On dark/photograph:** Bone fill, Ink text; hover Deep Ocean Blue fill, Bone text. Outline: Bone border and text; hover Bone border with 10% Bone fill.
- **The Phone-First Pair:** on phones, Call (solid, with the number) and Text us (outline, opens an SMS starting "Hi, I'd like a free quote for …") stack full-width with "Or send the details online" as a text link. From sm up, Get a Free Quote leads and "Call 0406 917 864" sits beside it. One component everywhere; quote links go to `/contact/#quote-form`.

### Spec table (`ServicesTable.astro`)
- Three columns: Work, What it covers, Who it's for. Headers 11px uppercase Fog, rows hairline-separated.
- Linked rows show a Warm Sand `↗` that nudges on hover; unlinked rows (Licensed trades) are plain.
- On phones the middle and right columns collapse into a single caption line under the work name.

### Figures and tiles
- Square corners, hairline edge, white ground, caption bar with 14px Fog text.
- Linked work tiles (home "Recent work") sit on Deep Ocean Blue with a bottom ink gradient and the name in Prata 19px plus a small uppercase tag.
- Photos zoom 1.04–1.06 on hover over 1.2–1.4s.

### Header (`Header.astro`)
- Fixed. On the home page it rides over the hero with a top ink gradient; once scrolled, or on any inner page, it is solid Bone with a hairline bottom border.
- Links: 11px uppercase 600, 0.16em tracking. Active link takes Warm Sand.
- Centre wordmark: "ROSCO S&R" in Prata, "PROPERTY MAINTENANCE" 10px uppercase 0.34em below.
- Right side: phone icon below lg, the number from xl, a compact Deep Ocean Blue "Get a quote" button (shortened to "Quote" on phones), and the menu toggle.
- The mobile menu is a Bone panel under the bar with full-width rows; without JS the button is hidden and the footer lists every page.

### Footer (`Footer.astro`)
- Ink ground, Bone text. Four columns: brand blurb, company, services (every service page), contact.
- Labels 11px uppercase Bone 70%; links 14px Bone 80% hovering to Warm Sand.
- Bottom line: copyright + "Back to top ↑".

### Strip reveal (`StripReveal.astro`)
- Photo well with hairline edge and white caption bar; Before/After text toggle (44px targets) on the right; pressed state Deep Ocean Blue with Bone text.
- A 2px Warm Sand blade with a soft ink shadow sweeps left-to-right.

### Video embed (`VideoEmbed.astro`)
- Poster image + 56px Bone play disc in a box that reserves the video's own ratio; nothing loads until the play button is pressed, then a Gumlet iframe (`?autoplay=true`, `allowfullscreen`, `referrerpolicy="origin"`) or a plain `<video controls autoplay playsinline>` replaces the poster.
- Poster zooms 1.04 over 700ms on hover; hairline edge, white caption bar beneath (12px Fog). Works for both Gumlet ids and direct mp4 `src`.

### Service cards (`ServiceCards.astro`)
- Photo on top (4:3, sm+) or a compact row on phones (80px square photo, title, blurb, arrow).
- Hairline edge, white ground, Prata title, 11px uppercase Warm Sand "See the details" with arrow. Hover tints the title Warm Sand.

### How it works (`HowItWorks.astro`)
- Three ruled columns on Washed Concrete: Step 1/2/3 in 11px Warm Sand, Prata title, Fog body.
- `done` prop overrides step 3's title per service; `compact` renders the numbered list inside the contact card.

### Quote CTA (`QuoteCta.astro`)
- Centred block: 56px Warm Sand rule, Prata headline, Fog lede, `CtaButtons`.

## Do's and Don'ts

### Do:
- **Do** let photography carry the section — captions and tags only.
- **Do** reserve Deep Ocean Blue for actions and proof of work; nothing decorative wears it.
- **Do** keep Warm Sand for rules, labels, arrows and the blade.
- **Do** use hairlines and whitespace to separate; no boxes inside boxes.
- **Do** keep copy plain, specific and Australian: "the rubbish goes with us", "a loose handle or a whole kitchen pulled out".
- **Do** write "non-structural demolition" in full, every time. Never bare "demolition".

### Don't:
- **Don't** round corners, add drop shadows, or float cards.
- **Don't** introduce a third typeface or a bold serif.
- **Don't** use Warm Sand for primary actions or Deep Ocean Blue for decoration.
- **Don't** fake the work: no stock imagery, no invented testimonials, prices, licences or years in business.
- **Don't** stack heavy text on busy texture; overlays stay flat ink gradients.
