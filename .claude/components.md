# Components

## shadcn/ui

This project uses [shadcn/ui](https://ui.shadcn.com) on Tailwind CSS v4 + React (via `@astrojs/react`). Config lives in `components.json`.

- `src/components/ui/` — generated shadcn primitives (Button, Accordion, Separator, NavigationMenu). **Don't hand-edit these** — re-run `npx shadcn@latest add <component>` to update or add more, then re-apply the dark-mode fix below if `global.css` gets regenerated (see `.claude/conventions.md` → Dark mode).
- `src/components/` (top level) — site-specific `.astro`/`.tsx` compositions, some of which wrap a `ui/` primitive (see `ButtonLink.astro`, `SectionSpacer.astro`, `desktop-nav-menu.tsx` below). This is where page-facing components live; pages should generally import from here, not reach into `ui/` directly.
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge), used when merging shadcn variant classes with extra utility classes.
- `Accordion` and `NavigationMenu`-based components need client-side interactivity (open/close, hover-driven dropdowns); `Button` and `Separator` render as static HTML (no JS shipped) since nothing about them is interactive on this site.
- shadcn components are React (`.tsx`). Multiple React components can be composed directly inside an `.astro` template (e.g. `<Accordion client:visible><AccordionItem>...</AccordionItem></Accordion>`) as long as they all belong to the same framework — Astro renders that whole subtree as one island. Don't mix a `client:` directive's children across frameworks.

## Layout shell

`default-layout.astro` wraps every page. Optional `fullTitle` replaces the default `"{title} | Jade Allen Cook"` `<title>` text as-is; `showFooterCta` (default `true`) passes through to `Footer`'s `showCta`, turned off on pages with their own closing panel or contact form. `showRecruiterCta` (default `false`) passes through to `Navigation` and `Footer` and adds the "Book a Recruiter Call" button (nav, footer CTA block, footer Resources); no page turns it on right now (site audit PR 2, 2026-12-04): the refreshed `/software-engineering` shows the recruiter call through `navCta` and its own hero/closing buttons instead, with the footer CTA block off. Optional `navCta` (a `NavLink`) replaces the nav's highlighted top-right button (default `consultingCallNav`, "Free 15-min call" → the free-call Calendly). External hrefs open in a new tab automatically. It renders `<Navigation />` → `<main><slot /></main>` → `<Footer />`, sets `bg-background`/`text-foreground` from the shadcn theme. Theme tokens themselves live in `src/styles/global.css`, not in the layout. Never put page-specific styles here. Optional `ogType` (`'website'` default, `'article'` for blog posts) sets `og:type`. Optional `socialTitle` (link preview title; Messages drops a trailing site name, so it should make sense alone) and `imageAlt` (link preview alt text); `<slot name="head">` takes page-only tags such as JSON-LD. The layout itself emits the full metadata set on every page (Jade, 2026-12-04: metadata is a priority): `<title>`, meta description, `<link rel="canonical">` (always production, from `SITE_URL`) and `og:url` (absolute, no trailing slash except `/`; built from `Astro.site` like `og:image`. `site` in `astro.config.mjs` is the preview host on Vercel preview builds (`VERCEL_BRANCH_URL`, else `VERCEL_URL`), so a shared preview link shows its own share image. Use `Astro.site` for share image URLs, `canonicalUrl()` for canonical/schema `url`s), `og:site_name`, `og:title`/`og:description`, `og:image` + type/width/height/alt, `og:locale` (`en_US`), and `twitter:card` `summary_large_image` + `twitter:image:alt` when `image` is set; don't add a second canonical in a page's head slot. Every page should pass a 1200×630 share `image` and `imageAlt`; consulting pages' share images are rendered from `og/*.html` to `src/assets/og/*.jpg` (render command at the top of each source file; keep JPGs under 300 KB). Descriptions: 155 characters max, benefit-led, and the consulting offer is for small businesses anywhere (Jade is based in Oakland; don't frame it as Oakland-only). Umami analytics loads here on every page, limited to the live domains with `data-domains`. With no `image`, pages fall back to the homepage share card (`src/assets/og/home.jpg`, the hub card) and its alt; the fallback title/description are the hub's. **Structured data:** the layout prints one JSON-LD `@graph` on every page with the site-level `Person` (Jade, `sameAs` = the footer's Follow links) and `WebSite` from `src/lib/structured-data.ts`; pass page-specific nodes with the optional `schema` prop (one node or an array, no `@context`), and point at Jade with `{ '@id': personId }`. Use `canonicalUrl(Astro.url.pathname)` for any `url` (never `Astro.url.href`, which has a trailing slash). Only use facts already on the page. Optional `publishedTime`/`modifiedTime` print `article:published_time`/`article:modified_time`. For a visible FAQ, export its list from the component and pass `faqPage(Astro.url.pathname, faqs)` so the JSON-LD text can't drift from the page (/time-back does this).

## Components

### `Header.astro`
Page hero. Two-column on `lg:` and up (text left, image card right via `grid grid-cols-1 lg:grid-cols-2`); stacks to a single column (text, then image) below `lg`.

| Prop | Type | Description |
|---|---|---|
| `heading` | `string` | h1 text |
| `eyebrow` | `string` | Label that appears visually above the h1 |
| `image` | `ImageMetadata` (optional) | Image, rendered in a bordered/shadowed card in the right column |
| `imageAlt` | `string` (optional) | Alt text for the image; defaults to `""` (decorative) |
| `imageCaption` | `string` (optional) | Caption text under the photo, inside the card (e.g. `"Google Cloud 2019"` on the homepage) |

`<slot />` accepts body copy and CTAs — rendered in the left column, after the heading/eyebrow.

The left column is `flex flex-col`; DOM order is `h1`, `Eyebrow` (`order-[-1]`, so it renders first), then slot content — so visually: eyebrow → h1 → body copy → CTAs. The image (with its card and caption) lives entirely in the right grid column, not interleaved with the text.

---

### `Section.astro`
Content section. Auto-wires `aria-labelledby` so it can never be forgotten on new pages.

| Prop | Type | Description |
|---|---|---|
| `id` | `string` | Used for both `id` on the `<h2>` and `aria-labelledby` on `<section>` |
| `heading` | `string` | h2 text |
| `eyebrow` | `string` | Label that appears visually above the h2 |
| `image` | `ImageMetadata` (optional) | Image, floated right alongside the body copy |
| `imageAlt` | `string` (optional) | Alt text for the image; defaults to `""` (decorative) |
| `imageWidth` | `number` (optional) | Passed to `astro:assets` `Image`; default `900` |

`<slot />` accepts body copy.

DOM order (and screen-reader reading order): `h2` → `Eyebrow` → image → body copy. The image renders inside the same wrapping `<div>` as the slot content, placed *before* it, and floats right at `sm:` and up (`sm:float-right sm:ml-8 sm:w-[45%]`) — this is a deliberate CSS `float`, chosen specifically so paragraph text wraps tightly around the image and reflows to full width once it scrolls past the image's bottom edge (real magazine-style text wrap). `h2`/`Eyebrow` sit outside that wrapping div, so they always render full width, unaffected by the float.

**Trade-off, decided explicitly by the user:** an earlier version of this component put the image *last* in the DOM (after all body copy) so screen readers announced it last, and used `flex-row` instead of `float` to get it to still render top-aligned with the eyebrow. That approach could not produce real text-wrap: flex keeps two items in fixed-width columns for the section's full height, it can't let text reflow to full width partway down. True wrap-around requires a CSS float, and a float's vertical position is constrained by content that precedes it in the same flow — a float placed *after* the paragraphs it's meant to wrap can't rise above them. So getting the wrap effect required moving the image back to right after `Eyebrow`, ahead of the body copy, changing screen-reader order back to heading → eyebrow → image → paragraphs. If a future request wants the image announced last again, know that giving up real text-wrap is the necessary trade-off — the two are mutually exclusive with CSS alone.

