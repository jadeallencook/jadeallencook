# Analytics events (Umami)

The site loads Umami (cloud.umami.is, cookieless) on every page from `src/layouts/default-layout.astro`. Pageviews are automatic. This file lists every **custom event**. Add new ones here when you add them.

Umami only records visits on `jadeallencook.com` and `www.jadeallencook.com` (the script's `data-domains`), so local dev and Vercel previews send nothing.

## How to add an event

- **Clicks: no JS.** Put `data-umami-event="name"` on the link or button. Extra properties go in `data-umami-event-<key>="value"` (they show up as event data in Umami). `ButtonLink` passes any extra attribute through, and a nav CTA takes `umamiEvent` (see `NavLink` in `src/components/nav-links.ts`).
- **Anything else** (input, toggle, once per view): `import { track } from '../lib/analytics'` and call `track('name', { key: 'value' })`. It does nothing when Umami isn't loaded (blocked, or not on the live domain).
- Umami reads the attributes on click, in the capture phase, **before** the page's own click handlers run. So a value a script updates (like the diagram's `step`) is the value at the moment of the click.

## Naming

- Lowercase kebab-case: `<page>-<thing>-<action>`.
- Page prefix: `acey-` for the Acey-Deucey app pages under `/games/acey-deucey/`, `devteams-` for `/ai-for-dev-teams`, `realex-` for `/ai-for-dev-teams/real-example`, `se-` for `/software-engineering`, `about-` for `/about`.
- Property keys are lowercase single words (`step`, `chapter`, `filter`, `slider`, `question`, `place`, `pr`, `state`).

## /ai-for-dev-teams

### Call CTAs (all open the 20-minute dev-teams Calendly call, `devTeamsCall`, except follow-idea)

- `devteams-cta-nav`: "Free 20-min call" in the top nav (desktop and mobile menu).
- `devteams-cta-hero`: "Book a free 20-minute call" in the hero.
- `devteams-cta-follow-idea`: "Follow an idea to a PR" in the hero (jumps to the diagram, not a call).
- `devteams-cta-pricing`: "Start with a free call" on the pilot card.
- `devteams-cta-footer`: "Book a free 20-minute call" in the closing section.

### Idea-to-PR diagram

All carry `step` (1 to 4).

- `devteams-flow-next`: Next. `step` is the step the visitor was on.
- `devteams-flow-back`: Back. `step` is the step the visitor was on. Also fires on step 1, where Back is disabled.
- `devteams-flow-restart`: "Start over" (the Next button on the last step). `step` is 4.
- `devteams-flow-replay`: Replay. `step` is the step replayed.
- `devteams-flow-tab`: a step tab clicked. `step` is the step opened. Arrow-key moves between tabs don't send an event.

### Links to the real example

- `devteams-real-example`: a "See a real one" link to `/ai-for-dev-teams/real-example`. `place` is `follow-idea` (under the diagram) or `proof` (in "I don't just set this up").

### Workflow menu

- `devteams-menu-filter`: a filter button. `filter` is `all`, `chat`, `review` or `ops`.

### Hours-back calculator

- `devteams-calc-first-use`: the first slider moved, once per page view (`track()` in `hours-back-calculator.astro`). `slider` is the slider's key from `SLIDERS` in `src/lib/dev-team-time-math.ts`.

### FAQ

- `devteams-faq-open`: a question opened (not closed). `question` is the FAQ's `id` in `src/pages/ai-for-dev-teams.astro`: `tools`, `mcp`, `code-access`, `agent-merges`, `adoption`, `gitlab-bitbucket`, `smaller-option`.

- Page prefix: `devteams-` for `/ai-for-dev-teams`, `se-` for `/software-engineering`, `about-` for `/about`.
- Property keys are lowercase single words (`step`, `chapter`, `filter`, `slider`, `question`).

## /ai-for-dev-teams/real-example

### Call and page CTAs

- `realex-cta-nav`: "Free 20-min call" in the top nav (dev-teams Calendly, `devTeamsCall`).
- `realex-cta-replay`: "Start the replay" in the hero (jumps to `#replay`, not a call).
- `realex-cta-day`: "See an ordinary day" in the hero (jumps to `#a-day`).
- `realex-cta-footer`: "Book a free 20-minute call" in the closing section.
- `realex-cta-offer`: "See the dev-teams offer" in the closing section (to `/ai-for-dev-teams`).
- `realex-back-to-offer`: the "AI Workflows for Dev Teams" breadcrumb link.

### Chat replay

- `realex-replay-next`: Next. `step` is the step the visitor was on (1-based).
- `realex-replay-back`: Back. `step` is the step the visitor was on. Also fires on step 1, where Back is disabled.
- `realex-replay-restart`: "Start over" (Next on the last step). `step` is the last step.
- `realex-replay-autoplay`: the Auto-play toggle. `state` is `on` (started) or `off` (paused).
- `realex-replay-complete`: the visitor reached the last step, once per page view (`track()` in `chat-replay.astro`).
- `realex-pr-link`: a GitHub link to a PR or commit. `pr` is `82`, `81` or `76`; `place` is `rail` (side panel, with JS) or `list` (the no-JS list).

### A day with an AI assistant (examples)

- `realex-day-filter`: a filter button above the day timeline. `filter` is `all`, `leads`, `calendar`, `code` or `notes`.

## Site-wide nav and footer

`place` is `desktop` (top nav), `mobile` (phone menu) or `footer`.

- `nav-blog`: the "Blog" link (top-level next to About, the phone menu, and the footer's Other work).
- `nav-real-example`: "See a Real Example" in the Services dropdown (desktop + phone menu) and "A real example, idea to live" in the footer.

Other nav links don't send events; add `umamiEvent` to a `NavLink` in `src/components/nav-links.ts` and the desktop dropdown, phone menu and footer pass it through.

## Blog: /blog/menu-fix-live-in-17-minutes

- `blog-menufix-replay`: "Replay the whole afternoon, step by step →" (to `/ai-for-dev-teams/real-example`).
- `blog-menufix-cta`: "Book a free 20-minute call" at the end (`devTeamsCall`).

## Acey-Deucey app pages: /games/acey-deucey/privacy and /games/acey-deucey/support

`place` says where on the page the link is.

- `acey-privacy-games`: "Games" breadcrumb (`place` `breadcrumb`) or "See all games" at the end (`footer`) on the privacy page.
- `acey-privacy-email`: the email link under "Changes and questions" (mailto, privacy question subject).
- `acey-privacy-support`: "support page" link on the privacy page.
- `acey-support-email`: "Email support" (mailto with a prefilled subject and iPhone model / iOS version / what happened). `place` is `hero`, `text` (the address in "Still need help?") or `help` (the button there).
- `acey-support-privacy`: a link to the privacy policy from the support page. `place` is `hero`, `faq` or `footer`.
- `acey-support-games`: "Games" breadcrumb (`breadcrumb`) or "See all games" (`footer`) on the support page.
