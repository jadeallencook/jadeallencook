// The story behind /ai-for-dev-teams/real-example: one real afternoon,
// December 4, 2026 (Pacific time). Sources, so every line can be checked:
// - The Discord messages themselves (main channel + the "AI Engineer" and
//   "Homepage" threads). Quotes are lightly trimmed for length; facts,
//   numbers and times are unchanged.
// - GitHub: PR #81 (opened 1:37 PM, review requested from Jade 1:37 PM,
//   conflict fix 0e320a4 at 2:48 PM, merged by Jade 2:50 PM) and PR #76
//   (Jade's "Fix these:" comment with 3 screenshots at 3:02 PM, fix commit
//   c060893 at 3:05 PM).
// - PR #82 (opened 2:29 PM, merged by Jade 2:34 PM; Jade's message 2:25 PM,
//   "Live ✅" 2:42 PM) and Jade's 3:07 PM message that started this page.
// - second-brain "Requests Log.md", 2026-12-04 entries 13:26 to 15:07.
// Rules: no employer name, no client names, no private repo links, no
// channel IDs. The assistant is always "Jade's AI assistant".

export const STAGES = ['Idea', 'Decision', 'Spec', 'Draft PR', 'Review', 'Merged', 'Live'] as const;
export type Stage = (typeof STAGES)[number];

/** A paragraph, or a numbered list. */
export type Block = string | { list: string[] };

export interface Message {
  /** `event` = something that happened on GitHub, not a chat message. */
  from: 'jade' | 'ai' | 'event';
  time: string;
  /** Describes an image the sender attached (shown as an attachment card). */
  attachment?: string;
  body: Block[];
}

export interface Note {
  text: string;
  href?: string;
  /** Link text, when the note has a link. */
  linkText?: string;
  /** Umami `pr` value for the link (realex-pr-link). */
  pr?: string;
}

/** The tools in the story, with how they're used. Order = toolkit order. */
export const TOOLS = {
  Discord: 'One thread per idea or pull request. Jade asks, decides and approves from his phone.',
  GitHub: 'Every change is a draft pull request. Jade reviews and comments there, and watchers wake the assistant within about 2 minutes of a merge or a comment.',
  Vercel: 'Every pull request gets a live preview link, so Jade reviews the real page, not screenshots.',
  Obsidian: 'Second Brain: shared markdown notes in a git repo that every agent reads and updates, so any agent can pick up where another left off.',
  'Claude Code': 'The assistant itself, plus the background agents it starts for longer jobs, each on its own branch.',
  Calendly: 'Booking pages are updated through the Calendly API, then wired into the site.',
  Gmail: 'Website form leads are watched for and posted to Discord within about 2 minutes.',
  Umami: 'Cookieless analytics, with an event on every button, so we can see what people use.',
} as const;
export type Tool = keyof typeof TOOLS;

export interface Step {
  stage: Stage;
  /** Tools used in this step (chips in the side rail). */
  tools: Tool[];
  time: string;
  title: string;
  /** Short label for which pull request this part of the story is about. */
  chapter: string;
  messages: Message[];
  behind: Note[];
}

export const PR_81 = 'https://github.com/jadeallencook/jadeallencook/pull/81';
export const PR_82 = 'https://github.com/jadeallencook/jadeallencook/pull/82';
export const PR_76 = 'https://github.com/jadeallencook/jadeallencook/pull/76';
const COMMIT_0E320A4 = `${PR_81}/commits/0e320a4`;
const COMMIT_C060893 = `${PR_76}/commits/c060893`;

