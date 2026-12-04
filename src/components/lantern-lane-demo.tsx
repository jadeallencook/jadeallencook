import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

// Scripted "See it work" walkthrough for /time-back. Everything here is
// hardcoded: no AI calls, no network, nothing sends. The business, agent and
// lead are fictional (second-brain demo-business-real-estate-plan.md).
//
// Accessibility notes:
// - The step cards are a WAI-ARIA APG tabs widget (automatic activation):
//   role tablist/tab/tabpanel, aria-selected, aria-controls, roving
//   tabindex, Left/Right (wrapping), Home/End. Selected = filled number
//   circle + 2px accent border + bold; earlier steps show a check mark (and an
//   sr-only ", done"), so state never relies on color alone.
// - Next/Back keep focus where it is (so you can press Next repeatedly).
//   Neither button is ever `disabled`, because a disabled button drops focus
//   to <body>. Back uses aria-disabled on step 1; on the last step Next
//   becomes "Start over".
// - A polite live region announces "Step N of 4: title" after Next/Back.
//   Tab changes don't announce: the tab's own name and state are read.
// - The step heading is focusable (tabIndex -1) only so "Start over" can move
//   focus back to the top of the demo content.
// - The fade-in only runs with motion-safe, so prefers-reduced-motion users
//   get an instant swap. It also only runs after the first change, never on
//   page load, so the first step is never half-transparent (low contrast).

const panelClass = 'rounded-lg border border-border bg-background p-4';

function Label({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold text-muted-foreground">{children}</p>;
}

function DraftStatus() {
  return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-md border border-border bg-muted px-2 py-1 text-sm font-semibold">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
      Draft: waiting for Maya to approve
    </p>
  );
}

type Step = { title: string; summary: string; body: ReactNode };

