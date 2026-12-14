# Analytics events (Umami)

The site loads Umami (cloud.umami.is, cookieless) on every page from `src/layouts/default-layout.astro`. Pageviews are automatic. This file lists every **custom event**. Add new ones here when you add them.

Umami only records visits on `jadeallencook.com` and `www.jadeallencook.com` (the script's `data-domains`), so local dev and Vercel previews send nothing.

## How to add an event

- **Clicks: no JS.** Put `data-umami-event="name"` on the link or button. Extra properties go in `data-umami-event-<key>="value"` (they show up as event data in Umami). `ButtonLink` passes any extra attribute through, and a nav CTA takes `umamiEvent` (see `NavLink` in `src/components/nav-links.ts`).
- **Anything else** (input, toggle, once per view): `import { track } from '../lib/analytics'` and call `track('name', { key: 'value' })`. It does nothing when Umami isn't loaded (blocked, or not on the live domain).
- Umami reads the attributes on click, in the capture phase, **before** the page's own click handlers run. So a value a script updates (like the diagram's `step`) is the value at the moment of the click.

## Naming

- Lowercase kebab-case: `<page>-<thing>-<action>`.
- Page prefix: `acey-` for the Acey-Deucey app pages under `/games/acey-deucey/`, `devteams-` for `/ai-for-dev-teams`, `realex-` for `/ai-for-dev-teams/real-example`, `se-` for `/software-engineering`, `about-` for `/about`, `brands-` for `/brand-partnerships`, `startup-` for `/content-creation-for-startups`, `sbcontent-` for `/content-for-small-businesses`, `home-` for `/`, `timeback-` for `/time-back`, `blog-<post>-` for blog posts.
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

## / (homepage)

Page prefix: `home-`. The homepage is a hub about Jade (2026-12-05); most events are links out to other pages.

- `home-cta-nav`: "Free 15-min call" in the top nav (desktop and mobile menu).
- `home-hero-software`: "What I build" in the hero (to `/software`).
- `home-hero-video`: "What I film" in the hero (to `/video`).
- `home-about-link`: "The longer story, on my About page" in Who I am (to `/about`). `place` is `who-i-am`. (`hero` was retired 2026-12-08 with "Get to know me".)
- `home-offer-link`: a What I do card. `offer` is `software` or `video`.
- `home-project-link`: a project (its own site). `project` is `lets-shoot-dice`, `acey-deucey`, `techletariats`, `communalists`, or, in the small "Just for fun" line, `yogi-fm` or `gdoc` (gdoc.dev).
- `home-projects-more`: "See all games" or "See the community tools". `group` is `games`, `community` or `all` ("See all projects", to `/projects`).
- `home-youtube`: the "600+ videos on YouTube" card.
- `home-social`: a social link in "Let's talk." `network` is the Follow label, lowercased (`linkedin`, `github`, ...).
- `home-cta-footer`: "Book a free 15-minute call" in the closing panel.
- `home-cta-email`: "Or send me an email" in the closing panel (mailto).
- `home-contact-submit`: "Send" on the homepage contact form (closing panel; FormSubmit, then /thanks).

## /software

See also "Service hubs" for the cards.

- `software-career-link`: "See my experience and résumé" in the "Software engineer since 2008" panel (to `/software-engineering`). Moved from the homepage (`home-career-link`) 2026-12-08.

## App Store links

- `app-store-link`: "Download for iPhone" on a game's card. `game` is the game id (`thirty-one`), `place` is `games` (/games) or `projects` (/projects).

## /projects

Page prefix: `projects-`.

- `projects-link`: a project card link. `project` is the id in `src/pages/projects.astro` (`lets-shoot-dice`, `acey-deucey`, `thirty-one`, `cup-tac-toe`, `techletariats`, `communalists`, `fedbook`, `gdoc`, `yogi-fm`). `kind` is `live` (its site) or `github` ("Code on GitHub").
- `projects-more`: "About the games" or "About the community tools" in a group heading. `group` is `games` or `community`.

## /time-back

Page prefix: `timeback-`.

- `timeback-devteams-link`: "AI workflows for dev teams" in the Why me card (links to `/ai-for-dev-teams`). Was `home-devteams-link` while this card was on the homepage (until 2026-12-05).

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

