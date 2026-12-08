// Jade's professional title and one-line headline (Jade, 2026-12-05:
// "Software Engineer" leads, because software engineering is his deepest
// experience; agentic workflows for software teams is the focus, frontend and
// accessibility stay as the specialty. This replaced "AI Engineer", from
// 2026-12-04). On 2026-12-08 Jade switched the site-wide title (the Person
// schema's jobTitle and the footer line) to software engineer & content
// creator; HEADLINE still matches LinkedIn. Change them here: the site-wide Person schema, the footer and
// the /about and /software-engineering pages read from this file.

/** The short title, for tight spots like the /about facts list. */
export const JOB_TITLE = 'Software Engineer';

/** The full title: the Person schema's jobTitle and page headings. */
export const TITLE_LINE = 'Software Engineer & Content Creator';

/** The footer's one line under the copyright. */
export const FOOTER_TITLE = 'Software engineer & content creator';

/**
 * The one-liner, for places a single line fits (the Person schema
 * description). Matches Jade's LinkedIn headline exactly (2026-12-05).
 */
export const HEADLINE =
  'Software Engineer | Agentic Workflows for Software Teams | 15+ Years Building Accessible Frontends at Apple, Google Cloud, PlayStation';

/** The Person schema's knowsAbout, the same on every page. */
export const KNOWS_ABOUT = [
  'Software engineering',
  'Agentic workflows',
  'Context engineering',
  'Model Context Protocol (MCP)',
  'Developer productivity',
  'Frontend development',
  'Web accessibility',
];

/**
 * The homepage hero (Jade, 2026-12-08). The headline and the subline together
 * read "Practical ideas, made beautiful. Apps, videos, and the stories behind
 * them." The subline is styled smaller; keep the words exact.
 */
export const HOME_HEADLINE = 'Practical ideas, made beautiful.';
export const HOME_SUBLINE = 'Apps, videos, and the stories behind them.';

/** The homepage hero's intro paragraph. */
export const HOME_INTRO =
  'I\u2019ve been building software since 2008, with teams at Apple, Google Cloud and PlayStation. When I\u2019m not at a keyboard, I\u2019m usually behind a camera. Code and film feel like the same craft to me: an idea, shaped with care, made into something people can use, watch and feel. Have a look around and find what brought you here.';
