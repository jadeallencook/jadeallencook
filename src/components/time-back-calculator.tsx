import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';

// Time-back estimate for /time-back. Math from second-brain
// consulting-pricing-research.md, section 4:
// value per month = hours saved per week x 4.33 x the owner's hourly value.
// Every assumption used here is printed on the page next to the results.

const AUTOMATED_SHARE = 0.5; // "assumes we automate about half of those hours"
const WEEKS_PER_MONTH = 4.33;
const WEEKS_PER_YEAR = 52;
const STANDARD_SETUP = 4500;
const STANDARD_MONTHLY = 850;
const STANDARD_FIRST_YEAR = STANDARD_SETUP + STANDARD_MONTHLY * 12;

// Typed entry accepts the full range; the sliders cover the common range and
// sit at their end when a typed value is beyond it.
const HOURS_MAX = 80;
const RATE_MAX = 2000;
const HOURS_SLIDER = { min: 1, max: 40, step: 1 };
const RATE_SLIDER = { min: 25, max: 300, step: 5 };
const DEFAULT_HOURS = 10;
const DEFAULT_RATE = 75;

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
const moneyShort = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});
const hoursFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});
const exactFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
});

function parse(value: string, max: number): number | null {
  if (value.trim() === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > max) return null;
  return n;
}

// Cumulative numbers for the 12-month chart. The year's value is spread
// evenly over 12 months, so month 12 matches "Worth a year" exactly.
const planCostBy = (month: number) => STANDARD_SETUP + STANDARD_MONTHLY * month;

// First month where the time back has covered setup plus every monthly fee so
// far. null when it never does in year one; `later` is the month it would at
// this pace (or null if the monthly value never catches the monthly fee).
function breakEven(valueYear: number): { month: number | null; later: number | null } {
  const perMonth = valueYear / 12;
  for (let m = 1; m <= 12; m++) {
    if (perMonth * m >= planCostBy(m)) return { month: m, later: null };
  }
  if (perMonth <= STANDARD_MONTHLY) return { month: null, later: null };
  return { month: null, later: Math.ceil(STANDARD_SETUP / (perMonth - STANDARD_MONTHLY)) };
}

function niceStep(max: number): number {
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 2.5, 5, 10]) if (raw <= m * pow) return m * pow;
  return 10 * pow;
}

function usePrefersReducedMotion(): boolean {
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

// Short ease-out tween toward `target`, instant when reduced motion is on.
// Starts at the target, so the server render and no-JS view are exact.
function useTween(target: number, reduce: boolean, duration = 220): number {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    if (reduce) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      current.current = from + (target - from) * eased;
      setValue(current.current);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, reduce, duration]);
  return value;
}

const cardClass = 'rounded-xl border border-border bg-background p-4';

interface SliderFieldProps {
  id: string;
  label: string;
  hint: string;
  text: string;
  value: number;
  valueText: string;
  slider: { min: number; max: number; step: number };
  typedMax: number;
  prefix?: string;
  suffix: string;
  error: string | null;
  onSlide: (value: number) => void;
  onType: (text: string) => void;
}