const aiEngineerSteps: Step[] = [
  {
    stage: 'Idea',
    tools: ['Discord', 'Obsidian'],
    time: '1:26 PM',
    title: 'Jade asks a question',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'jade',
        time: '1:26 PM',
        body: [
          'Is there a name for the kind of work I’m doing right now? Frontend software engineer seems to fall a little short, don’t you think? I’m setting up agentic workflows across product, design, development and testing for software teams.',
        ],
      },
      {
        from: 'ai',
        time: '1:26 PM',
        body: [
          'Agreed, “frontend engineer” undersells it. No single name has settled yet, but these are the ones people use:',
          {
            list: [
              'AI engineer: the broadest, and recruiters know it',
              'Forward-deployed engineer: works inside a team to make AI actually work there',
              'Agentic workflow architect: the most exact for agents across product, design, dev and QA',
              'Context engineering: the skill underneath. Great in copy, but not a title',
              'AI enablement: the in-house version',
            ],
          },
          'My pick for your headline: “AI-native product engineer.” Keep frontend and accessibility as the specialty underneath.',
        ],
      },
    ],
    behind: [
      { text: 'Logged the question in the shared Requests Log, so any agent can pick up the thread later' },
      { text: 'Offered to roll whichever title Jade picks into the site as one pull request' },
    ],
  },
  {
    stage: 'Decision',
    tools: ['Discord', 'Claude Code'],
    time: '1:29 PM',
    title: 'Jade picks the title',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'jade',
        time: '1:29 PM',
        body: [
          'I like it. Maybe we should say AI Engineer now. I’d also like to sprinkle the other words into the copy. I’ll update my LinkedIn. Got any other headline suggestions?',
        ],
      },
      {
        from: 'ai',
        time: '1:30 PM',
        body: [
          'AI Engineer it is. Here are 5 LinkedIn headlines, all under the 220-character limit. My pick is #1:',
          '“AI Engineer · Agentic workflows for software teams · 15+ years building accessible frontends at Apple, Google Cloud, PlayStation”',
          'On the site, I’ll open one PR that makes AI Engineer the headline title and works the other terms into the copy where they fit.',
        ],
      },
    ],
    behind: [
      { text: 'Opened a Discord thread just for this, so the whole initiative stays in one place' },
      { text: 'Started a background agent on a new branch for the site change' },
    ],
  },
  {
    stage: 'Spec',
    tools: ['Discord', 'Claude Code'],
    time: '1:32 PM',
    title: 'The plan takes shape',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'jade',
        time: '1:32 PM',
        body: [
          'Should we update the website copy to match? I don’t want to skip over my software engineering background, or all the frontend interfaces I’ve built. And I want to highlight accessibility, because it says I can build interfaces that work for everyone. Good design is accessible design. You see how all this comes together?',
        ],
      },
      {
        from: 'ai',
        time: '1:32 PM',
        body: [
          'Yes, and it’s a strong story. Each layer earns the next:',
          {
            list: [
              'AI Engineer: agentic workflows across product, design, dev and testing',
              'Built on 15+ years of software engineering: you know how real teams ship',
              'Deep frontend: interfaces people actually use, for Apple, Google Cloud and PlayStation',
              'Accessibility as the through-line: good design is accessible design',
            ],
          },
          'I’ve widened the site PR to tell it in that order. Your line goes somewhere prominent.',
        ],
      },
    ],
    behind: [
      { text: 'Widened the background agent’s brief to tell the 4-layer story' },
      { text: 'Wrote the story order into the site’s own docs, so future agents keep it' },
    ],
  },
  {
    stage: 'Decision',
    tools: ['Discord'],
    time: '1:33 PM',
    title: 'Jade writes his headline',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'jade',
        time: '1:33 PM',
        body: [
          'Cool. Work on that PR and I’ll update my headline on LinkedIn. I’m thinking something like: “AI Engineer | Agentic Workflows For Software Teams | 15+ Years Building Accessible Frontends at Apple, Google Cloud, PlayStation.” What do you think?',
        ],
      },
      {
        from: 'ai',
        time: '1:33 PM',
        body: [
          'Love it. It leads with the title, and at 125 characters it fits on one line in most LinkedIn search results. One tiny nit: lowercase “for,” to match “at.” I’ll use the same line on the site so LinkedIn and the site match.',
        ],
      },
    ],
    behind: [
      { text: 'Put the exact headline in one file that feeds the footer, /about and the search data, so it’s a one-line change later' },
    ],
  },
  {
    stage: 'Draft PR',
    tools: ['Claude Code', 'GitHub', 'Vercel', 'Calendly', 'Umami'],
    time: '1:37 PM',
    title: 'A draft pull request',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'event',
        time: '1:37 PM',
        body: ['Jade’s AI assistant opened draft PR #81 and requested Jade’s review'],
      },
      {
        from: 'ai',
        time: '1:48 PM',
        body: [
          'The AI Engineer PR is ready to review (PR #81), with a preview link.',
          {
            list: [
              '/software-engineering: the new title, and your line “Good design is accessible design.”',
              '/about, the homepage and /ai-for-dev-teams tell the same 4-layer story',
              'Every dev-teams button now books the new 20-minute call',
            ],
          },
          'Checks: 0 accessibility errors, and nothing overflows from 320 to 1440 wide, in light or dark.',
        ],
      },
    ],
    behind: [
      { text: 'Background agent: edited 4 pages, plus the footer and the search data' },
      { text: 'Ran axe on all 4 pages, light and dark: 0 violations' },
      { text: 'Checked 4 widths, 320 to 1440, light and dark: no overflow' },
      { text: 'Created the new 20-minute dev-teams call through the Calendly API (Jade said “make the changes” at 1:35 PM), then pointed every dev-teams button at it' },
      { text: 'Kept the Umami click events on every call button' },
      { text: 'Opened a draft PR, reviewer: Jade.', href: PR_81, linkText: 'See PR #81', pr: '81' },
    ],
  },
  {
    stage: 'Review',
    tools: ['Discord', 'GitHub'],
    time: '2:41 PM',
    title: 'Another PR lands first',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'jade',
        time: '2:41 PM',
        body: ['Can you send me links to pull requests ready to merge?'],
      },
      {
        from: 'ai',
        time: '2:42 PM',
        body: [
          'All of these are finished, the checks pass, and none of them conflict. #81 is in the list: the AI Engineer title plus the 20-minute dev-teams call. After each merge, I’ll check the live site and fix any small conflicts left in the others.',
        ],
      },
      {
        from: 'event',
        time: '2:45 PM',
        body: ['Jade merged PR #74. Now #81 conflicts with it in one file, nav-links.ts'],
      },
      {
        from: 'event',
        time: '2:48 PM',
        body: ['Jade’s AI assistant resolved the conflict on #81 and kept both changes'],
      },
    ],
    behind: [
      { text: 'Both PRs touched the list of call buttons. Kept both: the new 20-minute dev-teams call and the shared 15-minute nav button.', href: COMMIT_0E320A4, linkText: 'See commit 0e320a4', pr: '81' },
      { text: 'Re-checked that every dev-teams button still books the 20-minute call' },
    ],
  },
  {
    stage: 'Merged',
    tools: ['GitHub'],
    time: '2:50 PM',
    title: 'Jade merges',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'event',
        time: '2:50 PM',
        body: ['Jade marked PR #81 ready and merged it'],
      },
    ],
    behind: [
      { text: 'The assistant can open and update pull requests. It never merges. That part is always Jade.' },
      { text: 'Merged PR #81.', href: PR_81, linkText: 'See PR #81', pr: '81' },
    ],
  },
  {
    stage: 'Live',
    tools: ['Discord', 'Obsidian'],
    time: '2:51 PM',
    title: 'Checked on the live site',
    chapter: 'The AI Engineer title, PR #81',
    messages: [
      {
        from: 'ai',
        time: '2:51 PM',
        body: [
          'AI Engineer is live 🎉 I checked it on the live site:',
          {
            list: [
              '/software-engineering: the new title, the “Good design is accessible design” line and the new share image',
              '/about and the search data say AI Engineer',
              '/ai-for-dev-teams: every button books the new 20-minute call',
            ],
          },
          'Your LinkedIn headline and the site now match. Done, you can close this thread.',
        ],
      },
    ],
    behind: [
      { text: 'Checked production, not just the preview' },
      { text: 'From the first question to live: about an hour and a half (1:26 to 2:51 PM)' },
      { text: 'Logged it in the shared docs and marked the thread done' },
    ],
  },
];

