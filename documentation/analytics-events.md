# Analytics events (Umami)

The site loads Umami (cloud.umami.is, cookieless) on every page from `src/layouts/default-layout.astro`. Pageviews are automatic. This file lists every **custom event**. Add new ones here when you add them.

Umami only records visits on `jadeallencook.com` and `www.jadeallencook.com` (the script's `data-domains`), so local dev and Vercel previews send nothing.

## How to add an event

- **Clicks: no JS.** Put `data-umami-event="name"` on the link or button. Extra properties go in `data-umami-event-<key>="value"` (they show up as event data in Umami). `ButtonLink` passes any extra attribute through.
- Umami reads the attributes on click, in the capture phase, **before** the page's own click handlers run. So a value a script updates (like the timeline's `chapter`) is the value at the moment of the click.

## Naming

- Lowercase kebab-case: `<page>-<thing>-<action>`.
- Property keys are lowercase single words (`chapter`, `step`).

## /about

Page prefix: `about-`.

### Call CTAs

- `about-cta-hero`: "Book a free 15-minute call" in the hero (Calendly free call).
- `about-cta-story`: "Read my story" in the hero (jumps to `#story`, not a call).
- `about-cta-footer`: "Book a free 15-minute call" in the closing "Let's talk." panel.
- `about-cta-email`: "Or send me an email" in the closing panel (mailto).

### Story timeline

All carry `chapter`, a chapter id from `src/components/about/story-timeline.astro`: `cursor`, `first-clients`, `neighbor`, `utah`, `teaching`, `california`, `oakland`, `today`.

- `about-timeline-next`: Next. `chapter` is the chapter the visitor was on.
- `about-timeline-back`: Back. `chapter` is the chapter the visitor was on. Also fires on chapter 1, where Back is disabled.
- `about-timeline-restart`: "Start over" (the Next button on the last chapter). `chapter` is `today`.
- `about-timeline-tab`: a year on the timeline clicked. `chapter` is the chapter opened. Arrow-key moves between years don't send an event.
- `about-timeline-link`: a link inside a chapter. `chapter` is `neighbor` (the MLive article) or `today-time-back`, `today-games`, `today-community` (the three "Today" cards).

### Find me

- `about-social-<network>`: a social card. `<network>` is the footer's Follow label, lowercased: `linkedin`, `github`, `youtube`, `bluesky`, `instagram`, `twitter`, `tumblr`, `facebook`, `threads`.
