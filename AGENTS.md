# Claude Instructions

`CLAUDE.md` is a symlink to this file. Keep it and the `.claude/` docs current when components, conventions or decisions change.

---

## Development

```
npm run dev
npm run build
npm run preview
npx astro dev stop | status | logs
```

`astro` is not installed globally — use `npx astro` or the npm scripts above.

---

## Project structure

```
src/
  components/
    ui/                  → shadcn/ui primitives (generated, don't hand-edit)
    ...                  → site components, see .claude/components.md
  layouts/
    default-layout.astro → shell + shadcn theme classes
    article-layout.astro → long-form post layout (blog), wraps default-layout
  content/
    blog/*.md|*.mdx      → blog posts; file name = URL slug (/blog/<file-name>). Use .mdx
                           to use article components (src/components/article/)
  content.config.ts      → content collections (blog schema: title, seoTitle? (shorter <title> when the h1 is long; ≤42 chars), description, pubDate?, updatedDate?, image?, imageAlt?)
  lib/
    utils.ts             → cn() helper (clsx + tailwind-merge)
    build-info.ts        → currentBuild(): 7-char commit hash + GitHub commit URL for the footer. VERCEL_GIT_COMMIT_SHA
                           at build time, else `git rev-parse HEAD`; hidden when neither exists (Jade, 2026-12-07)
    structured-data.ts   → site-level JSON-LD (Person, WebSite), canonicalUrl(), breadcrumbList(), priceNumber(), faqPage(), profilePage()
    positioning.ts       → JOB_TITLE ("Software Engineer"), TITLE_LINE ("Software Engineer & Content Creator", the Person
                           jobTitle; Jade switched to this 2026-12-08), FOOTER_TITLE ("Software engineer & content creator"),
                           HEADLINE (the LinkedIn headline, exact, unchanged), KNOWS_ABOUT. Feeds the site-wide
                           Person schema, the footer, /about and /software-engineering. Change them
                           here only. Title (Jade, 2026-12-05): Software Engineer, replacing "AI
                           Engineer" (PR #81). In sentences: "a software engineer who builds agentic
                           workflows". Small-business pages keep plain words ("an AI assistant
                           that..."), no "agentic". Story order: software engineer building agentic workflows → 15+ years of software
                           engineering → deep frontend → accessibility as the through-line
                           ("Good design is accessible design", Jade's own line).
    app-store.ts         → App Store URL per released game; drives "Download for iPhone" on /games and /projects.
                           Add a game only once it's live on the App Store
    analytics.ts         → track(): guarded umami.track for events a data-umami-event attribute can't express.
                           Every Umami custom event is listed in documentation/analytics-events.md.
    time-back-math.ts    → /time-back calculator math
    dev-team-time-math.ts → /ai-for-dev-teams "hours your team gets back" math
  styles/
    global.css           → Tailwind + shadcn theme tokens, dark mode
  pages/
    index.astro          → homepage: a hub about Jade as a person (Jade, 2026-12-05). Hero (eyebrow "Hi, I'm Jade", a two-part headline "Practical ideas, made beautiful." + smaller subline "Apps, videos, and the stories behind them." (Jade, 2026-12-08; HOME_HEADLINE / HOME_SUBLINE / HOME_INTRO in lib/positioning.ts),
                           photo; no emojis, Jade 2026-12-05), Who I am (→ /about), What I do (two cards, Software and Video, framed as the same creative work, each linking to its hub; the cards carry the #software and #video anchors the jump links use), Projects (a few games and community tools, links to /games and /community, a small "Just for fun" line for Yogi FM and gdoc.js), latest 3 blog
                           posts + YouTube, Let's talk (call/email/socials + FormSubmit form → /thanks). Facts only from other pages. Umami home-*
    time-back.astro      → small-business offer: hero, Sound familiar (lead-at-dinner animation), calculator,
                           demo, by business type, plans, how it works (home/how-it-works-steps.astro), ground
                           rules, Why me, FAQ (+ FAQPage JSON-LD), FormSubmit contact form (#contact, → /thanks).
                           All moved here from the old homepage 2026-12-05
    ai-for-dev-teams.astro → DRAFT second offer: AI agent workflows for software teams (idea-to-PR
                           diagram, workflow menu, hours-back calculator, pilot). Pending decisions
                           are constants at the top of the page. Components in src/components/dev-teams/
    ai-for-dev-teams/real-example.astro → proof piece: a chat replay of one real afternoon (2026-12-04)
                           with Jade's AI assistant (PRs #82, #81, #76, all public), what this shows, "A day with an
                           AI assistant" (DayTimeline: the service, labeled "Examples from the setups I
                           build", made-up times/names, present tense, no "planned" tags),
                           setup + toolkit, "With a team" (labeled
                           examples, no links), dev-teams call. Story data + sources in
                           src/components/dev-teams/real-example-story.ts; every time/number must match
                           GitHub and Discord. SHOW_NAV_OPENER there toggles the #82 opener.
    content-creation-for-startups.astro → content creation as a service for startups (redone 2026-12-05):
                           why an engineer, what I make, work (YouTube link-out cards + numbers), how it
                           works (4 steps), FAQ, free 30-minute chat (Calendly). No prices. Its numbers
                           card shares figures with /brand-partnerships: update both together
    content-for-small-businesses.astro → educational video service for small businesses (2026-12-07):
                           the page Jade sends shop owners. Hero hook, why educational (pitch video
                           embed), what works (4 of Jade's videos + what doesn't), client work (2015 reel
                           embed + a featured East Bay real estate video + 6 client videos from his playlist, named with Jade’s OK), how a month works
                           (week 0 questions, week 1 shoot, week 2 edit and deliver, repeats monthly), on camera, two styles, pricing ($100/hour, 5-hour minimum,
                           no-risk guarantee), a made-up flower shop example (interactive: week tabs + month 1/3/6, components in
                           src/components/small-business-content/; no name, no results), FAQ,
                           free 30-minute call. Stats shared with /brand-partnerships. Umami sbcontent-*
    brand-partnerships.astro → media kit for brands (Jade, 2026-12-05): audience stats, 4 clips (link-out
                           cards, no embeds), offers, "What I won't promote", Email me. Rates on request,
                           never prices. Numbers + sources at the top of the file (NUMBERS_UPDATED).
                           Jade links it in email replies to brand pitches. Footer: Other work
    games.astro          → games first (every game's "See all games" links to
                           https://www.jadeallencook.com/games), then the second offer,
                           "Got an idea? Let's build it" (walkthrough, commit chart, free call)
    games/acey-deucey/privacy.astro → privacy policy for the Acey-Deucey Backgammon iPhone app
    games/acey-deucey/support.astro → support page (game, FAQ + FAQPage JSON-LD, email help) for the same app.
                           App Store Connect points at both exact URLs (www.jadeallencook.com/games/acey-deucey/...):
                           don't move or rename them. Copy matches an audit of the app's code (no data collected,
                           on-device storage only, iOS share sheet); update the pages first if the app changes.
                           Contact is the site's only mailto. Don't link the game's GitHub repos (private).
    projects.astro       → /projects (Jade, 2026-12-08): every project in three groups (Games, Community tools,
                           Open source and tools: gdoc.js, Yogi FM) with ProjectCard (components/project-card.astro: live link
                           stretched over the card + optional GitHub link). The top nav's "Projects" is a plain link here
                           (projectsLink in nav-links.ts, replaced the Games/Community dropdown); /software's "Curious what
                           I've built?" card and the homepage's "See all projects" link point here. Share image og/projects.html.
                           Game repos are private: games link to live sites only. Umami nav-projects, projects-*
    community.astro      → Techletariats, Communalists, Fedbook (same cards as games)
    software.astro, video.astro → service hubs (Jade, 2026-12-08): Software and Video are plain top-nav links (no Services dropdown). /software also carries the "Software engineer since 2008" panel (moved from the homepage; short version, full résumé at /software-engineering).
                           Each hub has a short intro and a "What are you looking for?" card chooser (components/hub/hub-card.astro)
                           pointing at the offer pages. One-liners come from the target pages: no new claims. Umami nav-software,
                           nav-video, hub-card-*. No visible breadcrumb pattern exists on the service pages (only JSON-LD), so no back links yet.
    software-engineering.astro → résumé/portfolio page for recruiters (experience explorer, skills with
                           proof, "How I check a page" demo, tutorials, recruiter call). Components and
                           role data (roles.ts) in src/components/software-engineering/
    about.astro          → /about: hero, story timeline (src/components/about/), what I care
                           about, outside work photo grid, find me, free call
    blog/index.astro     → /blog, lists posts. "Blog" is a top-level nav link next to About (blogLink in
                           nav-links.ts: desktop, phone menu, footer Other work), Jade 2026-12-04
    blog/[...slug].astro → one page per post in src/content/blog/
    404.astro            → branded not-found page (noindex); Vercel serves dist/404.html with a 404 status
    sitemap.xml.ts       → /sitemap.xml, built from src/pages + the blog collection at canonical URLs.
                           New noindex pages go in its `excluded` set too.
public/robots.txt        → allow all + Sitemap line
og/games.html            → source for the /games link preview image
og/community.html        → source for the /community link preview image
og/software.html, og/video.html, og/projects.html, og/home.html (the hub card, also the layout's fallback), og/time-back.html, og/ai-assistant-for-real-estate-agents.html, og/ai-assistant-for-accounting-firms.html, og/ai-for-dev-teams.html, og/real-example.html, og/brand-partnerships.html, og/content-creation-for-startups.html, og/content-for-small-businesses.html, og/gptbot-crawled-my-free-side-project.html, og/software-engineering.html, og/about.html → sources for src/assets/og/*.jpg (share images; /blog reuses the newest small-business article's)
components.json          → shadcn CLI config
.claude/
  components.md       → component props and usage
  conventions.md      → a11y, CSS, styling, dark mode
  verbal-branding.md  → voice, tone, copy principles
.prettierrc           → htmlWhitespaceInsensitivity: "strict"
```