The image renders in a bordered/shadowed card (`rounded-xl border border-border bg-card p-2 shadow-sm`, same visual language as `Header.astro`'s photo card). This site's source photos are all landscape ~4:3; letting one span the full section width (up to ~1200px on this full-width site) made it enormous, which is why it's width-capped at `sm:w-[45%]` instead. `imageWidth` (the `astro:assets` optimization width, not the display width) is `900` to give decent quality at that display size on retina screens without over-fetching.

---

### `Eyebrow.astro`
Muted label that renders visually above its sibling heading using `order-[-1]` on the flex container. Used internally by `Header` and `Section` — pass eyebrow text through those components, not directly.

`<slot />` accepts text (or a link if needed).

---

### `/software-engineering` components (`src/components/software-engineering/`)
Built in the December 2026 refresh (replaced `ExperienceAccordion.tsx` and the React `VideoPlayer`). All plain Astro + a small vanilla script, so there's no hydration gap for keyboard users, and all of them work without JS.

- `roles.ts`: the one source for roles (dates, employer, contract agency, location, highlights, stack, optional long `story` and `links`). Facts come from Jade's résumé (the public Google Doc behind "Download my résumé") and the old accordion copy. The enterprise AI assistant's company stays unnamed; Google is "ML data-labeling tools for Google Cloud". Newest first. Feeds the explorer, the skills section's "Used at" links (`roleById`) and the page's JSON-LD `alumniOf` (`organization`, omitted for the unnamed company).
- `experience-explorer.astro`: a timeline chart (vertical WAI-ARIA tabs; one row per role with a bar on a shared 2009 → 2026 axis) beside the chosen role's panel. Earlier/Later sit above the panel (aria-disabled at the ends, announce via a polite live region). Any `#role-<id>` link on the page selects that role and focuses its heading. Rows stack name/dates over the bar below `sm` and between `lg` and `xl`. Without JS: every role in order, full width. Don't reuse `data-play` inside it (the tutorial player owns that name).
- `a11y-check-demo.astro`: "How I check a page", four tabs (keyboard, screen reader, contrast, captions), each with a decorative mock and a "Show the fix" toggle (`aria-pressed`). Each check opens on "before". The "before" low-contrast sample is SVG text on purpose so it never fails a real contrast check.
- `tutorial-player.astro`: featured YouTube video plus a list. Without JS everything links to YouTube; with JS the list items become toggle buttons that swap the featured video (never auto-play) and Play swaps in a `youtube-nocookie.com` embed. Thumbnails: `vi_webp/<id>/maxresdefault.webp` for the featured one, `mqdefault.jpg` (16:9, no letterbox) in the list. View counts are typed by hand on the page.

---

### `ButtonLink.astro`
An `<a>` styled as a button, built on shadcn's `buttonVariants()` (from `src/components/ui/button`) applied to a plain anchor — not the `<Button>` component itself, since base-ui's `Button` takes a `render` prop for polymorphism rather than Radix's `asChild`, and a static link needs no interactivity anyway. Use for CTAs, not navigation.

| Prop | Type | Description |
|---|---|---|
| `href` | `string` | Destination URL |
| `external` | `boolean` (optional) | Adds `target="_blank" rel="noopener noreferrer"` |
| `isSecondary` | `boolean` (optional) | Renders the `outline` button variant instead of `default` |

`<slot />` accepts label text.

---

### `SectionSpacer.astro`
Thin wrapper around shadcn's `Separator` (`src/components/ui/separator`) with `my-8 opacity-50` applied. Renders a horizontal divider between page sections. No props, no slot.

---

### `YouTubeVideo.astro`
Click-to-load YouTube facade. Renders the video's thumbnail (`i.ytimg.com`, via `astro:assets` `Image` — domain allowlisted in `astro.config.mjs`) with a play button overlay; the real YouTube iframe is only created client-side on click. This avoids loading YouTube's iframe JS/CSS (a major Lighthouse performance cost) until the user actually wants to watch. Maintains 16:9 aspect ratio (`aspect-video`) and applies `rounded-lg`.

| Prop | Type | Description |
|---|---|---|
| `id` | `string` | YouTube video ID (not a full URL) |
| `title` | `string` | Accessible label — used as the button's `aria-label` and the iframe's `title` once loaded |

No slot — content is the facade/iframe itself.

---


### `LogoList.astro`
Each logo renders inside its own bordered/shadowed card (`rounded-xl border border-border bg-card p-6 shadow-sm`) in a plain responsive grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`). Logos use `dark:invert` (intended for black logos on white/transparent backgrounds).

| Prop | Type | Description |
|---|---|---|
| `logos` | `Array<{ name: string; src: ImageMetadata }>` | `name` is the visible label below the logo; `src` is the image import |

Logo `alt` is empty (`""`) because the company name is conveyed by the visible text below each image.

**No hover animation on the cards.** An earlier version added a hover lift + shadow + scale — visually nice on its own, but wrong here: these cards aren't links or buttons, so a lift/shadow affordance falsely implies they're clickable. Don't add hover motion back to purely-informational cards like this one; save interactive-looking hover states for things that are actually interactive.

Previously used a dynamic per-render column count (`--cols`, `--cols-md`, `--cols-sm` custom properties in a scoped `<style>` block) to keep N logos evenly spread across one row. Simplified to a plain static grid when the section was redesigned — a card grid doesn't need perfectly-justified columns the way a bare logo row did, so the extra math wasn't worth keeping.

No slot.

---

### `app-store-link.astro` (`AppStoreLink`)
"Download for iPhone" on a game's card (`GameCard` on `/games`, `ProjectCard` on `/projects`). Props: `id`, `name`, `place`. Renders nothing unless the game is in `src/lib/app-store.ts`. Add a game there only after Apple releases it.

### `game-card.astro` (`GameCard`)
Card for one game on `/games`, and one project on `/community`. Renders an `<li>`, so use it inside a `<ul>`.

| Prop | Type | Description |
|---|---|---|
| `id` | `string?` | Game id. Adds the App Store link (`app-store-link.astro`) once the game is in `src/lib/app-store.ts` |
| `name` | `string` | Game or project name, used for the h2 (which holds the card's main link) |
| `action` | `string?` | Verb on the decorative "Play →" affordance, default `Play`. `/community` uses `Visit` |
| `href` | `string` | The game's own domain. Its hostname is shown at the bottom of the card |
| `image` | `ImageMetadata` | 1200x630 share art, copied from the game's repo into `src/assets/games/` (or the project's into `src/assets/community/`) |
| `tag` | `string?` | Short label above the name ("Dice game"), eyebrow-style (`order-[-1]`, after the h2 in the DOM) |
| `compact` | `boolean?` | Phones only: one-row card (small art, name, "Play →"), no blurb or domain, so all four games fit above the fold. `/games` uses it |

`<slot />` accepts one or two sentences of plain text.

The whole card is one link (2026-12-04 rework, PR "games build offer"): the h2's `<a>` stretches over the card with `::after`, so screen readers hear one link named after the game instead of four identical "Play X" buttons. "Play →" is `aria-hidden`. Hover and `:has(a:focus-visible)` both lift the card, darken its border and zoom the art (`motion-safe` only). Links open in the same tab on purpose, since players come and go between games. The image `alt` is empty because the h2 names the game.

### `idea-to-game-walkthrough.tsx` (`IdeaToGameWalkthrough`)
React island on `/games` (`client:idle`): four real moments from Acey-Deucey's git history (the idea written down, first playable 36 minutes later, art and characters, live on its own site), each with real commit messages and a visual. Same WAI-ARIA tabs + Next/Back + live region pattern as `lantern-lane-demo.tsx`. Prop `images` = URLs from `getImage()` in `games.astro` (React can't use `<Image>`). Assets live in `src/assets/games/acey-deucey-story/`: `first-playable.jpg` is a screenshot of commit b9e8836 rebuilt as-is, `live-home.jpg` the live site on 2026-12-04, `cartoon-mike.png` cropped from the first. Every time and message is verbatim from `git log`; don't edit them into marketing copy.

### `games-commit-chart.astro` (`GamesCommitChart`)
Static small-multiples bar chart on `/games`: commits per day per game, Nov 28 to Dec 2, 2026, from each repo's `git log` (counts hardcoded, method in the file's comment). Single hue `--ui-accent`, shared linear scale, direct labels on non-zero days, chart `aria-hidden` with the same numbers in a real `<table>` inside "Show the numbers as a table".

---

### `faq-accordion.tsx` (`FaqAccordion`)
React island for the /time-back FAQ (questions authored in the file). **Gotcha:** composing `Accordion`/`AccordionItem`/`AccordionTrigger` directly in an `.astro` page fails the build with "Base UI error #9" (each React child renders as its own island, so `AccordionItem`'s context is missing). Put the whole accordion in one `.tsx` component instead.

---

### `time-back-calculator.tsx` (`TimeBackCalculator`)
React island on `/time-back` (2026-12-04 redesign after Jade said the two-inputs-plus-number-grid version felt "a little eh"). One `bg-card rounded-3xl` panel: inputs on the left (5 cols, sticky on desktop), live result on the right (7 cols); stacks on phones.

- **Layout (polish pass, 2026-12-04):** the panel is a flex column holding (1) an inner 12-col grid with the two columns and (2) the fine print. Keep the fine print OUT of the inner grid: the inputs column is `position: sticky`, and a sticky element can travel anywhere inside its containing block. When the fine print was a third row of the same grid, scrolling slid the inputs on top of it (Jade saw it at ~1250px). Sticky only applies at `lg` and a viewport at least 50rem tall, so the inputs are never cut off on short laptop screens.

- **Inputs:** each is a native `<input type="range">` (hours 1-40 step 1, rate $25-$300 step 5; defaults 10 and 75) paired with a big typeable number field. Typed entry still accepts the old full range (0-80 hours, $0-$2,000); past the slider's end the thumb just sits at the end. The `<label>` points at the slider; the number field reuses it via `aria-labelledby`. Sliders get `aria-valuetext` ("10 hours a week", "$75 an hour"). Invalid typed values get `aria-invalid` + an error that says which last valid value the estimate is still using. Slider track/thumb styles are the `.range-slider` class in `global.css` (vendor pseudo-elements; 44px tall hit area; `--fill` set inline); `--calc-accent` is the brand blue, a lighter blue in dark mode so the thumb and chart line keep 3:1+.
- **Result:** headline "Pays for itself in month N." (first month 1-12 where the year's value / 12 x N >= $4,500 + $850 x N; otherwise "Doesn't pay for itself in year one" with the month it would at that pace, or "by this estimate" if the monthly value never beats $850), the four original numbers as tiles, a 12-month cumulative chart (solid blue area = time back, dashed line = Standard plan, dotted marker at the break-even month), a legend with both month-12 totals as text, and the original "Compared with the Standard plan" box. Chart is SVG (`preserveAspectRatio="none"` + `non-scaling-stroke`) with HTML labels overlaid so text stays full size on phones; the plot is `role="img"` with a summary `aria-label`.
- **Math unchanged:** `AUTOMATED_SHARE = 0.5`, `WEEKS_PER_MONTH = 4.33`, 52 weeks a year, Standard $4,500 + 12 x $850 (formula from second-brain `consulting-pricing-research.md` section 4). The chart spreads the year's value evenly over 12 months so month 12 equals "Worth a year" (a caption says so). Fine-print list is unchanged.
- **Motion and announcements:** displayed numbers tween ~220ms (instant with `prefers-reduced-motion`). One sr-only polite live region reads a single summary sentence (or the error) 500ms after input settles; nothing on load. The server render is the default state, so without JS the page still shows the full default estimate.

---

### `lantern-lane-demo.tsx` (`LanternLaneDemo`)
React island on `/time-back`: a scripted 4-step walkthrough (new lead, drafted reply, showing times offered, listing description with a fair housing check) for the fictional "Lantern Lane Homes" (agent Maya Torres, lead Sam, all fictional). Hardcoded content only: no AI calls, no network. Shows a "You approve before anything sends" badge and a "Draft: waiting for Maya to approve" status on each draft.

Step cards are a WAI-ARIA APG **tabs** widget (polish pass 2026-12-04, Jade asked for them to be clickable): `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`, roving tabindex, Left/Right (wrapping) and Home/End, automatic activation. All 4 panels render; inactive ones get `hidden`. Selected = filled number circle + 2px `--ui-accent` border + bold; earlier steps show a check (plus sr-only ", done"). Phones: a horizontal scroll-snap strip that bleeds to the card edges (selected tab is scrolled into view with `scrollTo`, never `scrollIntoView`, so the page doesn't jump); `md`: 2x2 grid; `lg`: 4 columns. Tab changes don't use the live region (the tab's name is read); Back/Next still do.

A11y decisions: Next/Back are never `disabled` (that drops focus to `<body>`); Back uses `aria-disabled` on step 1 and Next becomes "Start over" on the last step. Next/Back keep focus on the button and announce "Step N of 4: title. summary" through a polite live region. "Start over" moves focus to the step `h3` (`tabIndex={-1}`) and skips the live announcement so it isn't read twice. Progress is an `<ol>` with `aria-current="step"` (and bold + border, not color alone). The step fade uses `motion-safe:animate-in motion-safe:fade-in` from `tw-animate-css`, so reduced-motion users get an instant swap.

---

### `article-layout.astro` (blog posts)
Shared layout for long-form posts, used by `src/pages/blog/[...slug].astro`. Props: `title` (the h1 and `<title>`), `description` (meta + OG), optional `pubDate` (renders a `<time>` under the h1 only if set; the date the post went live) and `updatedDate` (set on a real revision), optional `image` + `imageAlt` (link preview; set in the post's frontmatter, e.g. `image: ../../assets/og/<slug>.jpg`, rendered from `og/<slug>.html`). Wraps `default-layout` with `ogType="article"` (canonical comes from the default layout), the consulting nav button ("Free 15-min call"), footer CTA and recruiter button off. It builds the post's `BlogPosting` JSON-LD (headline, description, image, author → Person, datePublished, dateModified = `updatedDate ?? pubDate`) and passes the dates to `article:published_time`/`modified_time`.

Content-first: one centered `<article>` column at `max-w-[68ch]` and `text-lg leading-relaxed` (about 70 characters a line), so it reads like a plain document. Markdown output can't take classes, so heading/list/strong styles are arbitrary variants on the body wrapper (`[&_h2]:...`); the first paragraph is styled as a standfirst (`text-xl`). Inline links inherit `<main>`'s underline rule. To add a post: drop a `.md` file in `src/content/blog/` with `title` and `description` frontmatter; don't put an `# h1` in the body (the layout renders it). No images/screenshots yet; when they come, use `astro:assets` or markdown images with real alt text.

---

### Pages overview

- `index.astro` — homepage, a hub about Jade as a person (Jade, 2026-12-05). Sections: hero (headline, CTAs "What I build" → /software and "What I film" → /video, Umami `home-hero-*`), an "On this page" jump nav (Who I am · Software · Video · Projects · Get in touch), `#who-i-am`, `#what-i-do` (two cards, Software and Video, each with its anchor `#software` / `#video` and a link to its hub; reworked 2026-12-08), `#projects` (all games and community tools, the "Just for fun" cards for Yogi FM and gdoc.js, and "See all projects"; restored by Jade 2026-12-08), `#get-in-touch` (free call, email, social pills, contact form). The "Ways to work together" cards and the career panel were removed 2026-12-08 (the blog section too, Jade: "remove the blog from the homepage"; Blog stays in the top nav): the hubs do the first job, and the career panel now lives on /software. Every fact comes from another page. JSON-LD: a WebPage about the Person. Share image `og/home.html` (re-rendered 2026-12-08: selfie, "Practical ideas, made beautiful.", subline, "Software Engineer & Content Creator"; also the layout's fallback card). Umami `home-*`.
- `time-back.astro` — (layout matches the homepage since the 2026-12-04 polish pass: same hero grid, `sectionClass`/`h2Class`/`panelClass` blocks, no `Section`/`SectionSpacer`. Plans are pricing cards aligned with CSS subgrid (`lg:grid-rows-subgrid lg:row-span-5`) so prices, lists and the "Start with a free call" buttons line up; Standard gets an accent border only, no "most popular" claims. How it works is a connected timeline: vertical below `lg`, horizontal at `lg`.) Shows how the consulting offer works and what it's worth. Sections: hero ("Get hours back every week."), `#calculator` (`TimeBackCalculator`), `#see-it-work` (`LanternLaneDemo`), `#plans` (Starter $1,950 + $350/mo, Standard $4,500 + $850/mo, Office $9,500 + $1,800/mo, approved 2026-12-03; fixed price set after the free call; 3-month minimum then cancel anytime), `#how-it-works`, `#guardrails`, `#book-a-call`. The pilot founding rate is deliberately not shown. `#book-a-call` uses the `consultingCall` button. Linked from the homepage hero's "See how it works" button and the nav's Services group ("Get Hours Back: How It Works"). Footer CTA block and recruiter nav button are off. Since 2026-12-05 it also holds everything from the old consulting homepage: Sound familiar (StoryAnimation + LeadAtDinnerScene), by business type (AssistantNotification cards), How it works (`home/how-it-works-steps.astro`, replacing the static timeline; step copy is this page's), Why me, the FAQ (`FaqAccordion`, `faqPage()` JSON-LD next to the Service node) and the FormSubmit contact form at `#contact` (constants `formAction`/`thanksUrl` at the top; hidden `_subject`, `_template=table`, `_captcha=false`, `_next`, `_honey`; fields `name`, `email`, `business_type`, `week`) with the free-call button and phone number below it.
- `ai-for-dev-teams.astro` — (DRAFT, 2026-12-04) the second offer: AI agent workflows for software teams. Source: second-brain `offer-ai-workflows-for-software-teams.md` (outline, safe claims, claims to avoid) plus Jade's 2026-12-04 additions (chat bots, persistent context docs, MCP servers, idea-in-chat → draft PR). Sections: hero (static chat → PR mock, `role="img"`), "On this page" jump links, stat strip (Faros, LeadDev, Sonar, each with a source link), `#follow-an-idea` (`IdeaToPrFlow`), `#workflows` (`WorkflowMenu`), `#hours-back` (`HoursBackCalculator`), `#proof` (Jade's quote, proof counts with an as-of date, background), `#pilot` (timeline + price card), `#guardrails`, `#faq` (native `<details>`), `#book-a-call` (`consultingCall`). **Pending decisions live in one block of constants at the top of the page** (`PILOT_NAME`, `PILOT_PRICE`, `FOUNDING_PRICE`, `FOUNDING_SPOTS`; set a price to `null` to hide it). Proof counts (`proof`, `PROOF_AS_OF`) are updated by hand. Wording rules: "built ML data-labeling tools for Google Cloud" (never "AI infrastructure at Google"); the enterprise AI assistant stays unnamed; no team-level % gains until a pilot measures them. Linked from the nav's Software dropdown. Share image: `og/ai-for-dev-teams.html`.
- `ai-for-dev-teams/real-example.astro` — (2026-12-04) proof piece for the dev-teams offer. Breadcrumb back to `/ai-for-dev-teams`, hero (the #82 hook in one line, then the two parts: the real afternoon + what an assistant like this handles in a day) with 4 real figures (17 min, 85 min, < 4 min, 0 merges by the assistant), `#replay` (`ChatReplay`, opener = the 3-step PR #82 hook), `#what-this-shows`, `#a-day` (`DayTimeline`, "A day with an AI assistant", labeled "Examples from the setups I build"), `#setup` (5 practices + toolkit cards from `TOOLS`), `#with-a-team` (labeled "Examples, not real pull requests", no links), `#book-a-call` (`devTeamsCall`). JSON-LD: `Article` (citation = the 3 PRs) + `breadcrumbList()`. Share image `og/real-example.html`. Linked from `/ai-for-dev-teams` under the diagram and in `#proof`. Umami `realex-*`.
- `blog/index.astro` + `blog/[...slug].astro` — the blog (content collection `blog`, `src/content.config.ts`). First post: `/blog/ai-assistant-for-real-estate-agents` (copy verbatim from second-brain `content-article-real-estate-assistant.md`, screenshot placeholders dropped until real screenshots exist). Linked from the homepage's Real estate card (optional `article` field on `businessTypes`, link text = post title). `/blog` is a top-level nav link (`blogLink` in `nav-links.ts`, next to About on desktop and in the phone menu, and in the footer's Other work). Second post: `/blog/menu-fix-live-in-17-minutes` (the PR #82 menu story in Jade's voice, the AI Engineer arc and the #76 miss, linking to `/ai-for-dev-teams/real-example`; reuses `og/real-example`'s image; `seoTitle` keeps the `<title>` at 60 characters while the h1 stays long). Optional `seoTitle` frontmatter feeds the article layout's `<title>`; the BlogPosting `headline` stays the h1. Third post (draft PR, 2026-12-04): `/blog/gptbot-crawled-my-free-side-project` (copy from second-brain `content-article-gptbot-crawl.md`; has `Tk` placeholders until the 24-hour numbers are in; `pubDate` set so it sorts first). Second article in the small-business series (2026-12-14): `/blog/ai-assistant-for-accounting-firms`, linked from /time-back's Accounting card; `/blog` uses its share image.
- `thanks.astro` — `/thanks`, where FormSubmit sends people after the /time-back contact form. One `Header` ("Thanks." + "I'll reply personally within one business day."), a link back to /time-back and one home; `noindex`. Share image: `og/time-back.jpg`.
- `content-creation-for-startups.astro` — service page for startups hiring Jade to make videos for or about their product (redone 2026-12-05, same building blocks as /brand-partnerships). Sections: hero (h1 "Product videos made by someone who’s shipped code.", free 30-minute chat + See the work, client-shoot photo), `#why` (who it's for, the Diib tutorials as proof), `#services` (walkthroughs and explainers, honest reviews on Jade's channel, founder and team stories, short clips), `#work` (4 link-out YouTube cards, no embeds, plus a "People are watching" numbers card linking the media kit), `#how-it-works` (4 static steps: chat, questions first, shoot about two weeks later, edited videos about two weeks after; from Jade's own video pZBSGKYQQ5Y), `#faq` (native `<details>`, FAQPage JSON-LD from the same strings), `#contact` panel. No prices: quote after the chat. Numbers are shared with /brand-partnerships (update together). Nav CTA via `navCta`, footer CTA block off. JSON-LD: WebPage, Service, breadcrumb, FAQPage. Share image `og/content-creation-for-startups.html`. Umami `startup-*`.
- `content-for-small-businesses.astro` — (2026-12-07) educational video service for small business owners (shops, cafes, florists, detailers). Same building blocks as /content-creation-for-startups. Sections: hero (hook "Your customers scroll past ads...", free 30-minute call via `primaryCtas.contentShoot`, client-shoot photo), `#why` (pitch video pZBSGKYQQ5Y via `YouTubeVideo`), `#what-works` (4 link-out cards of Jade's own videos with "Why it worked", plus a "What doesn't work" list), `#client-work` (2015 reel via `YouTubeVideo`, a link to his filmmaking story video, a wide featured card for the Albany video Jade shot for East Bay Area Living (a real estate agent's channel), then 6 client cards from his public playlist, "See more client videos"), `#how-it-works` (Week 0 questions, Week 1 shoot + B-roll, Week 2 edit and deliver, then a "repeats every month" block: confidence, smoother, growing B-roll library), `#on-camera` (real on-set quotes from the pitch video), `#styles`, `#pricing` panel ($100/hour, 5-hour minimum, 2 + 3 hours, no-risk guarantee), `#example` (`small-business-content/flower-shop-month.astro`: a neighborhood flower shop, labeled made up; WAI-ARIA week tabs with arrow keys, Month 1/3/6 `aria-pressed` buttons that change the on-camera line, the B-roll library chips (4/12/24) and the edit style, "Repeat" button back to Week 0; no-JS shows the steps stacked and Month 1; never add results or quotes), `#faq` (native `<details>` + FAQPage JSON-LD), `#contact` panel. Sources at the top of the file. Share image `og/content-for-small-businesses.html`. Umami `sbcontent-*`.
- `games.astro` — landing page for the menu links inside Jade's games. Games come first, with no hero image, so they're reachable right away on a phone; the pitch follows. It's for non-technical people with an idea, so talk to the visitor ("you bring the idea") in plain words, not job titles or tech terms. The goal is "Jade can build my idea." Its main CTA emails the Contact address from `nav-links.ts`. Don't pitch accessibility on this page. Linked from the footer's Pages column and the nav's Projects group (with `/community`), not the Services group. When a game's share art changes, recopy it into `src/assets/games/` and re-render `share.jpg`, the page's own link preview image (source and command in `og/games.html`). When adding a game, add its card, its entry in the structured data list, and a place in the share image.
- `software-engineering.astro` — the résumé/portfolio page for recruiters and engineering leads, and the only page with the recruiter call (nav button via `navCta`, hero and closing section; the footer CTA block is off). Refreshed December 2026 to the /ai-for-dev-teams standard: hero (one-line value statement, recruiter call + résumé PDF download, Google Cloud photo), proof strip, logo row, "On this page" jump links, `#experience` (`ExperienceExplorer`), `#skills` (cards with a proof sentence and "Used at" links into the explorer), `#accessibility` (why it matters + `A11yCheckDemo`), `#teaching` (`TutorialPlayer`), "Before the résumé" (a short origin card linking to `/about#story` instead of repeating the life story, plus the "Passion taught me the code" card), `#get-in-touch` (recruiter call, résumé, and the free 15-minute call for consulting). Share image `og/software-engineering.html`. JSON-LD: `ProfilePage` + Person details (`jobTitle`, `knowsAbout`, `alumniOf`) + `breadcrumbList()`. Umami events `se-*` (documentation/analytics-events.md). Testimonials stay out until there are real, user-supplied quotes.

- `about.astro` — `/about` (2026-12-04, content from second-brain `content-about-page.md` plus Jade's answer blocks). Same layout blocks as `/time-back`. Sections: hero (Joshua Tree desert selfie, quick facts `<dl>`, free-call + "Read my story" buttons), an "On this page" jump nav, `#story` (`StoryTimeline`), `#what-i-care-about` (6 value cards), `#outside-work` (interests list + photo grid), `#find-me` (the footer's Follow links as icon cards, Phosphor icons from `@phosphor-icons/react/dist/ssr` rendered at build time, no JS), `#lets-talk` (`consultingCall`). JSON-LD: `profilePage()` (ProfilePage + AboutPage, plus about-only Person facts merged by @id). Umami events in `documentation/analytics-events.md`. Left out on purpose: partner's name, birthday, phone number. Values language only, never party politics. Okta is never named ("a major enterprise software company").

---

### `src/components/about/`
- `story-timeline.astro` (`StoryTimeline`): 8 chapters, Michigan → Utah → San Jose → West Oakland. Same WAI-ARIA tabs + Back/Next + live region pattern as `home/how-it-works-steps.astro`, plain Astro + vanilla script. Place bands above the dots (decorative) highlight the current place; a road line fills up to the current chapter (transition only with motion allowed). Without JS: every chapter in order with headings. Chapter data (copy, years, visuals) lives at the top of the file; job years come from Jade's résumé.
- `outside-photos.ts`: the Outside work photo list. Adding a photo is one line (`{ file, alt, caption }`, `file` relative to `src/assets/`); a bad path fails the build. The first photo is wide; a lone photo on the last row goes wide too.

---

### `navigation.astro` + `nav-links.ts` + `desktop-nav-menu.tsx` + `mobile-nav-accordion.tsx`
Full-bleed nav bar (`border-b`, spans the viewport) with an inner `max-w-7xl` container shared with `<main>` and `<footer>`. Contains the name (links to `/`), four dropdown groups, and the two primary CTA `ButtonLink`s.

- **`nav-links.ts`** — the single source of truth for:
  - `contactGroup` / `connectGroup` / `linkGroups` — Contact and Connect were removed from the top nav (Jade, 2026-12-08, they overlapped); they stay here for the footer (Contact + Follow columns), pages and the Person schema, which look groups up in `linkGroups`. The top nav is Services, Projects, About, Blog + the call button.
  - `primaryNavLinks` — the top nav: Software → `/software` and Video → `/video` (each has `children`, its dropdown pages: Software = Software Engineering, AI Workflows for Dev Teams, See a Real Example, Get Hours Back; Video = Content for Small Businesses, Product Videos for Startups, Brand Partnerships; labels only, one per line, Jade 2026-12-08), then plain links Projects, About, Blog. Shared by the desktop and mobile nav components. `contactGroup` / `connectGroup` (phone, email, socials) are not in the nav; the footer and pages read them via `linkGroups`. An item's optional `umamiEvent` is passed through as `data-umami-event` (+ `data-umami-event-place`).
  - `primaryCtas` — the two audience-specific booking CTAs: `primaryCtas.contentShoot` ("Book a Content Shoot," for small businesses booking a content-creation shoot) and `primaryCtas.recruiterCall` ("Book a Recruiter Call," for tech recruiters/companies hiring). Both are Calendly links, both external. `contentShoot` renders as the default (solid) button variant, `recruiterCall` as `isSecondary` (outline) — used together everywhere a CTA pair appears: nav (desktop + mobile), `Header.astro`'s hero, and the footer's top CTA block.
  - `consultingCall` — "Book a free 15-minute call" (Calendly `free-15-minute-call-get-time-back`), the site's main CTA: the homepage's "Let's talk." panel, `/time-back`'s `#contact` panel, the footer CTA block and Resources. `consultingCallNav` is the same link with the short "Free 15-min call" label, the nav's default top-right button.
  - `primaryCtas.contentShoot` is now only used by /content-creation-for-startups ("Book a free 30-minute chat": nav, hero and closing panel); `primaryCtas.recruiterCall` only on /software-engineering.
  - `aboutLink` — `/about`. A plain top-level "About" link after the dropdowns (`navigationMenuTriggerStyle()` on desktop, a row after the accordion on mobile) and "About me" at the top of the footer's Contact column.
  - `resumeLink` — the "Download My Resume" Google Doc link, no longer part of the primary CTA pair; it now only appears in the footer's Resources column (see below).
  
  These three exports are the shared source for every CTA across the site — editing `nav-links.ts` updates nav, hero, and footer simultaneously; don't hardcode Calendly/resume URLs a second time anywhere.
- **Desktop (`lg:` and up):** `<DesktopNavMenu client:load />` — a shadcn `NavigationMenu`. Items with `children` (Software, Video) are a whole-button `NavigationMenuTrigger` (hover or click opens); the dropdown starts with "All software →" / "All video →" linking to the hub, then one label per line. Jade (2026-12-08) rejected a split link + chevron as confusing. Other items are plain links.
- **Below `lg`:** the dropdown groups and buttons collapse into a hamburger-triggered panel (`#nav-mobile-panel`), toggled by inline `<script>` (no React needed just to show/hide a panel). Inside that panel, `<MobileNavAccordion client:load />` renders the same `primaryNavLinks` as stacked rows. Software and Video are one toggle `<button aria-expanded aria-controls>` each that reveals "All software/video →" plus their child links (one open at a time); Projects, About and Blog are plain rows.
- **Gotcha:** the hamburger↔close icon swap toggles Tailwind's `hidden` *class*, not the native `hidden` *attribute*. Tailwind's Preflight sets `svg { display: block }` in its `base` layer, and CSS cascade layers make that beat the browser's native `[hidden] { display: none }` UA rule regardless of selector specificity — so `svg.hidden = true` silently does nothing visually. The `hidden` attribute is fine on plain `<div>`s (no Preflight override there), just not on `<svg>`/`<img>`/other elements Preflight resets.

### `footer.astro`
Full-bleed section with an inner `max-w-7xl` container matching nav/main, in three stacked parts separated by shadcn `Separator`s:

1. **CTA block** — headline ("Good work starts with a conversation."), a subtext paragraph, the `consultingCall` button, plus the `primaryCtas.recruiterCall` outline button when `showRecruiterCta` is on (currently no page). Mirrors a typical marketing-site footer CTA (see the shadcnblocks.com reference this was modeled on).
2. **Link columns** (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) — **Other work** (Software, Video, Projects, Blog: hubs only, trimmed 2026-12-08 by Jade, "too many links"; the nav dropdowns reach each service page), **Resources** (Download My Resume, the free 15-minute call, and the recruiter call only when `showRecruiterCta` is on; opened in a new tab), **Contact** (phone, email), and **Follow** (the 9 social links) — the latter two pulled from `nav-links.ts`'s `Contact` and `Connect` groups, not duplicated here.
3. **Bottom bar** — just the copyright line ("© year Jade Allen Cook · Oakland, CA · Software engineer & content creator", from `FOOTER_TITLE` in `src/lib/positioning.ts`).

`showCta` prop (default `true`) hides the CTA block and its separator.

`nav-links.ts` (see `navigation.astro` above) is the shared source for Contact, Connect, and the CTA links — editing that file updates the nav dropdowns, the nav/hero/footer CTA buttons, and the footer's Resources column simultaneously. Only `Pages` is footer-specific, since the nav's equivalent ("Services") intentionally excludes "Home" and "Games." The Resources column exists so the resume and both Calendly links stay reachable somewhere even though they're no longer both featured as top-level primary buttons everywhere (previously "Book a Call" + "Download My Resume" filled that role; now the primary pair is audience-specific and resume moved down to a secondary/reference link).

---

## Small-business components (`src/components/home/`)

Added in the homepage catch-up pass (2026-12-04, Jade: "the homepage has some catching up to do"); since 2026-12-05 they're used on /time-back (the folder name is historical). `hero-portrait.astro` and `time-back-teaser.astro` were removed when the homepage became the hub (git history has them). All plain Astro plus small vanilla `<script>`s, no React: the controls work the moment the bundled script runs, so there's no `client:visible`/`client:idle` hydration gap for keyboard users, and the homepage ships no new island JS.

- `assistant-notification.astro` (`icon`: chat | calendar | doc | mail | shield, `label`, `title`, `small?`): one "from your assistant" notification card, the motif from `og/home.html`. Decorative: callers wrap it in `aria-hidden`. Used on /time-back's business-type cards.
- `how-it-works-steps.astro`: the 4 steps as WAI-ARIA tabs (same look as `idea-to-game-walkthrough.tsx`: number circle, check when done, `--ui-accent` selected border) with Back/Next, a polite live region on Back/Next only, and a decorative visual per step (call card, setup checklist, training video mock, monthly support log + "automations as you grow" bars). Step copy is /time-back's (moved from that page's static timeline 2026-12-05). Progressive enhancement: an inline script marks the root `data-enhanced` during parse; without JS every step renders in order as h3 + text with no tabs. From `md` up all panels share one grid cell (inactive = `visibility:hidden` + `inert`) so the buttons never jump; on phones inactive panels are `display:none`. Narrow-width rules (Jade, PR #76 round 2, checked 320 to 1440): the nav row is a 3-column grid (`minmax(0,1fr) auto minmax(0,1fr)`) so Back and Next are equal width (max 7rem) and the "N of 4" counter is always shown and centered; under 360px the last step's button says "Restart" ("Start over" doesn't fit), via two spans, one `display:none`, so the name is one label. Back has a `border-muted-foreground` outline (≥3:1 against the section). Tab labels are `min-w-0 flex-1 wrap-break-word` and step 1's tab says "Free call"; number circles hide under 384px. The call card is a `@container`: under 15rem the title drops below the icon and 15:00 pill; "15‑minute" uses a non-breaking hyphen (U+2011).

`src/lib/time-back-math.ts` holds the calculator constants (automated share 0.5, 4.33 weeks/month, 52 weeks/year, Standard $4,500 + $850/mo, defaults 10 h and $75, hours slider 1-40) and `valueYear(hours, rate)`. `time-back-calculator.tsx` imports from it; change the math there, never in a copy.

/time-back's "Sound familiar?" also reuses `StoryAnimation` + `LeadAtDinnerScene` from the article, with the article's own label and caption.

---

## Dev-teams components (`src/components/dev-teams/`)

Plain Astro plus small vanilla `<script>`s (no React, no hydration gap), each with progressive enhancement: an inline script marks the root `data-enhanced` during parse; without JS the content renders in full and the controls stay hidden.

- `idea-to-pr-flow.astro` (`IdeaToPrFlow`): the "Follow an idea to a pull request" centerpiece. 4 steps (chat message → agents in parallel → draft PR with screenshots/preview → approval on a phone) as WAI-ARIA tabs, same pattern as `home/how-it-works-steps.astro` (roving tabindex, arrows/Home/End, Back is `aria-disabled` on step 1, Next becomes "Start over" and focuses step 1's heading, polite live region on Back/Next only). Adds a **Replay** button that replays the current step's animation; it's hidden under reduced motion. Each step's visual (decorative, `aria-hidden`) animates once when shown (≤ 3s, `[data-play]` + CSS keyframes, only under `prefers-reduced-motion: no-preference`); step 1 waits paused on its first frame (`data-waiting`) until the diagram is 40% in view. Reveals use clip-path/transform/scale, never opacity, so text never fails contrast mid-animation. No-JS and reduced motion show the final frame; without JS the steps render in order, each headed "Step N of 4".
- `chat-replay.astro` (`ChatReplay`): the `/ai-for-dev-teams/real-example` centerpiece. Discord-style bubbles (Jade / "Jade's AI assistant" with an "AI" tag / GitHub event rows) that fill in step by step, a 7-stage track (Idea → Decision → Spec → Draft PR → Review → Merged → Live, `aria-current="step"`), and a "Behind the scenes" rail per step with real PR/commit links and "Tools in this step" chips. Controls: Back (`aria-disabled` on step 1), Auto-play (off by default, `aria-pressed`, 8s per step, stops on Back/Next and at the end), Next ("Start over" on the last step, focuses step 1's heading). The chat window is a fixed-height, focusable `role="region"` that scrolls the newest step to the top (instant under reduced motion); new messages slide in with transform/clip-path only under `no-preference`. A polite live region reads the step (time, stage, title, messages) after a click, never on load. Without JS every step renders as an ordered list with its own inline notes and tools; the track, rail and buttons stay hidden. The script sets `hidden` (Preflight's `[hidden]` is `!important`) and `data-ready`; until then only step 1 shows. Umami `realex-replay-*`, `realex-pr-link`.
- `day-timeline.astro` (`DayTimeline`): "A day with an AI assistant" on `/ai-for-dev-teams/real-example`. 13 example cards, morning to evening, in the chat-replay bubble style ("AI assistant", replies from "You"), each with a time and the tools it used (Discord, Gmail, Google Calendar, Apple Reminders, Calendly, GitHub, App Store Connect, Google Sheets/Docs, Obsidian). **It's the service, not a log of Jade's assistant** (Jade, 2026-12-04): the eyebrow says "Examples from the setups I build", the intro says times and names (Dana, Sam) are made up, present tense, no "planned"/"coming soon" tags, and a callout says nothing is sent, booked, shipped or merged without a person's OK. Keep it separate from the replay, which stays strictly real. Filter by area (All · Leads and email · Calendar and to-dos · Code and shipping · Notes and reports) as `aria-pressed` buttons with a polite "Showing N of M" after a click; without JS all cards show and the filter is hidden. No motion. Umami `realex-day-filter`.
- `real-example-story.ts`: the story data (`steps`, `STAGES`, `TOOLS` with how each tool is used). Sources are listed at the top. Quotes may be trimmed but times, numbers and PRs must stay true; never name the employer, clients, private repos or channel IDs. `SHOW_NAV_OPENER` toggles the PR #82 opener.
- `workflow-menu.astro` (`WorkflowMenu`): the 13 workflow cards (problem / what you get / what we measure) with a filter (All · Chat and context · Review and quality · Ops and docs) as `aria-pressed` toggle buttons and a polite "Showing N workflows" announcement after a click. The first card ("Idea to pull request") is featured: spans 2 columns, accent border, a 4-step mini flow. Cards aren't links and don't look clickable.
- `hours-back-calculator.astro` (`HoursBackCalculator`): 6 range sliders → hours back a month, engineer-weeks a year and yearly value (rounded to $100), a decorative stacked bar + a text list by source (review, context and triage, onboarding, release notes), an optional payback line (`pilotPrice` prop, passed from the page's `PILOT_PRICE`; null hides it) and the assumptions in a `<details>`. Math in `src/lib/dev-team-time-math.ts` (conservative: 20% review cut, 15 min/engineer/week, 2 days per new hire, 45 of 60 min per release; reuses `WEEKS_PER_MONTH` from `time-back-math.ts`), run at build time too so the default result is in the HTML. The live region speaks 700ms after a slider settles, never on load.

---

## Article components (`src/components/article/`)

Added for the real estate article layout pass (PR #58, 2026-12-04), after Jade called the plain markdown version "a GIANT wall of text". Use them from `.mdx` posts in `src/content/blog/`. Rules: the words stay real text in document order (reads fine with CSS off), every list keeps `<ol>`/`<ul>` semantics with `role="list"` (the article layout's markdown list styles skip `role="list"` lists), and decorative chrome is `aria-hidden`.

- `article-toc.astro` (`ArticleToc`): `<nav aria-label="In this article">` with the post's h2s. In MDX: `<ArticleToc headings={props.headings} />` (`[...slug].astro` passes `headings` from `render()`). A box under the intro below `xl`; at `xl` (1280px+) it sits in the left margin and sticks. A small script sets `aria-current="location"` on the section you're reading.
- `timeline.astro` + `timeline-item.astro`: vertical timeline (`<ol>`). Each item starts with an h3 whose time is wrapped in a span: `### <span>Tuesday, 9:04 pm:</span> a lead comes in`; the span shows as a muted label above the rest. Pass `last` to the final item to end the rail.
- `mock-figure.astro` (`MockFigure caption="..."`): `<figure>` for made-up UI mocks; the figcaption always starts with "Example:". Inside: `email-draft-mock.astro` (`to`, `subject`, body `<p>`s in the slot; uses `fake-link.astro` for link-looking text that isn't a link), `text-alert-mock.astro`, `calendar-mock.astro`, `listing-versions-mock.astro` (placeholder lines, no invented listing copy). `draft-badge.astro` is the "Draft · waiting for your OK" pill. Mock text must match the article and invent no client data.
- `time-saved-chart.astro`: before/after bar chart in plain HTML/CSS, `groups` of `{ title, rows: [{ label, minutes, value, after? }] }` plus a visible `caption`. Every value is visible text, bars are `aria-hidden`.
- `not-list.astro` + `not-item.astro` (`lead`): "what it doesn't do" cards with an ✕ icon.
- `numbered-steps.astro` + `numbered-step.astro` (`n`, `lead`): numbered circles, same look as the homepage "How it works".
- `part-cards.astro` + `part-card.astro` (`n`, `lead`): two or three parallel parts side by side.
- `callout.astro`: accent-bordered highlight for one key sentence.
- `prompt-list.astro` (`prompts`): example requests as chat bubbles.
- `who-to-call-mock.astro` (`people: { name, reason, icon? }[]`, `day = 'Monday'`, `title = 'Who to call this week'`, `chip = 'Draft ready'`, `footnote?`): ranked "who to call" list mock for the proactive section (2026-12-04). Wrap in `MockFigure`. `<ol>` rows: decorative rank circle (#1 filled), name, reason with an optional icon (`signin`, `mail`, `home`, `clock`), and a `DraftBadge` chip (moves under the text below `sm`). Invent no client data: made-up first names only.
- `move-cards.astro` + `move-card.astro` (`icon`: `quiet` | `home` | `signin` | `list`, `title`, `description`, `headingLevel = 3`): 2×2 grid (1 column on phones) of parallel "moves", each a card with an icon, a real heading (sized with `!` modifiers so the article's `[&_h3]` rules don't override it), a one-line description and a tiny example in the slot, bottom-aligned.
- `mini-mock.astro` (`label`, `draft = true`): tiny example `<figure>` for inside a `MoveCard`; its figcaption is the header ("Example: <label>") plus a decorative amber draft dot. Body `<p>`s in the slot.

Added for the GPTBot article (`gptbot-crawled-my-free-side-project.mdx`, 2026-12-04):

- `screenshot-figure.astro` (`images: { src, alt, name? }[]`, `caption`, `maxWidth?`): real screenshots in a card, figcaption "Screenshot: ..." plus a "Full size" link per image (new tab; the sr-only text names the image). Screenshots live in `src/assets/blog/<post>/`: crop to the relevant panel (split wide dashboards into one panel per image so text stays readable in the 68ch column), blur anything private, export with sharp (metadata stripped).
- `bot-requests-chart.astro` (`rows: { name, requests, value, note?, highlight? }[]`, `title`, `caption`, `stat?`, `statLabel?`): horizontal bar chart built as a real `<table>` (sr-only caption and header row), bars `aria-hidden`, values visible, linear scale, highlighted row in `--ui-accent`.
- `page-weight.astro` (`rows: { label, kb, value }[]`, `title`, `caption`): nested "part of the row above" bars.
- `before-after-stats.astro` (`before`, `after`: `{ title, period?, periodTk?, stats: { value?, label, tk? }[], pending? }`): two stat columns; `pending` gives a dashed amber outline and a "TK" tag, and any stat without `value` renders a `Tk`.
- `tk.astro` (`note`): loud dashed-amber "TK" placeholder with `data-tk`. Before publishing, `grep -rn "data-tk\|<Tk" src/` must come back empty in the post.
- `code-snippet.astro` (`code`, `filename?`): `<pre><code>` with a file name and a Copy button (shown only when the Clipboard API exists; "Copied" goes to a polite live region after the click).
- `check-list.astro` (`items`, `columns = true`): check-icon list, two columns from `sm`.
- `callout.astro` now takes `tone="warning"` (amber border, warning icon, bold `label`, default "Heads up").
- `numbered-step.astro` now takes an optional `slot="after"` for block content (a snippet or small screenshot). In MDX, put the step text on its own line inside the tag when you use it.
- `story-animation.astro` now takes `captionLabel` (default "Example:"); the GPTBot post uses "Illustration:".
- `firewall-flip-scene.astro`: story scene, GPTBot → Firewall → Your site. Requests flow and get "2XX: pages" with data flowing, then the "User Agent contains GPTBot → Deny" rule switches on (about 45%), requests stop at the firewall ("4XX: denied") and data drops to 0 B. 4.8s.

Added for the accounting article (`ai-assistant-for-accounting-firms.mdx`, 2026-12-14). All clients are made up:

- `missing-documents-tracker.astro`: 8 clients by documents, as a real `<table>` with three week tabs (one shared tabpanel). Every total is counted from the `clients` array, and the build fails if it stops matching the article's 19, 11 and 4. Chips flip on change only with motion allowed; one polite summary per change. No JS: week 1 plus the totals line. Wrap in `MockFigure`.
- `tax-season-calendar.astro`: December to April tabs on a timeline (vertical below `sm`, `aria-orientation` follows). The script adds "You are here" to the visitor's current month and selects it. Inactive months are hidden by CSS, never `hidden`, so CSS off or no JS reads as headings and lists. Has its own `<figure>`.
- `monday-inbox-scene.astro`: story scene, an inbox filling to 7 unread while the coffee stays full. 4.6s.
- `checklist-mock.astro` (`title`, `items: { name, note, isNew? }[]`) and `intake-summary-mock.astro` (`title`, `rows: { label, text, flag? }[]`). Wrap in `MockFigure`.
- New optional props: `who-to-call-mock` `countLabel`, `headIcon` (`phone` | `doc`) and icons `doc`, `pen`; `move-card` icons `pen`, `calendar`; `time-saved-chart` `title`; `not-item` `icon="check"`.

Props are plain strings, so SmartyPants doesn't run on them: type curly apostrophes (’) in `lead` props yourself.

### Focus ring (global.css, Jade 2026-12-08)

One global `:focus-visible` rule (unlayered, zero specificity, beats shadcn `ring-*`/`outline-none`): 2px `--foreground` outline, 2px offset (3:1+ in light and dark), follows border-radius. On arrival it settles in via `@keyframes focus-settle` (offset 6px to 2px, color from transparent, 200ms ease-out, once). Leaving focus is instant. `prefers-reduced-motion: reduce`: no animation and `transition: none` on focused controls (shadcn's `transition-all` would otherwise ease the outline), so the ring appears instantly. `forced-colors: active`: solid CanvasText outline, no animation. Soft glow (same rule): `box-shadow` of a faint 4px foreground halo plus a 16px blurred `--ui-accent` bloom, outside the outline; while focused, `@keyframes focus-glow` (8s, 3 times then rests, motion-safe only) drifts the bloom's offset around a 3px circle and gently swells/fades it (the halo and outline stay still); enhancement only, dropped in forced colors, static (no animation) under reduced motion. Focus sheen (all focusable elements except `select` and checkbox/radio/range/color/file inputs; Jade 2026-12-08): a soft 105deg `background-image` band tinted with `currentColor` (5%/12%/5%, wide falloff) so it shows on light and dark surfaces, `background-size: 300%`, animated by `focus-sheen` (first sweep 1.2s after focus, ~2.6s ease-in-out sweep, 3 sweeps, 6.5s apart, then stops (also stops on blur); very wide flat band, peaks at 5% currentColor). Uses background layers, not `::before/::after`, so it is clipped to border-radius and cannot collide with stretched-link `::after`. Only under `prefers-reduced-motion: no-preference` (reduce kills all animation, forced-colors also drops glow and sheen). Cards with stretched links ring the link box and also switch the card border via `has-[a:focus-visible]`.

### Homepage motion (`src/pages/index.astro`, Jade 2026-12-08)

"Subtle animations, meditative and zen, off if the user prefers no motion." CSS-first, no dependencies; the rules live in a `<style is:global>` block at the bottom of the page. Only soft fades with a 10px upward drift, gentle ease-out `cubic-bezier(0.22, 0.61, 0.36, 1)`. No bounce, spin, parallax or hover additions.

- Hero (`data-hero`, `--i` 0..3): eyebrow, headline, intro, buttons fade up over 900ms, 110ms stagger (+100ms start). Photo (`data-hero-photo`): 1200ms fade with scale 1.02 to 1; caption fades up at 700ms.
- Ambient: `.hm-hero-glow::before`, a faint accent radial glow behind the hero (10% tint) that fades in once over 4.5s and rests. No loops anywhere (Jade 2026-12-08); under 5s so WCAG 2.2.2 needs no pause control. Focus effects are interaction-triggered and stop after 3 cycles.
- Scroll reveals (`data-reveal`): nav, Who I am, What I do heading and cards, Projects heading, group cards, Just for fun, See all projects, Let's talk. 1000ms fade up, `--i` x 120ms stagger. A small inline script adds `.is-in` once via IntersectionObserver (threshold .08) and unobserves; it also reveals anything already above the viewport, so anchor jumps (#projects) never leave content hidden.
- Animations use `backwards` fill, not `both`, so existing hover translates on cards still work.
- Reduced motion: every rule is inside `@media (prefers-reduced-motion: no-preference)`, so with `reduce` nothing is hidden, animated or looping.
- No-JS: the hidden state is `.hm-js [data-reveal]:not(.is-in)`; `hm-js` is added to `<html>` by an inline script, so without JS nothing is hidden (hero animations are pure CSS and always end visible). No IntersectionObserver also reveals everything.
- Print: `@media print` forces opacity 1, no animation, no glow. Crawlers see full content (opacity only, nothing `display:none`).
- No layout shift: only `opacity`, `translate` and `scale` change.

### Story animations (`story-animation.astro` + a scene)

Added 2026-12-04 (PR #58) so the "9 pm lead at dinner" story could play out next to its paragraph. Reusable for any article or site section where a short animation helps tell a story the prose already tells. Don't use one for information that isn't also in the text.

```mdx
<StoryAnimation label="The whole story in one or two sentences." caption="what this shows.">
  <LeadAtDinnerScene />
</StoryAnimation>
```

- **Wrapper** (`StoryAnimation`, props `label`, `caption`, `replayLabel = 'Replay animation'`): `<figure>` with the same card look and "Example:" figcaption as `MockFigure`. Inside: a `role="img"` stage with `aria-label={label}` wrapping an `aria-hidden` slot, and a real `<button>` "Replay animation" outside the `role="img"` part.
- **States** (`data-story` on the stage): none = **final frame** (no JS, reduced motion, no IntersectionObserver), `ready` = first frame (set by a tiny inline script during parse, so there's no flash), `playing` = keyframes run once with `fill-mode: both`. The wrapper plays it once when 40% is in view, then disconnects the observer. Replay sets `ready`, forces a reflow and sets `playing` again. The button is hidden without JS and under `prefers-reduced-motion: reduce`.
- **Scene contract** (e.g. `lead-at-dinner-scene.astro`): the markup and base CSS draw the **final frame**. Put every `:global([data-story='ready'])` / `:global([data-story='playing'])` rule inside `@media (prefers-reduced-motion: no-preference)`, so reduced motion shows the final frame with zero motion. Scenes keep motion in a scoped `<style>` (a coordinated keyframe timeline is something Tailwind can't express). One shared duration with percentage keyframes is easiest to keep in sync.
- **Accessibility rules:** total 5s or less (WCAG 2.2.2; longer needs a Pause button too), never loops, no flashing or rapid color swaps (2.3.1), text in the final frame ≥ 4.5:1 in light and dark mode (fade-ins from opacity 0 are fine only because the resting/no-JS state is the final frame), the label tells the whole story, inner content is decorative. Invent no client data: messages come from the article.
- `lead-at-dinner-scene.astro`: phone lock screen. Tue 9:04 pm + "At dinner" + one lead ("Is the condo still available?"), the chip rolls to "I'll answer in the morning" and the message dims, the sky and clock roll to Wed 7:30 am, then three more messages arrive (the questions the article lists) and the badge counts to 4. 4.8s. Fixed phone colors with a light/dark notification palette via CSS variables.
