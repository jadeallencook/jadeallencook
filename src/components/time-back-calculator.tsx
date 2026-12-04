import { useEffect, useId, useRef, useState } from 'react';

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

const HOURS_MAX = 80;
const RATE_MAX = 2000;

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
const hoursFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

function parse(value: string, max: number): number | null {
  if (value.trim() === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > max) return null;
  return n;
}

const fieldClass =
  'w-full rounded-lg border border-muted-foreground bg-background px-3 py-2 text-base text-foreground aria-invalid:border-destructive';
const cardClass = 'rounded-xl border border-border bg-card p-6 shadow-sm';

export function TimeBackCalculator() {
  const id = useId();
  const [hoursInput, setHoursInput] = useState('10');
  const [rateInput, setRateInput] = useState('75');
  const [announcement, setAnnouncement] = useState('');

  const hours = parse(hoursInput, HOURS_MAX);
  const rate = parse(rateInput, RATE_MAX);
  const valid = hours !== null && rate !== null;

  const hoursBackWeek = valid ? hours * AUTOMATED_SHARE : 0;
  const hoursBackMonth = hoursBackWeek * WEEKS_PER_MONTH;
  const hoursBackYear = hoursBackWeek * WEEKS_PER_YEAR;
  const valueMonth = valid ? hoursBackMonth * rate : 0;
  const valueYear = valid ? hoursBackYear * rate : 0;
  const firstYearNet = valueYear - STANDARD_FIRST_YEAR;

  const hoursError = `Enter a number of hours from 0 to ${HOURS_MAX}.`;
  const rateError = `Enter a dollar amount from 0 to ${RATE_MAX.toLocaleString('en-US')}.`;

  const summary = valid
    ? `Estimate: about ${hoursFormat.format(hoursBackMonth)} hours back a month, worth about ${money.format(valueMonth)} a month, or ${money.format(valueYear)} a year. The Standard plan's first year costs ${money.format(STANDARD_FIRST_YEAR)}.`
    : `No estimate yet. ${[hours === null ? `Hours: ${hoursError}` : '', rate === null ? `Hourly value: ${rateError}` : ''].filter(Boolean).join(' ')}`;

  // One short, debounced announcement after typing stops, instead of
  // re-reading every number on every keystroke. Errors are announced the same
  // way. Nothing is announced on page load: only after the visitor changes a
  // field.
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const timer = window.setTimeout(() => setAnnouncement(summary), 900);
    return () => window.clearTimeout(timer);
  }, [summary]);

  const hoursId = `${id}-hours`;
  const rateId = `${id}-rate`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <form
        className={`${cardClass} flex flex-col gap-5`}
        onSubmit={(event) => event.preventDefault()}
        aria-labelledby={`${id}-form-heading`}
      >
        <h3 id={`${id}-form-heading`} className="text-xl font-semibold">
          Your week
        </h3>
        <div className="flex flex-col gap-2">
          <label htmlFor={hoursId} className="font-semibold">
            Hours a week lost to busywork
          </label>
          <p id={`${hoursId}-hint`} className="text-sm text-muted-foreground">
            Replying to the same questions, scheduling, data entry, paperwork.
            Your best guess is fine.
          </p>
          <input
            id={hoursId}
            type="number"
            inputMode="decimal"
            min={0}
            max={HOURS_MAX}
            step={0.5}
            value={hoursInput}
            onChange={(event) => setHoursInput(event.target.value)}
            aria-describedby={`${hoursId}-hint${hours === null ? ` ${hoursId}-error` : ''}`}
            aria-invalid={hours === null}
            className={fieldClass}
          />
          {hours === null && (
            <p id={`${hoursId}-error`} className="text-sm font-semibold text-destructive">
              {hoursError}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={rateId} className="font-semibold">
            What an hour of your time is worth, in dollars
          </label>
          <p id={`${rateId}-hint`} className="text-sm text-muted-foreground">
            Your billable rate, or roughly what you earn in a year divided by
            2,300 hours.
          </p>
          <input
            id={rateId}
            type="number"
            inputMode="decimal"
            min={0}
            max={RATE_MAX}
            step={5}
            value={rateInput}
            onChange={(event) => setRateInput(event.target.value)}
            aria-describedby={`${rateId}-hint${rate === null ? ` ${rateId}-error` : ''}`}
            aria-invalid={rate === null}
            className={fieldClass}
          />
          {rate === null && (
            <p id={`${rateId}-error`} className="text-sm font-semibold text-destructive">
              {rateError}
            </p>
          )}
        </div>
      </form>

      <div className={`${cardClass} flex flex-col gap-4`}>
        <h3 className="text-xl font-semibold">Your estimate</h3>
        {valid ? (
          <>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">Hours back a month</dt>
                <dd className="text-3xl font-semibold">
                  about {hoursFormat.format(hoursBackMonth)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Hours back a year</dt>
                <dd className="text-3xl font-semibold">
                  about {hoursFormat.format(hoursBackYear)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Worth a month</dt>
                <dd className="text-3xl font-semibold">{money.format(valueMonth)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Worth a year</dt>
                <dd className="text-3xl font-semibold">{money.format(valueYear)}</dd>
              </div>
            </dl>
            <div className="rounded-lg bg-muted p-4">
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
          </>
        ) : (
          <p>
            Your estimate shows here once both fields have a number in range.
          </p>
        )}
        <div className="text-sm text-muted-foreground">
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
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
