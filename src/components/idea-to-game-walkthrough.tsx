import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

// "Idea → live game" walkthrough for /games: four real moments from
// Acey-Deucey's commit history (the repo is private as of 2026-12-04).
// Every time and commit message below is copied from `git log` (author times,
// Pacific). The "first playable" screenshot was taken from commit b9e8836,
// rebuilt as-is; the "live" one is aceydeuceybackgammon.com on 2026-12-04.
// Images are optimized by Astro (getImage in games.astro) and passed in.
//
// Accessibility: same pattern as lantern-lane-demo.tsx. WAI-ARIA APG tabs with
// automatic activation (roving tabindex, Left/Right wrap, Home/End), Next/Back
// that keep focus and announce via a polite live region (only after the
// visitor acts), never-disabled buttons (aria-disabled instead), and a fade-in
// that only runs under motion-safe and never on first render.

export type WalkthroughImages = {
  firstPlayable: string;
  live: string;
  cartoonMike: string;
  minnowMike: string;
  jadeCook: string;
  jayMoney: string;
  minnowPro: string;
  garage: string;
};

type Commit = { when: string; message: string };
type Step = {
  tab: string;
  stamp: string;
  title: string;
  summary: string;
  commits: Commit[];
  visual: (img: WalkthroughImages) => ReactNode;
};

function PhoneShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[15rem] overflow-hidden rounded-[2rem] border-[6px] border-[#0b0f19] bg-[#0b0f19] shadow-lg">
      <img
        src={src}
        alt={alt}
        width={390}
        height={640}
        loading="lazy"
        decoding="async"
        className="block aspect-[390/640] h-auto w-full rounded-[1.6rem] object-cover object-top"
      />
    </div>
  );
}

const opponents = (img: WalkthroughImages) => [
  { name: 'Minnow Mike', bet: '$1', src: img.minnowMike },
  { name: 'Jade Cook', bet: '$10', src: img.jadeCook },
  { name: 'Jay Money', bet: '$20', src: img.jayMoney },
  { name: 'Minnow Pro', bet: '$100', src: img.minnowPro },
];

