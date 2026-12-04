// "Hours your team gets back" math for /ai-for-dev-teams. Shared by the
// server render (the default result, so it's right before JS loads) and the
// calculator's browser script, so both always show the same numbers.
//
// Source: second-brain offer-ai-workflows-for-software-teams.md, section 6.5
// ("conservative by default, e.g. a 20% cut in review time, not 50%").
// Every assumption below is printed on the page next to the result.
import { WEEKS_PER_MONTH } from './time-back-math';

export { WEEKS_PER_MONTH };

/** Share of human review time the review + screenshot bots save. */
export const REVIEW_CUT = 0.2;
/** Minutes a person spends writing notes for one release by hand. */
export const RELEASE_NOTES_MINUTES = 60;
/** Share of that the drafted notes save (a person still edits them). */
export const RELEASE_NOTES_CUT = 0.75;
/** Hours a new hire saves getting to a first merged PR (2 working days). */
export const ONBOARDING_HOURS_PER_HIRE = 16;
/** Minutes a week each engineer stops spending re-explaining context and triaging. */
export const CONTEXT_MINUTES_PER_ENGINEER_WEEK = 15;

export interface TeamInputs {
  engineers: number;
  prsPerWeek: number;
  reviewMinutes: number;
  releasesPerMonth: number;
  hiresPerYear: number;
  hourlyCost: number;
}

export const DEFAULT_INPUTS: TeamInputs = {
  engineers: 12,
  prsPerWeek: 40,
  reviewMinutes: 30,
  releasesPerMonth: 4,
  hiresPerYear: 3,
  hourlyCost: 100,
};

export interface SliderSpec {
  key: keyof TeamInputs;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  /** Shown after the value, e.g. "engineers". */
  unit: string;
  prefix?: string;
}

export const SLIDERS: SliderSpec[] = [
  { key: 'engineers', label: 'Engineers on the team', hint: 'Everyone who writes or reviews code.', min: 2, max: 60, step: 1, unit: 'engineers' },
  { key: 'prsPerWeek', label: 'Pull requests a week', hint: 'Across the whole team.', min: 5, max: 200, step: 5, unit: 'PRs' },
  { key: 'reviewMinutes', label: 'Review time per PR', hint: 'All reviewers combined.', min: 5, max: 120, step: 5, unit: 'min' },
  { key: 'releasesPerMonth', label: 'Releases a month', hint: 'Each one needs notes.', min: 0, max: 30, step: 1, unit: 'releases' },
  { key: 'hiresPerYear', label: 'New engineers a year', hint: 'Hires and transfers in.', min: 0, max: 20, step: 1, unit: 'hires' },
  { key: 'hourlyCost', label: 'Loaded cost per engineer hour', hint: 'Salary, benefits and overhead.', min: 50, max: 250, step: 5, unit: 'an hour', prefix: '$' },
];

export interface Breakdown {
  key: 'review' | 'context' | 'onboarding' | 'releases';
  label: string;
  hours: number;
}

/** Hours a month back, by source, rounded to one decimal. */
export function hoursBack(input: TeamInputs): Breakdown[] {
  const review = ((input.prsPerWeek * input.reviewMinutes * REVIEW_CUT) / 60) * WEEKS_PER_MONTH;
  const context = ((input.engineers * CONTEXT_MINUTES_PER_ENGINEER_WEEK) / 60) * WEEKS_PER_MONTH;
  const onboarding = (input.hiresPerYear * ONBOARDING_HOURS_PER_HIRE) / 12;
  const releases = (input.releasesPerMonth * RELEASE_NOTES_MINUTES * RELEASE_NOTES_CUT) / 60;
  return [
    { key: 'review', label: 'Code review', hours: review },
    { key: 'context', label: 'Context and triage', hours: context },
    { key: 'onboarding', label: 'Onboarding', hours: onboarding },
    { key: 'releases', label: 'Release notes', hours: releases },
  ];
}

export const totalHours = (parts: Breakdown[]) => parts.reduce((sum, p) => sum + p.hours, 0);

/** 40-hour engineer weeks a year. */
export const engineerWeeksYear = (hoursPerMonth: number) => (hoursPerMonth * 12) / 40;

/** What a year of those hours is worth, rounded to the nearest $100 (it's an estimate). */
export const yearValue = (hoursPerMonth: number, hourlyCost: number) =>
  Math.round((hoursPerMonth * hourlyCost * 12) / 100) * 100;