Tailwind v4's Preflight sets `[hidden] { display: none !important }`, so a CSS rule can't un-hide a server-rendered `hidden` attribute for the no-JS view. For progressive enhancement, let the script set `hidden` (see `chat-replay.astro`).

Build note: `astro.config.mjs` sets `build.inlineStylesheets: 'always'`, so page CSS is inlined into the HTML (no render-blocking stylesheet request). Added in the homepage visual pass when a second small scoped stylesheet pushed Lighthouse mobile FCP from 0.8s to 1.2s.

Stack: Astro + MDX (`@astrojs/mdx`, blog posts only) + React (`@astrojs/react`, for shadcn's interactive components only) + Tailwind CSS v4 + shadcn/ui. Most components stay plain `.astro`; interactive pieces are plain Astro + a small vanilla script where possible (no hydration gap), and React islands are kept for shadcn's interactive components (e.g. `faq-accordion.tsx`).

---

## Animations

Story animations (an animation that acts out something the text says) use `src/components/article/story-animation.astro` with a scene component as its child. Rules: `role="img"` + an `aria-label` with the whole story, inner content `aria-hidden`; plays once when scrolled into view, 5s or less, never loops, a real "Replay animation" button; `prefers-reduced-motion: reduce` and no-JS show the final frame with no motion; no flashing; text ≥ 4.5:1 in light and dark. Details and the scene contract are in `.claude/components.md` ("Story animations"). No animation libraries.

---

## Docs to load by task

| Task                          | Read first                                         |
| ----------------------------- | -------------------------------------------------- |
| Adding or editing a component | `.claude/components.md`                            |
| Writing copy or page content  | `.claude/verbal-branding.md`                       |
| Styling, a11y, or layout work | `.claude/conventions.md`                           |
| Building a new page           | `.claude/components.md` + `.claude/conventions.md` |

---

## Astro documentation

- [Routing / pages / middleware](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Styling](https://docs.astro.build/en/guides/styling/)