const steps: Step[] = [
  {
    title: 'A new lead message comes in',
    summary: 'It’s 8:42 at night. Before, this would wait until morning.',
    body: (
      <div className={panelClass}>
        <Label>New message from the Lantern Lane Homes website, 8:42 pm</Label>
        <p className="mt-2 font-semibold">From: Sam (fictional lead)</p>
        <blockquote className="mt-2 border-s-4 border-border ps-4">
          Hi! I saw the two-bedroom condo near Lake Merritt on your site. Is it
          still available? Could we see it this weekend? We&rsquo;re already
          pre-approved.
        </blockquote>
      </div>
    ),
  },
  {
    title: 'The assistant drafts a reply in Maya’s voice',
    summary:
      'It uses her tone guide and her listing sheet, then saves a draft. It doesn’t send.',
    body: (
      <div className={panelClass}>
        <Label>Draft reply to Sam</Label>
        <div className="mt-2 space-y-2">
          <p>Hi Sam,</p>
          <p>
            Thanks for reaching out! Yes, the two-bedroom condo near Lake
            Merritt is still available. Congrats on the pre-approval, that
            makes the next steps easy.
          </p>
          <p>
            I&rsquo;d love to show it to you this weekend. I&rsquo;ll send a
            few open times in a minute.
          </p>
          <p>
            Maya Torres
            <br />
            Lantern Lane Homes (fictional)
          </p>
        </div>
        <DraftStatus />
      </div>
    ),
  },
  {
    title: 'A showing gets offered from open times',
    summary:
      'The assistant checks Maya’s calendar for showing hours with 24 hours’ notice. No phone tag.',
    body: (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className={panelClass}>
          <Label>Maya&rsquo;s open showing times this weekend</Label>
          <ul className="mt-2 list-disc space-y-1 ps-5">
            <li>Saturday, 10:00 am</li>
            <li>Saturday, 1:30 pm</li>
            <li>Sunday, 11:00 am</li>
          </ul>
        </div>
        <div className={panelClass}>
          <Label>Draft follow-up to Sam</Label>
          <div className="mt-2 space-y-2">
            <p>
              Here are three times that work this weekend: Saturday at 10:00
              am, Saturday at 1:30 pm, or Sunday at 11:00 am. Reply with the
              one you like and I&rsquo;ll lock it in.
            </p>
            <p>Maya</p>
          </div>
          <DraftStatus />
        </div>
      </div>
    ),
  },
  {
    title: 'A listing description gets drafted from a few facts',
    summary:
      'Maya types the facts. The assistant writes a first draft and checks it for fair housing wording.',
    body: (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className={panelClass}>
          <Label>The facts Maya typed in</Label>
          <ul className="mt-2 list-disc space-y-1 ps-5">
            <li>3 bedrooms, 2 bathrooms, 1,450 sq ft</li>
            <li>Oakland hills</li>
            <li>Updated kitchen with a gas range</li>
            <li>Deck with bay views</li>
            <li>Attached garage</li>
          </ul>
        </div>
        <div className={panelClass}>
          <Label>Draft listing description</Label>
          <p className="mt-2">
            Morning coffee on the deck comes with a view of the bay. This
            three-bedroom, two-bath home in the Oakland hills has 1,450 square
            feet of light-filled space, an updated kitchen with a gas range,
            and an attached garage. Quiet streets, big sky, and room to settle
            in.
          </p>
          <p className="mt-3 rounded-md border border-border bg-muted px-3 py-2 text-sm">
            <span className="font-semibold">Fair housing check:</span> describes
            the home, not who should live there. No issues found.
          </p>
          <DraftStatus />
        </div>
      </div>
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

export function LanternLaneDemo() {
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

  // On phones the tabs are a horizontal strip. Keep the selected tab in view
  // without scrolling the page vertically (scrollIntoView would).
  useEffect(() => {
    if (!hasNavigated) return;
    const strip = stripRef.current;
    const tab = tabRefs.current[index];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    const pad = parseFloat(getComputedStyle(strip).paddingInlineStart) || 0;
    strip.scrollTo({
      left: tab.offsetLeft - pad,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [index, hasNavigated, reduce]);

  // Back/Next/Start over. Focus stays on the button, so announce the change.
  function goTo(next: number, moveFocus = false) {
    setIndex(next);
    setHasNavigated(true);
    // When focus moves to the heading, the screen reader reads it there, so
    // skip the live announcement to avoid hearing the same thing twice.
    setAnnouncement(
      moveFocus
        ? ''
        : `Step ${next + 1} of ${steps.length}: ${steps[next].title}. ${steps[next].summary}`,
    );
    if (moveFocus) {
      // Wait for React to render the new step before moving focus.
      requestAnimationFrame(() => headingRef.current?.focus());
    }
  }

  // Tabs: the screen reader already reads the tab's name and "selected", so
  // no live announcement here.
  function selectTab(next: number, focus = false) {
    setIndex(next);
    setHasNavigated(true);
    setAnnouncement('');
    if (focus) tabRefs.current[next]?.focus();
  }

  // WAI-ARIA APG tabs, automatic activation: arrows move and select, Home/End
  // jump to the ends, focus wraps around.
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
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <p className="max-w-prose font-semibold">
          Demo with a fictional business: Lantern Lane Homes
          <span className="mt-1 block text-sm font-normal text-muted-foreground">
            Agent Maya Torres and lead Sam are made up too. Any resemblance to
            real people or listings is coincidental. This walkthrough is
            scripted: it doesn&rsquo;t call an AI and nothing sends.
          </span>
        </p>
        <p className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border-2 border-(--ui-accent) px-3 py-1 text-sm font-semibold">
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
            <path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          You approve before anything sends
        </p>
      </div>

      {/* Phones: a horizontal scroll-snap strip that bleeds to the card's
          edges. md: a 2x2 grid. lg and up: four equal columns. The vertical padding leaves
          room for the focus outline, which overflow would otherwise clip. */}
      <div
        ref={stripRef}
        role="tablist"
        aria-label="Demo steps"
        className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-1.5 [scrollbar-width:thin] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4"
      >
        {steps.map((s, i) => {
          const selected = i === index;
          const done = i < index;
          return (
            <button
              key={s.title}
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
              className={`flex w-[15.5rem] shrink-0 snap-start items-start gap-3 rounded-xl border p-3 text-start transition-colors motion-reduce:transition-none sm:w-[17rem] md:w-auto lg:p-4 ${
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
                <span
                  className={`text-sm ${selected ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}
                >
                  Step {i + 1}
                  <span className="sr-only">: </span>
                </span>
                <span
                  className={`text-sm leading-snug text-balance ${selected ? 'font-semibold text-foreground' : 'text-foreground'}`}
                >
                  {s.title}
                </span>
                {done && <span className="sr-only">, done</span>}
              </span>
            </button>
          );
        })}
      </div>

      {steps.map((s, i) => (
        <div
          key={s.title}
          role="tabpanel"
          id={panelId(i)}
          aria-labelledby={tabId(i)}
          tabIndex={0}
          hidden={i !== index}
          className={`flex flex-col gap-3 rounded-lg ${
            hasNavigated ? 'motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300' : ''
          }`}
        >
          <h3
            ref={i === index ? headingRef : undefined}
            tabIndex={-1}
            className="rounded-sm text-xl font-semibold text-balance sm:text-2xl"
          >
            Step {i + 1} of {steps.length}: {s.title}
          </h3>
          <p className="text-muted-foreground">{s.summary}</p>
          {s.body}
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