const reviewSteps: Step[] = [
  {
    stage: 'Review',
    tools: ['GitHub', 'Discord', 'Claude Code'],
    time: '3:02 PM',
    title: 'Jade’s review comments, and a gap',
    chapter: 'Review comments, PR #76',
    messages: [
      {
        from: 'event',
        time: '3:02 PM',
        body: ['Jade commented on PR #76: “Fix these:” with 3 screenshots'],
      },
      {
        from: 'jade',
        time: '3:02 PM',
        body: ['Do you see I left comments on here? Do you have something to watch for comments on pull requests?'],
      },
      {
        from: 'ai',
        time: '3:03 PM',
        body: [
          'Seen your comments on #76 now, but no, nothing was watching PR comments. My watcher only checked for merges. I’m fixing that first, then the 3 issues:',
          {
            list: [
              'The dropdown arrow is jammed against the right edge',
              '“Free 15-minute call” breaks as “15- / minute” and the phone icon is squished into an oval',
              'The How-it-works step “Free 15-minute call” spills past its box',
            ],
          },
          'I’ll ping you when it’s ready for review.',
        ],
      },
    ],
    behind: [
      { text: 'Owned the miss: the comments sat there because nothing was watching for them' },
      { text: 'Built a new watcher that wakes the assistant within about 2 minutes of a PR comment' },
    ],
  },
  {
    stage: 'Review',
    tools: ['GitHub', 'Vercel', 'Discord'],
    time: '3:05 PM',
    title: 'Fixed, and back to Jade',
    chapter: 'Review comments, PR #76',
    messages: [
      {
        from: 'event',
        time: '3:05 PM',
        body: ['Jade’s AI assistant pushed commit c060893 to PR #76'],
      },
      {
        from: 'ai',
        time: '3:05 PM',
        body: [
          'Your 3 comments on PR #76 are fixed:',
          {
            list: [
              'The dropdown arrow has breathing room from the edge',
              'The phone icon is a proper rounded square again, and “15-minute” never splits at the hyphen',
              'Step 1’s tab now says “Free call,” and on very small phones the number circles hide so every label fits',
            ],
          },
          'Checked from 320 to 1440 wide. PR comments now wake me up within about 2 minutes, so you can leave feedback there too.',
        ],
      },
    ],
    behind: [
      { text: 'Fixed all 3 spots in one commit.', href: COMMIT_C060893, linkText: 'See commit c060893', pr: '76' },
      { text: 'Under 4 minutes from Jade’s comment (3:02 PM) to the fix being pushed (3:05 PM), new watcher included' },
      { text: 'Back in Jade’s hands for review.', href: PR_76, linkText: 'See PR #76', pr: '76' },
    ],
  },
];

