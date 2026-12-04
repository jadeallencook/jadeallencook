# Analytics events (Umami)

The site loads Umami (cloud.umami.is, cookieless) on every page from `src/layouts/default-layout.astro`. Pageviews are automatic. This file lists every **custom event**. Add new ones here when you add them.

Umami only records visits on `jadeallencook.com` and `www.jadeallencook.com` (the script's `data-domains`), so local dev and Vercel previews send nothing.

## How to add an event

- **Clicks: no JS.** Put `data-umami-event="name"` on the link or button. Extra properties go in `data-umami-event-<key>="value"` (they show up as event data in Umami). `ButtonLink` passes any extra attribute through, and a nav CTA takes `umamiEvent` (see `NavLink` in `src/components/nav-links.ts`).
- **Anything else** (input, toggle, once per view): `import { track } from '../lib/analytics'` and call `track('name', { key: 'value' })`. It does nothing when Umami isn't loaded (blocked, or not on the live domain).
- Umami reads the attributes on click, in the capture phase, **before** the page's own click handlers run. So a value a script updates (like the diagram's `step`) is the value at the moment of the click.

## Naming

- Lowercase kebab-case: `<page>-<thing>-<action>`.
- Page prefix: `devteams-` for `/ai-for-dev-teams`, `se-` for `/software-engineering`, `about-` for `/about`, `home-` for `/`.
- Property keys are lowercase single words (`step`, `chapter`, `filter`, `slider`, `question`).

## /ai-for-dev-teams

### Call CTAs (all open the Calendly free call, except follow-idea)

- `devteams-cta-nav`: "Free 15-min call" in the top nav (desktop and mobile menu).
- `devteams-cta-hero`: "Book a free 15-minute call" in the hero.
- `devteams-cta-follow-idea`: "Follow an idea to a PR" in the hero (jumps to the diagram, not a call).
- `devteams-cta-pricing`: "Start with a free call" on the pilot card.
- `devteams-cta-footer`: "Book a free 15-minute call" in the closing section.

### Idea-to-PR diagram

All carry `step` (1 to 4).

- `devteams-flow-next`: Next. `step` is the step the visitor was on.
- `devteams-flow-back`: Back. `step` is the step the visitor was on. Also fires on step 1, where Back is disabled.
- `devteams-flow-restart`: "Start over" (the Next button on the last step). `step` is 4.
- `devteams-flow-replay`: Replay. `step` is the step replayed.
- `devteams-flow-tab`: a step tab clicked. `step` is the step opened. Arrow-key moves between tabs don't send an event.

### Workflow menu

- `devteams-menu-filter`: a filter button. `filter` is `all`, `chat`, `review` or `ops`.

### Hours-back calculator

- `devteams-calc-first-use`: the first slider moved, once per page view (`track()` in `hours-back-calculator.astro`). `slider` is the slider's key from `SLIDERS` in `src/lib/dev-team-time-math.ts`.

### FAQ

- `devteams-faq-open`: a question opened (not closed). `question` is the FAQ's `id` in `src/pages/ai-for-dev-teams.astro`: `tools`, `mcp`, `code-access`, `agent-merges`, `adoption`, `gitlab-bitbucket`, `smaller-option`.

## / (homepage)

Page prefix: `home-`.

- `home-devteams-link`: "AI workflows for dev teams" in the Why me card (links to `/ai-for-dev-teams`).

## /software-engineering

Page prefix: `se-`. Role ids (`role`) are the `id`s in `src/components/software-engineering/roles.ts`: `ai-assistant`, `playstation`, `apple`, `precor`, `clear`, `google-cloud`, `deseret-news`, `waveortho`, `early-roles`.

### Calls and résumé

- `se-cta-nav`: "Book a Recruiter Call" in the top nav (desktop and mobile menu).
- `se-cta-hero`: "Book a recruiter call" in the hero.
- `se-cta-footer`: "Book a recruiter call" in the closing "Hiring for frontend or accessibility?" section.
- `se-cta-free-call`: "Book a free 15-minute call" in the closing section's consultant card (the consulting Calendly, not the recruiter one).
- `se-resume-download`: "Download my résumé" (PDF export of the résumé Google Doc). `location` is `hero` or `footer`.
- `se-profile-link`: LinkedIn or GitHub in the closing section. `site` is `linkedin` or `github`.
- `se-story-link`: "The whole story, on my About page" (→ `/about#story`).

### Experience explorer

- `se-timeline-tab`: a role row in the timeline chart clicked. `role` is the role opened. Arrow-key moves don't send an event.
- `se-timeline-earlier`: "Earlier". `role` is the role the visitor was on. Also fires on the oldest role, where it's aria-disabled.
- `se-timeline-later`: "Later". Same `role` rule; also fires on the newest role.
- `se-timeline-story-open`: "Read the full story" opened (not closed), via `track()`. `role` is the role.
- `se-timeline-communalists`: the "Alongside: Communalists" row (→ `/community`).

### Skills

- `se-skill-evidence`: a "Used at" link on a skill card (opens that role in the explorer). `skill` is `frontend`, `accessibility`, `design-systems`, `apis`, `testing`, `ai`, `practices` or `earlier`; `role` is the role.

### How I check a page

- `se-a11y-tab`: a check's tab clicked. `check` is `keyboard`, `screen-reader`, `contrast` or `captions`.
- `se-a11y-fix`: "Show the fix" toggled. `check` as above; `shown` is the state it turns to (`on` or `off`).

### Tutorials

- `se-video-select`: a tutorial in the list chosen (doesn't play it). `video` is the YouTube id.
- `se-video-play`: the featured video's play button. `video` is the YouTube id.
- `se-video-channel`: "See the whole channel".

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