- `nav-software`: the "All software →" row in the Software dropdown (desktop, `place` = `desktop-dropdown`) and phone menu (`mobile`), to the hub at /software. The Software button itself only opens the dropdown and sends nothing.
- `nav-video`: the "All video →" row in the Video dropdown (desktop, `place` = `desktop-dropdown`) and phone menu (`mobile`), to the hub at /video. The Video button itself only opens the dropdown.
- `nav-projects`: the "Projects" link (top-level, the phone menu, and the footer's Other work), the page at /projects.
- `nav-blog`: the "Blog" link (top-level next to About, the phone menu, and the footer's Other work).
- `nav-real-example`: "See a Real Example" (Software dropdown, desktop + phone menu; also on the /software hub).
- `nav-smallbiz-content`: "Content for Small Businesses" (Video dropdown, desktop + phone menu).
- `nav-startup-videos`: "Product Videos for Startups" (Video dropdown, desktop + phone menu).
- `nav-brand-partnerships`: "Brand Partnerships" (Video dropdown, desktop + phone menu).

Other nav links don't send events; add `umamiEvent` to a `NavLink` in `src/components/nav-links.ts` and the desktop dropdown, phone menu and footer pass it through.

## Blog: /blog/menu-fix-live-in-17-minutes

- `blog-menufix-replay`: "Replay the whole afternoon, step by step →" (to `/ai-for-dev-teams/real-example`).
- `blog-menufix-cta`: "Book a free 20-minute call" at the end (`devTeamsCall`).

## Blog: /blog/ai-assistant-for-accounting-firms

- `blog-accounting-week`: a week tab in the "documents still missing" tracker. `week` is `1` to `3`.
- `blog-accounting-month`: a month tab in the tax-season calendar. `month` is `december` to `april`.

Both fire on click, not on arrow keys.

## Acey-Deucey app pages: /games/acey-deucey/privacy and /games/acey-deucey/support

`place` says where on the page the link is.

- `acey-privacy-games`: "Games" breadcrumb (`place` `breadcrumb`) or "See all games" at the end (`footer`) on the privacy page.
- `acey-privacy-email`: the email link under "Changes and questions" (mailto, privacy question subject).
- `acey-privacy-support`: "support page" link on the privacy page.
- `acey-support-email`: "Email support" (mailto with a prefilled subject and iPhone model / iOS version / what happened). `place` is `hero`, `text` (the address in "Still need help?") or `help` (the button there).
- `acey-support-privacy`: a link to the privacy policy from the support page. `place` is `hero`, `faq` or `footer`.
- `acey-support-games`: "Games" breadcrumb (`breadcrumb`) or "See all games" (`footer`) on the support page.

## /brand-partnerships

- `brands-cta-nav`: "Email me" in the top nav (desktop and mobile menu). Opens a mailto with the subject "Brand partnership".
- `brands-cta-hero`: "Email me" in the hero (same mailto).
- `brands-cta-numbers`: "See the numbers" in the hero (jumps to #audience).
- `brands-clip`: a clip card opened on YouTube. `clip` is the YouTube video ID.
- `brands-cta-footer`: "Email me" in the closing panel (same mailto).

## /content-creation-for-startups

- `startup-cta-nav`: "Free 30-min chat" in the top nav (desktop and mobile menu). Opens the "Educational content: free 30-minute chat" Calendly event.
- `startup-cta-hero`: "Book a free 30-minute chat" in the hero (same Calendly).
- `startup-cta-work`: "See the work" in the hero (jumps to #work).
- `startup-clip`: a clip card opened on YouTube. `clip` is the YouTube video ID.
- `startup-media-kit-numbers`: "media kit" link under the "People are watching" numbers (→ /brand-partnerships#audience).
- `startup-media-kit-faq`: "brand partnerships" link in the sponsored-post FAQ answer.
- `startup-media-kit-footer`: "media kit" link in the closing panel.
- `startup-email`: the email address in the closing panel (mailto, subject "Startup video").
- `startup-cta-footer`: "Book a free 30-minute chat" in the closing panel.
- `startup-faq-open`: an FAQ item opened (not closed). `question` is the FAQ id (`cost`, `review`, `camera`, `sponsored`).

## /content-for-small-businesses

- `sbcontent-cta-nav`: "Free 30-min call" in the top nav (desktop and mobile menu). Opens the "Educational content: free 30-minute chat" Calendly event.
- `sbcontent-cta-hero`: "Book a free 30-minute call" in the hero (same Calendly).
- `sbcontent-cta-process`: "See how it works" in the hero (jumps to #how-it-works).
- `sbcontent-video`: one of Jade's own videos in What works, opened on YouTube. `video` is the YouTube video ID.
- `sbcontent-story-video`: the "How I got started in filmmaking" link in Work you can watch.
- `sbcontent-client-video`: a client video card opened on YouTube. `video` is the YouTube video ID.
- `sbcontent-client-playlist`: "See more client videos" (the client playlist on YouTube).
- `sbcontent-email`: the email address in the closing panel (mailto, subject "Content for my business").
- `sbcontent-cta-footer`: "Book a free 30-minute call" in the closing panel.
- `sbcontent-example-step`: a week tab clicked in the flower shop example. `step` is `0`, `1` or `2`. Arrow-key moves don't send an event.
- `sbcontent-example-month`: a month button in the flower shop example. `month` is `1`, `3` or `6`.
- `sbcontent-example-repeat`: "Repeat" at the end of Week 2 (back to Week 0, next month).
- `sbcontent-faq-open`: an FAQ item opened (not closed). `question` is the FAQ id (`freeze`, `how-many`, `posting`, `equipment`, `dont-like`).

## Service hubs: /software and /video

Each card's link carries `hub` (`software` or `video`) and `card` (the card id).

- `hub-card-link`: a card's main link.
- `hub-card-secondary`: a card's second link (the real example, Community, YouTube).