// The opener: the nav menu fix (PR #82). Pending Jade's final OK; to drop it,
// set SHOW_NAV_OPENER to false.
export const SHOW_NAV_OPENER = true;
const NAV_CHAPTER = 'The nav menu, PR #82';
const navSteps: Step[] = [
  {
    stage: 'Idea',
    tools: ['Discord'],
    time: '2:25 PM',
    title: 'A gripe, with a screenshot',
    chapter: NAV_CHAPTER,
    messages: [
      {
        from: 'jade',
        time: '2:25 PM',
        attachment: 'Screenshot: the Services menu, its links squeezed into two columns',
        body: ['I don’t like how these are all squished in here. Would be better if each one had its own line.'],
      },
    ],
    behind: [
      { text: 'Opened a Discord thread for the fix' },
      { text: 'Found the menu’s code (desktop-nav-menu.tsx) and the two-column layout causing it' },
    ],
  },
  {
    stage: 'Draft PR',
    tools: ['Claude Code', 'GitHub', 'Vercel'],
    time: '2:29 PM',
    title: 'Fixed in a draft PR',
    chapter: NAV_CHAPTER,
    messages: [
      {
        from: 'event',
        time: '2:29 PM',
        body: ['Jade’s AI assistant opened draft PR #82 and requested Jade’s review'],
      },
      {
        from: 'ai',
        time: '2:29 PM',
        body: [
          'Fixed in PR #82, with a preview link. Every top-menu dropdown (Services, Projects, Contact, Connect) is now one column. Each item gets its own line and never wraps. The phone menu was already like this, so it’s unchanged.',
        ],
      },
    ],
    behind: [
      { text: 'Changed one file, the menu component: 3 lines added, 8 removed' },
      { text: 'Vercel built a preview of the real site for Jade to tap through' },
      { text: 'Opened a draft PR, reviewer: Jade.', href: PR_82, linkText: 'See PR #82', pr: '82' },
    ],
  },
  {
    stage: 'Review',
    tools: ['Vercel', 'Discord', 'Obsidian'],
    time: '2:32 PM',
    title: 'Jade reviews, and sets a new rule',
    chapter: NAV_CHAPTER,
    messages: [
      {
        from: 'jade',
        time: '2:32 PM',
        body: [
          'This looks good. In the future though, you don’t need to send me photos if there’s a preview link. Or put images in the pull requests. Would that save us on tokens?',
        ],
      },
      {
        from: 'ai',
        time: '2:32 PM',
        body: [
          'Yes, good call. It’ll save a real chunk. From now on, PRs and Discord updates get the PR link and a direct preview link, no screenshot uploads. I’ll still look at pages myself to check my work. Updating my notes now so every agent follows it.',
        ],
      },
    ],
    behind: [
      { text: 'Wrote the new rule into the shared notes (Second Brain), so every agent follows it from now on' },
    ],
  },
  {
    stage: 'Merged',
    tools: ['GitHub'],
    time: '2:34 PM',
    title: 'Jade merges',
    chapter: NAV_CHAPTER,
    messages: [
      {
        from: 'event',
        time: '2:34 PM',
        body: ['Jade marked PR #82 ready and merged it'],
      },
    ],
    behind: [{ text: 'Nine minutes from the screenshot to merged (2:25 to 2:34 PM)' }],
  },
  {
    stage: 'Live',
    tools: ['Discord'],
    time: '2:42 PM',
    title: 'Live',
    chapter: NAV_CHAPTER,
    messages: [
      {
        from: 'ai',
        time: '2:42 PM',
        body: ['Live ✅ I checked jadeallencook.com: every dropdown now shows one item per line. Done, you can close this thread.'],
      },
    ],
    behind: [
      { text: 'Checked production, not just the preview' },
      { text: 'About 17 minutes from gripe to verified live (2:25 to 2:42 PM)' },
    ],
  },
];

