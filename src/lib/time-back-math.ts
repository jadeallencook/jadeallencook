// Shared time-back math for /time-back's calculator and the homepage teaser,
// so both always show the same numbers. Source: second-brain
// consulting-pricing-research.md, section 4:
// value per month = hours saved per week x 4.33 x the owner's hourly value.

export const AUTOMATED_SHARE = 0.5; // "assumes we automate about half of those hours"
export const WEEKS_PER_MONTH = 4.33;
export const WEEKS_PER_YEAR = 52;
export const STANDARD_SETUP = 4500;
export const STANDARD_MONTHLY = 850;
export const STANDARD_FIRST_YEAR = STANDARD_SETUP + STANDARD_MONTHLY * 12;

export const DEFAULT_HOURS = 10;
export const DEFAULT_RATE = 75;
export const HOURS_SLIDER = { min: 1, max: 40, step: 1 };

/** Hours back a year for `hours` of busywork a week. */
export const hoursBackYear = (hours: number) => hours * AUTOMATED_SHARE * WEEKS_PER_YEAR;

/** What a year of time back is worth at `rate` dollars an hour. */
export const valueYear = (hours: number, rate: number) => hoursBackYear(hours) * rate;