function SliderField({
  id,
  label,
  hint,
  text,
  value,
  valueText,
  slider,
  typedMax,
  prefix,
  suffix,
  error,
  onSlide,
  onType,
}: SliderFieldProps) {
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const numberId = `${id}-exact`;
  const clamped = Math.min(slider.max, Math.max(slider.min, value));
  const fill = ((clamped - slider.min) / (slider.max - slider.min)) * 100;
  const describedBy = `${hintId}${error ? ` ${errorId}` : ''}`;

  return (
    <div className="flex flex-col gap-1">
      <label id={labelId} htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="mt-1 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-4xl font-semibold tabular-nums">
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input
            id={numberId}
            type="number"
            inputMode="decimal"
            min={0}
            max={typedMax}
            step="any"
            value={text}
            onChange={(event) => onType(event.target.value)}
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            aria-invalid={error !== null}
            className="min-w-0 rounded-lg border border-muted-foreground bg-background px-2 py-1 text-start [-moz-appearance:textfield] aria-invalid:border-destructive [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            style={{ width: `calc(${Math.max(2, text.length) + 0.5}ch + 1.1rem)` }}
          />
          <span className="text-lg font-normal text-muted-foreground">{suffix}</span>
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={clamped}
        onChange={(event) => onSlide(Number(event.target.value))}
        aria-valuetext={valueText}
        aria-describedby={hintId}
        className="range-slider"
        style={{ '--fill': `${fill}%` } as CSSProperties}
      />
      <div aria-hidden="true" className="flex justify-between text-sm text-muted-foreground">
        <span>
          {prefix}
          {slider.min}
        </span>
        <span>
          {prefix}
          {slider.max}+
        </span>
      </div>
      <p id={hintId} className="mt-1 text-sm text-muted-foreground">
        {hint}
      </p>
      {error && (
        <p id={errorId} className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function TimeBackCalculator() {
  const id = useId();
  const reduce = usePrefersReducedMotion();

  // `hours`/`rate` are the last valid values; the text fields can hold
  // anything while someone types.
  const [hours, setHours] = useState(DEFAULT_HOURS);
  const [rate, setRate] = useState(DEFAULT_RATE);
  const [hoursText, setHoursText] = useState(String(DEFAULT_HOURS));
  const [rateText, setRateText] = useState(String(DEFAULT_RATE));
  const [announcement, setAnnouncement] = useState('');

  const hoursValid = parse(hoursText, HOURS_MAX) !== null;
  const rateValid = parse(rateText, RATE_MAX) !== null;

  // Exact numbers (text, live region, break-even).
  const hoursBackWeek = hours * AUTOMATED_SHARE;
  const hoursBackMonth = hoursBackWeek * WEEKS_PER_MONTH;
  const hoursBackYear = hoursBackWeek * WEEKS_PER_YEAR;
  const valueMonth = hoursBackMonth * rate;
  const valueYear = hoursBackYear * rate;
  const firstYearNet = valueYear - STANDARD_FIRST_YEAR;
  const even = breakEven(valueYear);

  // Tweened numbers for what's drawn. They settle on the exact ones.
  const tHoursWeek = useTween(hoursBackWeek, reduce);
  const tValueWeek = useTween(hoursBackWeek * rate, reduce);
  const shown = {
    hoursMonth: tHoursWeek * WEEKS_PER_MONTH,
    hoursYear: tHoursWeek * WEEKS_PER_YEAR,
    valueMonth: tValueWeek * WEEKS_PER_MONTH,
    valueYear: tValueWeek * WEEKS_PER_YEAR,
  };

  const hoursError = hoursValid
    ? null
    : `Enter a number of hours from 0 to ${HOURS_MAX}. The estimate is using ${exactFormat.format(hours)} until then.`;
  const rateError = rateValid
    ? null
    : `Enter a dollar amount from 0 to ${RATE_MAX.toLocaleString('en-US')}. The estimate is using ${money.format(rate)} until then.`;

  const [evenHeadline, evenDetail] =
    even.month !== null
      ? [
          `Pays for itself in month ${even.month}.`,
          `That's the first month your time back covers the setup plus every monthly fee so far.`,
        ]
      : even.later !== null
        ? [`Doesn't pay for itself in year one.`, `At this pace, it would in about month ${even.later}.`]
        : [
            `Doesn't pay for itself by this estimate.`,
            `The plan costs more each month than the time it gives back.`,
          ];
  const evenSentence = `${evenHeadline} ${evenDetail}`;

  const summary = `Estimate: about ${hoursFormat.format(hoursBackMonth)} hours back a month, worth about ${money.format(valueMonth)} a month, or ${money.format(valueYear)} a year. The Standard plan's first year costs ${money.format(STANDARD_FIRST_YEAR)}. ${evenSentence}`;
  const errors = [hoursError, rateError].filter(Boolean).join(' ');

  // One short, debounced announcement after input settles, instead of
  // re-reading every number while a slider moves. Errors are announced the
  // same way. Nothing is announced on page load: only after the visitor acts.
  const announce = errors || summary;
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const timer = window.setTimeout(() => setAnnouncement(announce), 500);
    return () => window.clearTimeout(timer);
  }, [announce]);

  // Chart scale: months 0-12 across, dollars up.
  const yMax = Math.max(STANDARD_FIRST_YEAR, shown.valueYear) * 1.08;
  const step = niceStep(yMax);
  const ticks: number[] = [];
  for (let t = 0; t <= yMax; t += step) ticks.push(t);
  const x = (month: number) => (month / 12) * 100;
  const y = (dollars: number) => 100 - (dollars / yMax) * 100;
  const valueLine = `0,100 ${x(12)},${y(shown.valueYear)}`;
  const valueArea = `0,100 ${x(12)},${y(shown.valueYear)} ${x(12)},100`;
  const planLine = `0,${y(planCostBy(0))} ${x(12)},${y(planCostBy(12))}`;
  const evenX = even.month !== null ? x(even.month) : null;
  const badgeShift =
    evenX === null ? '' : evenX < 20 ? 'translate-x-[-12px]' : evenX > 80 ? '-translate-x-full translate-x-[12px]' : '-translate-x-1/2';

  const chartLabel = `Chart of the first 12 months. Your time back adds up to ${money.format(valueYear)} by month 12. The Standard plan adds up to ${money.format(STANDARD_FIRST_YEAR)}: ${money.format(STANDARD_SETUP)} setup plus ${money.format(STANDARD_MONTHLY)} a month. ${evenSentence}`;

  const stats = [
    { label: 'Hours back a month', value: `about ${hoursFormat.format(shown.hoursMonth)}` },
    { label: 'Hours back a year', value: `about ${hoursFormat.format(shown.hoursYear)}` },
    { label: 'Worth a month', value: money.format(shown.valueMonth) },
    { label: 'Worth a year', value: money.format(shown.valueYear) },
  ];

  return (
    // Layout: the two columns live in their own grid, and the fine print sits
    // outside it. The inputs column is sticky on desktop, and a sticky
    // element can travel anywhere inside its containing block. When the fine
    // print was a third row of the same grid, scrolling slid the inputs down
    // on top of it (Jade, PR #55, ~1250px). Keeping the fine print out of the
    // grid stops the sticky column at the end of the results. Sticky also
    // only applies on tall-enough screens so the inputs never get cut off.
    <div className="flex flex-col gap-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:gap-10 lg:p-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <form
          className="flex flex-col gap-8 lg:col-span-5 lg:self-start lg:[@media(min-height:50rem)]:sticky lg:[@media(min-height:50rem)]:top-8"
          onSubmit={(event) => event.preventDefault()}
          aria-labelledby={`${id}-form-heading`}
        >
          <h3 id={`${id}-form-heading`} className="text-xl font-semibold">
            Your week
          </h3>
          <SliderField
            id={`${id}-hours`}
            label="Hours a week lost to busywork"
            hint="Replying to the same questions, scheduling, data entry, paperwork. Your best guess is fine."
            text={hoursText}
            value={hours}
            valueText={`${exactFormat.format(hours)} ${hours === 1 ? 'hour' : 'hours'} a week`}
            slider={HOURS_SLIDER}
            typedMax={HOURS_MAX}
            suffix="hrs a week"
            error={hoursError}
            onSlide={(v) => {
              setHours(v);
              setHoursText(String(v));
            }}
            onType={(text) => {
              setHoursText(text);
              const n = parse(text, HOURS_MAX);
              if (n !== null) setHours(n);
            }}
          />
          <SliderField
            id={`${id}-rate`}
            label="What an hour of your time is worth, in dollars"
            hint="Your billable rate, or roughly what you earn in a year divided by 2,300 hours."
            text={rateText}
            value={rate}
            valueText={`${money.format(rate)} an hour`}
            slider={RATE_SLIDER}
            typedMax={RATE_MAX}
            prefix="$"
            suffix="an hour"
            error={rateError}
            onSlide={(v) => {
              setRate(v);
              setRateText(String(v));
            }}
            onType={(text) => {
              setRateText(text);
              const n = parse(text, RATE_MAX);
              if (n !== null) setRate(n);
            }}
          />
        </form>

        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold">Your estimate</h3>
            <p className="text-2xl font-semibold text-balance sm:text-3xl">{evenHeadline}</p>
            <p className="text-muted-foreground">{evenDetail}</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className={`${cardClass} flex flex-col justify-between gap-1`}>
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <figure className="flex flex-col gap-3">
            <figcaption className="font-semibold">
              First 12 months: what your time back adds up to, next to what Standard costs
            </figcaption>
            <div role="img" aria-label={chartLabel} className={`relative ms-12 me-2 mb-8 h-52 sm:h-60 ${even.month !== null ? 'mt-12' : 'mt-4'}`}>
              {ticks.map((t) => (
                <div
                  key={t}
                  aria-hidden="true"
                  className="absolute inset-x-0 border-t border-border"
                  style={{ top: `${y(t)}%` }}
                >
                  <span className="absolute -start-12 w-10 -translate-y-1/2 text-end text-xs text-muted-foreground tabular-nums">
                    {moneyShort.format(t)}
                  </span>
                </div>
              ))}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <polygon points={valueArea} className="fill-(--calc-accent)" fillOpacity={0.14} />
                <polyline
                  points={planLine}
                  fill="none"
                  className="stroke-foreground"
                  strokeWidth={2}
                  strokeDasharray="6 5"
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  points={valueLine}
                  fill="none"
                  className="stroke-(--calc-accent)"
                  strokeWidth={3}
                  vectorEffect="non-scaling-stroke"
                />
                {evenX !== null && (
                  <line
                    x1={evenX}
                    x2={evenX}
                    y1={-8}
                    y2={100}
                    className="stroke-muted-foreground"
                    strokeWidth={1.5}
                    strokeDasharray="2 3"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
              </svg>
              {even.month !== null && evenX !== null && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-foreground"
                    style={{ left: `${evenX}%`, top: `${y(planCostBy(even.month))}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -top-10 rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold whitespace-nowrap ${badgeShift}`}
                    style={{ left: `${evenX}%` }}
                  >
                    Pays for itself: month {even.month}
                  </span>
                </>
              )}
              <div aria-hidden="true" className="absolute inset-x-0 top-full mt-2 text-xs text-muted-foreground">
                {[0, 3, 6, 9, 12].map((m) => (
                  <span key={m} className={`absolute whitespace-nowrap tabular-nums ${m === 0 ? '' : m === 12 ? '-translate-x-full' : '-translate-x-1/2'}`}
                    style={{ left: `${x(m)}%` }}>
                    {m === 0 ? 'Start' : `Mo ${m}`}
                  </span>
                ))}
              </div>
            </div>
            <ul className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
              <li className="flex items-center gap-2">
                <svg aria-hidden="true" width="28" height="10" className="shrink-0">
                  <line x1="0" y1="5" x2="28" y2="5" className="stroke-(--calc-accent)" strokeWidth="3" />
                </svg>
                <span>
                  Your time back (solid): <strong className="tabular-nums">{money.format(shown.valueYear)}</strong> by month 12
                </span>
              </li>
              <li className="flex items-center gap-2">
                <svg aria-hidden="true" width="28" height="10" className="shrink-0">
                  <line x1="0" y1="5" x2="28" y2="5" className="stroke-foreground" strokeWidth="2" strokeDasharray="6 5" />
                </svg>
                <span>
                  Standard plan (dashed): <strong className="tabular-nums">{money.format(STANDARD_FIRST_YEAR)}</strong> by month 12
                </span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              The chart spreads the year's value evenly over 12 months. Standard
              starts at the {money.format(STANDARD_SETUP)} setup and adds{' '}
              {money.format(STANDARD_MONTHLY)} each month.
            </p>
          </figure>

          <div className={cardClass}>
            <p className="font-semibold">Compared with the Standard plan</p>
            <p className="mt-1">
              Standard is {money.format(STANDARD_MONTHLY)} a month, or{' '}
              {money.format(STANDARD_FIRST_YEAR)} for the first year with the{' '}
              {money.format(STANDARD_SETUP)} setup.
            </p>
            <p className="mt-2">
              {firstYearNet >= 0
                ? `By this estimate, your first year comes out about ${money.format(firstYearNet)} ahead.`
                : `By this estimate, Standard costs about ${money.format(-firstYearNet)} more than the time it gives back in year one. Starter might fit better, or the timing isn't right yet. The free call is where we figure that out, honestly.`}
            </p>
          </div>
        </div>

      </div>

      <div className="border-t border-border pt-6 text-sm text-muted-foreground">
        <p className="font-semibold">This is an estimate, not a promise.</p>
        <ul className="mt-1 list-disc space-y-1 ps-5">
          <li>Assumes we automate about half of the hours you entered.</li>
          <li>Uses 4.33 weeks a month and 52 weeks a year.</li>
          <li>
            Doesn't include tool costs, which you pay the tool makers
            directly (usually about $60 to $150 a month for a small office).
          </li>
          <li>
            Real numbers come from tracking your hours before and after the
            setup.
          </li>
        </ul>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