// The close: the message that started this page.
const closingSteps: Step[] = [
  {
    stage: 'Idea',
    tools: ['Discord', 'Claude Code'],
    time: '3:07 PM',
    title: 'The next idea: this page',
    chapter: 'This page',
    messages: [
      {
        from: 'jade',
        time: '3:07 PM',
        body: [
          'Would be cool if we had a page to show off how this is working. We brainstormed, I made a decision, you wrote the spec, I approved or we talked it over, you drafted a pull request, I reviewed it. That way we have a page that shows people a real-world example of how this works. What do you think?',
        ],
      },
      {
        from: 'ai',
        time: '3:08 PM',
        body: [
          'Love it. Not a diagram of how it could work, but a receipt of how it did work, with links people can click. I’ll build it as an interactive replay, keep every fact true, and post the preview link in this thread.',
        ],
      },
    ],
    behind: [
      { text: 'Opened a Discord thread for this page' },
      { text: 'Started a background agent on a draft PR. You’re looking at the result.' },
    ],
  },
];

export const steps: Step[] = [
  ...(SHOW_NAV_OPENER ? navSteps : []),
  ...aiEngineerSteps,
  ...reviewSteps,
  ...closingSteps,
];

/** Plain text of a message, for the live region. */
export function messageText(m: Message): string {
  const text = m.body.map((b) => (typeof b === 'string' ? b : b.list.join('. '))).join(' ');
  return m.attachment ? `(${m.attachment}) ${text}` : text;
}