const steps: Step[] = [
  {
    tab: 'The idea, written down',
    stamp: 'Nov 29, 6:05 pm',
    title: 'The idea, written down',
    summary:
      'Before any game, a plan in plain English: the house rules, who you play against, and how it should feel on a phone.',
    commits: [
      { when: '6:05 pm', message: 'Set up pnpm workspace with web app, core package, and game docs' },
      { when: '6:08 pm', message: 'Document phone-first, portrait, and PWA decisions' },
      { when: '6:29 pm', message: 'Add Minnow Mike AI, mood, and phrases to core' },
    ],
    visual: () => (
      <figure className="m-0 rounded-xl border border-border bg-background p-5 shadow-sm">
        <figcaption className="flex items-center gap-2 border-b border-border pb-3 text-sm font-semibold">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 text-(--ui-accent)"
          >
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h4" />
          </svg>
          DESIGN.md, from the first commit
        </figcaption>
        <div className="mt-4 flex flex-col gap-3 font-serif text-[1.05rem] leading-relaxed">
          <p>
            <strong>Player vs. computer</strong>, played for money. The money
            sits on the table.
          </p>
          <p>
            We&rsquo;ll start with one opponent and one environment,{' '}
            <strong>Minnow Mike in his garage</strong>.
          </p>
          <p>
            <strong>Who he is:</strong> an older guy, based on a real person.
            He&rsquo;s fun and relaxed.
          </p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Next to it, RULES.md: the house rules, each with its own ID.
        </p>
      </figure>
    ),
  },
  {
    tab: 'First playable',
    stamp: '6:41 pm, 36 minutes later',
    title: 'First playable, 36 minutes later',
    summary:
      'A game you could actually play on a phone, with a cartoon Mike behind the board. Rough, but real. Then 61 more commits before midnight, each one a small fix.',
    commits: [
      { when: '6:41 pm', message: "Add playable phone-first web app with Minnow Mike's garage" },
      { when: '6:57 pm', message: 'Make the dice the main button in the bottom bar' },
      { when: '8:02 pm', message: 'Add a mood meter showing how aggravated Mike is' },
    ],
    visual: (img) => (
      <figure className="m-0 flex flex-col gap-3">
        <PhoneShot
          src={img.firstPlayable}
          alt="The first playable version: a cartoon Minnow Mike in a red plaid shirt sits behind a green and tan backgammon board, with 15 bottle caps waiting on his side."
        />
        <figcaption className="text-center text-sm text-muted-foreground">
          Rebuilt from that commit, on a phone-sized screen
        </figcaption>
      </figure>
    ),
  },
  {
    tab: 'Art and characters',
    stamp: 'That evening, and the next day',
    title: 'Art and characters',
    summary:
      'That evening, cartoon Mike became a portrait. The next afternoon, three more opponents showed up, each with their own table and bet.',
    commits: [
      { when: '7:25 pm', message: "Use Mike's photo in his speech bubble" },
      { when: '9:31 pm', message: "Use Mike's new portrait, a bit bigger" },
      { when: 'Nov 30, 4:22 pm', message: 'Add Jade, Jay and Minnow Pro, each with their own table and bet' },
    ],
    visual: (img) => (
      <div className="relative overflow-hidden rounded-xl border border-border shadow-sm">
        <img
          src={img.garage}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        {/* Scrim keeps the white text at 4.5:1 or better over the photo. */}
        <div className="relative flex flex-col gap-5 bg-[#0b0f19]/80 p-5 text-white">
          <div className="flex items-center justify-center gap-4">
            <figure className="m-0 flex flex-col items-center gap-2">
              <img
                src={img.cartoonMike}
                alt="Cartoon Mike from the first playable"
                width={96}
                height={96}
                loading="lazy"
                className="size-20 rounded-full border-2 border-white/70 bg-[#2a221c] object-cover sm:size-24"
              />
              <figcaption className="text-sm">6:41 pm</figcaption>
            </figure>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6 shrink-0"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <figure className="m-0 flex flex-col items-center gap-2">
              <img
                src={img.minnowMike}
                alt="Mike's portrait: a smiling older man in a cap, in his garage"
                width={96}
                height={96}
                loading="lazy"
                className="size-20 rounded-full border-2 border-white/70 object-cover sm:size-24"
              />
              <figcaption className="text-sm">That evening</figcaption>
            </figure>
          </div>
          <div>
            <p className="text-sm font-semibold">
              The next day: four opponents, four tables
            </p>
            <ul role="list" className="mt-3 grid list-none grid-cols-2 gap-2 p-0">
              {opponents(img).map((o) => (
                <li
                  key={o.name}
                  className="flex items-center gap-2.5 rounded-lg bg-black/45 p-2"
                >
                  <img
                    src={o.src}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    className="size-10 shrink-0 rounded-full object-cover"
                  />
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate text-sm font-semibold">{o.name}</span>
                    <span className="text-sm">{o.bet} a game</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    tab: 'Live on its own site',
    stamp: 'Nov 30 to Dec 1',
    title: 'Live on its own site',
    summary:
      'A home screen to pick your opponent, a how-to-play tutorial, and wins you can share as links. 79 commits in its first four days.',
    commits: [
      { when: 'Nov 30, 3:24 pm', message: 'Add a home screen with an opponent picker and a how-to-play tutorial' },
      { when: 'Nov 30, 11:53 pm', message: 'Add a brag button on wins and Back to home on the end screen' },
      { when: 'Dec 1, 12:06 am', message: 'Share wins and losses as links with their own previews' },
    ],
    visual: (img) => (
      <figure className="m-0 flex flex-col items-center gap-4">
        <PhoneShot
          src={img.live}
          alt="Acey-Deucey's home screen on December 4, 2026, when it still played for dollars: Pick your opponent, with cards for Minnow Mike ($1), Jade Cook ($10), Jay Money ($20) and Minnow Pro ($100)."
        />
        <figcaption className="text-center text-sm text-muted-foreground">
          The home screen on December 4. It plays for points now.
        </figcaption>
        <a
          href="https://www.aceydeuceybackgammon.com/"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-primary px-5 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/85 motion-reduce:transition-none"
        >
          Play Acey-Deucey
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </figure>
    ),
  },
];

function CheckIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(query.matches);
    const onChange = () => setReduce(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return reduce;
}

export function IdeaToGameWalkthrough({ images }: { images: WalkthroughImages }) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [hasNavigated, setHasNavigated] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = usePrefersReducedMotion();

  const isFirst = index === 0;
  const isLast = index === steps.length - 1;
  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = (i: number) => `${id}-panel-${i}`;

  // Phones: keep the selected tab in view inside the horizontal strip
  // without scrolling the page (scrollIntoView would).
  useEffect(() => {
    if (!hasNavigated) return;
    const strip = stripRef.current;
    const tab = tabRefs.current[index];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    const pad = parseFloat(getComputedStyle(strip).paddingInlineStart) || 0;
    strip.scrollTo({ left: tab.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
  }, [index, hasNavigated, reduce]);

  function goTo(next: number, moveFocus = false) {
    setIndex(next);
    setHasNavigated(true);
    setAnnouncement(
      moveFocus
        ? ''
        : `Step ${next + 1} of ${steps.length}: ${steps[next].title}. ${steps[next].stamp}. ${steps[next].summary}`,
    );
    if (moveFocus) requestAnimationFrame(() => headingRef.current?.focus());
  }

  function selectTab(next: number, focus = false) {
    setIndex(next);
    setHasNavigated(true);
    setAnnouncement('');
    if (focus) tabRefs.current[next]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = steps.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    selectTab(keys[event.key], true);
  }

  const buttonBase =
    'inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border px-5 text-base font-medium transition-colors motion-reduce:transition-none';

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-10">
      {/* Timeline of tabs. Phones: horizontal scroll-snap strip. md: 2x2.
          lg: four columns joined by a line, like a timeline. */}
      <div
        ref={stripRef}
        role="tablist"
        aria-label="Acey-Deucey build steps"
        className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-1.5 [scrollbar-width:thin] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4"
      >
        {steps.map((s, i) => {
          const selected = i === index;
          const done = i < index;
          return (
            <button
              key={s.tab}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={selected}
              aria-controls={panelId(i)}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(i)}
              onKeyDown={onTabKeyDown}
              className={`flex w-[15rem] shrink-0 snap-start items-start gap-3 rounded-xl border p-3 text-start transition-colors motion-reduce:transition-none sm:w-[16.5rem] md:w-auto lg:p-4 ${
                selected
                  ? 'border-(--ui-accent) bg-background shadow-sm ring-1 ring-(--ui-accent) ring-inset'
                  : 'border-border hover:border-muted-foreground hover:bg-background/60'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${
                  selected
                    ? 'bg-(--ui-accent) text-background'
                    : done
                      ? 'border-2 border-(--ui-accent) text-(--ui-accent)'
                      : 'border-2 border-muted-foreground text-muted-foreground'
                }`}
              >
                {done ? <CheckIcon /> : i + 1}
              </span>
              <span className="flex min-w-0 flex-col gap-0.5 pt-0.5">
                <span className="text-sm leading-snug font-semibold text-foreground">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.tab}
                </span>
                <span className="text-sm leading-snug text-muted-foreground">
                  <span className="sr-only">, </span>
                  {s.stamp}
                </span>
                {done && <span className="sr-only">, done</span>}
              </span>
            </button>
          );
        })}
      </div>

      {steps.map((s, i) => (
        <div
          key={s.tab}
          role="tabpanel"
          id={panelId(i)}
          aria-labelledby={tabId(i)}
          tabIndex={0}
          hidden={i !== index}
          className={`rounded-lg ${
            hasNavigated
              ? 'motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300'
              : ''
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <h3
                ref={i === index ? headingRef : undefined}
                tabIndex={-1}
                className="rounded-sm text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
              >
                {s.title}
              </h3>
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 text-(--ui-accent)"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {s.stamp}
              </p>
              <p className="max-w-prose text-lg">{s.summary}</p>
              <div className="mt-2 flex flex-col gap-3">
                <h4 className="text-sm font-semibold text-muted-foreground">
                  From the commit log
                </h4>
                <ol role="list" className="flex list-none flex-col gap-0 p-0">
                  {s.commits.map((c) => (
                    <li
                      key={c.message}
                      className="relative grid grid-cols-[1rem_1fr] gap-x-3 pb-4 last:pb-0 before:absolute before:top-4 before:bottom-0 before:left-2 before:w-0.5 before:-translate-x-1/2 before:rounded-full before:bg-border last:before:hidden"
                    >
                      <span
                        aria-hidden="true"
                        className="relative mt-1.5 size-2.5 justify-self-center rounded-full bg-(--ui-accent)"
                      />
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm text-muted-foreground tabular-nums">
                          {c.when}
                        </span>
                        <code className="text-sm leading-snug break-words text-foreground">
                          {c.message}
                        </code>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="lg:col-span-5">{s.visual(images)}</div>
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
        <button
          type="button"
          aria-disabled={isFirst}
          aria-controls={panelId(index)}
          onClick={() => {
            if (!isFirst) goTo(index - 1);
          }}
          className={`${buttonBase} border-border bg-background ${
            isFirst ? 'cursor-not-allowed text-muted-foreground' : 'hover:bg-muted'
          }`}
        >
          Back
        </button>
        <p aria-hidden="true" className="text-sm text-muted-foreground tabular-nums">
          {index + 1} of {steps.length}
        </p>
        <button
          type="button"
          aria-controls={panelId(index)}
          onClick={() => (isLast ? goTo(0, true) : goTo(index + 1))}
          className={`${buttonBase} border-transparent bg-primary text-primary-foreground hover:bg-primary/85`}
        >
          {isLast ? 'Start over' : 'Next'}
        </button>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
