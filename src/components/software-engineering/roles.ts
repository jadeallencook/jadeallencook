// /software-engineering experience data: one source for the experience
// explorer, the skills section's "where I used it" links and the page's
// JSON-LD.
//
// Sources, nothing else:
// - Jade's résumé (the Google Doc behind "Download my résumé"): dates,
//   employer, contract agency, location, work mode and stack.
// - The page's earlier accordion copy (experience-accordion.tsx, removed in
//   the 2026-12 refresh): the longer stories under "Read the full story".
// - second-brain offer-ai-workflows-for-software-teams.md "Safe claims" for
//   the enterprise AI assistant. The company stays unnamed (NDA).
//
// Wording rules: Google is "ML data-labeling tools for Google Cloud", never
// "AI infrastructure at Google". No em dashes (verbal-branding.md).

export interface Role {
  /** Used for ids (#role-<id>) and the Umami `role` property. */
  id: string;
  /** Tab label in the chart. */
  name: string;
  /** Panel heading. */
  title: string;
  /** One line under the heading. */
  role: string;
  /** Printed dates, e.g. "Apr 2024 – Jan 2025". */
  dates: string;
  /** Chart bar, in fractional years (2019.5 = July 2019). */
  start: number;
  end: number;
  /** Bar runs past the axis or its end isn't known (dashed end). */
  openEnded?: boolean;
  /** "Contract · Remote · San Mateo, CA" */
  meta: string;
  summary: string;
  highlights: string[];
  /** A real number worth pulling out, if there is one. */
  stat?: { value: string; label: string };
  stack: string[];
  /** Longer first-person story (the old accordion copy), shown on demand. */
  story?: { heading?: string; paragraphs: string[] }[];
  links?: { label: string; href: string }[];
  /** For JSON-LD alumniOf. Omit for the unnamed company. */
  organization?: string;
}

// Newest first, like a résumé.
export const roles: Role[] = [
  {
    id: 'ai-assistant',
    name: 'Enterprise AI assistant',
    title: 'An internal AI assistant',
    role: 'Frontend lead, at a major enterprise software company',
    dates: 'Most recent',
    start: 2025.1,
    end: 2026,
    openEnded: true,
    meta: 'Built on LangChain',
    summary:
      'I led the frontend of an internal AI assistant, built on LangChain, used by thousands of employees at a major enterprise software company.',
    highlights: [
      'Led the frontend of an assistant used by thousands of employees.',
      'Hands-on with agentic workflows, context engineering and evals in LangSmith.',
      'Worked with persistent context docs, the same approach I now set up for software teams.',
    ],
    stat: { value: '1,000s', label: 'of employees using it' },
    stack: ['LangChain', 'LangSmith evals', 'Agentic workflows', 'Context engineering'],
    links: [{ label: 'How I use agents with dev teams now', href: '/ai-for-dev-teams' }],
  },
  {
    id: 'playstation',
    name: 'PlayStation',
    title: 'PlayStation',
    role: 'Software engineer, with a focus on accessibility',
    dates: 'Apr 2024 – Jan 2025',
    start: 2024.25,
    end: 2025.05,
    meta: 'Contract via Alpha Net · Remote · San Mateo, CA',
    summary:
      'A small frontend team on the PlayStation website. I led the accessibility work and helped build the “End of Year Wrap-Up” experience.',
    highlights: [
      'Led accessibility: tested components with screen readers and worked to WCAG 2.2.',
      'Helped move the site from jQuery to Next.js.',
      'Set up Storybook and built React components on design tokens and Tailwind.',
      'Worked with designers on inclusive design, and made short videos to teach accessibility across teams.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Redux', 'WCAG 2.2'],
    organization: 'PlayStation',
  },
  {
    id: 'apple',
    name: 'Apple',
    title: 'Apple',
    role: 'Software engineer on the marketing communications team',
    dates: 'Mar 2022 – Sep 2023',
    start: 2022.17,
    end: 2023.67,
    meta: 'Contract via Pinnacle Group · Remote · Cupertino, CA',
    summary:
      'On Apple’s MARCOM team I built on-device applications for flagship product releases, working with product, design, QA and backend teams.',
    highlights: [
      'Led the team’s coding guidelines and standards.',
      'Moved the codebase to functional components and custom hooks.',
      'Made video tutorials so short-term contractors could get started faster.',
      'Estimated honestly, and found other ways to hit accelerated deadlines.',
    ],
    stat: { value: '18', label: 'months on the team' },
    stack: ['React', 'TypeScript', 'Emotion', 'SCSS', 'Storybook', 'Redux'],
    organization: 'Apple',
  },
  {
    id: 'precor',
    name: 'Precor',
    title: 'Precor',
    role: 'Software engineer leading the treadmill UI Storybook',
    dates: 'May 2022 – Jan 2023',
    start: 2022.33,
    end: 2023.0,
    meta: 'Contract via Cellar Door Media · Remote · Gig Harbor, WA',
    summary:
      'I led a small team building the Storybook for the interface that runs on Precor treadmills.',
    highlights: [
      'Configured Storybook, wrote the guidelines and ran the component migration, from tickets and estimates to code review.',
      'Synced design tokens between teams and set up CI/CD.',
      'Wrote GraphQL queries for product information on the treadmill’s operating system.',
    ],
    stack: ['React', 'TypeScript', 'Styled Components', 'Storybook', 'GraphQL'],
    organization: 'Precor',
  },
  {
    id: 'clear',
    name: 'CLEAR',
    title: 'CLEAR',
    role: 'Software engineer leading the enrollment portal frontend',
    dates: 'Nov 2020 – Jun 2021',
    start: 2020.83,
    end: 2021.45,
    meta: 'Contract via Precision Global Consulting · Remote · Houston, TX',
    summary:
      'I led the frontend of CLEAR’s web portal for enrolling, renewing and scheduling biometric scanning appointments.',
    highlights: [
      'Set up CI/CD with GitHub Actions and AWS.',
      'Made architecture calls that cut technical debt, with tests in Jest and Cypress.',
      'Designed and documented web services with OpenAPI.',
      'Fixed performance bottlenecks and browser compatibility issues.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'SCSS', 'Jest', 'Cypress', 'OpenAPI', 'GitHub Actions', 'AWS'],
    organization: 'CLEAR',
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    title: 'Google Cloud',
    role: 'Software engineer building ML data-labeling tools',
    dates: 'Jul 2019 – Feb 2020',
    start: 2019.5,
    end: 2020.1,
    meta: 'Contract via TechWorkers · Hybrid · Sunnyvale, CA',
    summary:
      'I built Angular components for Google Cloud’s data-labeling tools, which annotators used to prepare training data for machine learning models, years before the public AI boom.',
    highlights: [
      'Built components to label photos, video, audio and text quickly and accurately.',
      'Practiced test-driven development, with unit and integration tests on everything I shipped.',
      'Used REST APIs, RxJS Observables, protocol buffers, feature flags and A/B tests.',
      'Ran technical interviews for new engineers and led frontend code reviews.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Protocol Buffers', 'REST APIs', 'TDD'],
    story: [
      {
        paragraphs: [
          'After my time at Deseret News I felt ready for a new challenge. I was spending late nights studying JavaScript frameworks, algorithms and interview questions. That paid off when a recruiter from Google reached out after seeing my Angular work and an open-source project I had shared on LinkedIn. After a rigorous interview process I accepted a contract with Google Cloud and moved from Utah to California.',
          'The project focused on data-labeling tools used by annotators to prepare training data for machine learning models. We maintained our own design system and component library inside a large mono-repo that ran entirely in the cloud.',
          'It was my first time on a team of that size and structure. We worked in feature branches, reviewed each other’s code, followed agile practices and held daily stand-ups. Seeing a large group fully aligned on modern workflows gave me a clear picture of how big-tech engineering runs, and I was trusted to run hiring interviews and help onboard new teammates.',
        ],
      },
    ],
    organization: 'Google',
  },
  {
    id: 'deseret-news',
    name: 'Deseret News',
    title: 'Deseret News',
    role: 'Software engineer turning articles into interactives',
    dates: 'Oct 2017 – Feb 2019',
    start: 2017.75,
    end: 2019.1,
    meta: 'Full-time · Hybrid · Salt Lake City, UT',
    summary:
      'I worked with writers to turn stories into interactive pieces embedded right in the article, from small widgets to full React apps, read by hundreds of thousands of people.',
    highlights: [
      'Faces of Homicide, an interactive map of every homicide victim in Utah, tripled the article’s average engagement time and won an award.',
      'Built News Room, an Angular dashboard where writers build their own accessible charts, graphs and quizzes and copy an embed code.',
      'Built an Angular and Firebase dashboard so staff could digitize the Church Almanac.',
      'Owned each embed end to end: requirements, design, build, analytics, an accessibility audit and the deploy.',
    ],
    stat: { value: '3×', label: 'average engagement time on Faces of Homicide' },
    stack: ['React', 'Angular', 'TypeScript', 'Firebase', 'Webpack', 'Node.js'],
    story: [
      {
        paragraphs: [
          'After WaveOrtho reached a stable point and slowed development, I accepted an offer from Deseret News. They brought me on to create interactives that could be embedded directly into their articles. My role was to work with writers to understand the story, then design and build features that made the article more engaging and helped readers explore the data.',
          'The work ranged from small vanilla JavaScript widgets to full React applications. I bundled each project with Webpack so it could be injected into an article as a single file, and attached analytics events to see how readers used it. Among them were a guided meditation, a Bitcoin calculator that showed what an amount invested on a past date would be worth today, and a clickable image that revealed details about objects in a scene.',
          'One of the biggest was Faces of Homicide, an annual feature listing every homicide victim in Utah. I converted the spreadsheet of victims into JSON and built an interactive map and filters so readers could explore by location, weapon and age, and click into individual stories. It tripled the average engagement time for the article and won second place for “Online Special Package” from the Associated Press Association.',
          'I also built a CRUD dashboard with Angular and Firebase to help employees digitize the Church Almanac: Firebase authentication, database security rules, and APIs so staff could enter information and query the new database.',
          'News Room became a central tool for writers. Instead of going back and forth with the design team for a static image, they could log in, pick an interactive, enter their data, set the style and copy an embed code. Every embed followed brand guidelines and was fully interactive and accessible.',
          'Each embed was a small application with a full product lifecycle, seen by hundreds of thousands of readers and trusted to represent the Deseret News brand. That kind of ownership strengthened both my skills and my confidence to ship work that holds up in front of a wide audience.',
        ],
      },
    ],
    links: [
      {
        label: 'The award announcement',
        href: 'https://www.deseret.com/2019/3/12/20668131/deseret-news-wins-public-service-recognition-other-top-awards-in-regional-contest/',
      },
    ],
    organization: 'Deseret News',
  },
  {
    id: 'waveortho',
    name: 'WaveOrtho',
    title: 'WaveOrtho',
    role: 'Software engineer building interactive tools for orthodontists',
    dates: 'Sep 2015 – May 2017',
    start: 2015.67,
    end: 2017.4,
    meta: 'Full-time · Remote · Salt Lake City, UT',
    summary:
      'WaveOrtho is an application for orthodontists, built on FileMaker. I built the interactive web views that brought its features to life.',
    highlights: [
      'Built a tooth chart that tracks conditions and lets orthodontists draw wires between teeth, with a lot of JavaScript, math and geometry.',
      'Built a secure payment portal on Stripe’s API, and an interactive patient calendar.',
      'Redesigned the public website and sales funnel in Angular.',
      'Moved the team to GitHub and Slack.',
    ],
    stack: ['JavaScript', 'Angular', 'TypeScript', 'FileMaker', 'Stripe API'],
    story: [
      {
        paragraphs: [
          'WaveOrtho is packed with features like tooth charts, patient calendars and photo libraries. It ran on FileMaker, and while one developer handled the FileMaker side, my job was the interactive web views.',
          'The creative work I had done at Peacock Park Design became invaluable here. One of the hardest pieces was the tooth chart. It needed to track conditions like missing teeth, fillings and crowns, and let users draw lines between teeth to represent braces and wires.',
          'All the data lived in FileMaker, so I had to interpret its structure, show it in a clean interface, and save changes back. Every time I finished a feature I felt like I could build anything with code.',
        ],
      },
    ],
    organization: 'WaveOrtho',
  },
  {
    id: 'early-roles',
    name: 'Freelance and early roles',
    title: 'Freelance and my first roles',
    role: 'Imagine Marketing, Wysong, Peacock Park Design and Diib',
    dates: '2009 – 2015',
    start: 2009,
    end: 2015.6,
    meta: 'Michigan, then Salt Lake City · Freelancing since 2009',
    summary:
      'I started freelancing in high school, building sites for local restaurants and shops. Four roles followed, each one teaching me something the next one needed.',
    highlights: [
      'Imagine Marketing: WordPress client sites in HTML, CSS, PHP and jQuery, plus photo and video shoots.',
      'Wysong: high-traffic product pages that told a story, and my first team of developers.',
      'Peacock Park Design: highly custom, artistic sites, and filming a reality TV pilot around the country.',
      'Diib: my first SaaS dashboard, my first Angular, GitHub and Slack, and a tutorial video for every analytics insight.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'WordPress', 'Angular'],
    story: [
      {
        heading: 'Imagine Marketing',
        paragraphs: [
          'Fresh out of high school, I joined a small marketing company in Detroit. They had seen that I could program and had camera skills, so my work spanned web development and the occasional photo or video project. Most of it was maintaining client websites built on WordPress.',
          'This was long before GitHub became standard. I would connect through Dreamweaver, download the codebase, and work directly in HTML, CSS, PHP and vanilla JavaScript, with jQuery as the best tool around. I suspect those sites would still run exactly as they did. The work was mostly remote, and that independence became the foundation for how I’ve worked ever since.',
        ],
      },
      {
        heading: 'Wysong',
        paragraphs: [
          'After more freelancing, I joined Wysong, a company known for its pet products and loyal customers. It was my first onsite role, and their site got far more traffic than anything I had worked on. I built product pages that told a story and one-off informational pages, always responsive and interactive.',
          'For the first time I was part of a team of developers, with people to ask and learn from. Working within brand guidelines taught me the value of consistency and attention to detail.',
        ],
      },
      {
        heading: 'Peacock Park Design',
        paragraphs: [
          'The CEO of Peacock Park Design saw my video work and offered me my first salaried role, remote with a lot of travel. We flew around the United States filming a reality TV show pilot, and between trips I did product photography, video and web development.',
          'She was a gifted artist with a distinctive shabby chic style, and she wanted her websites to feel the same. That meant photographing ornate picture frames, cutting them out and laying them over image carousels, plus layered cutouts and animated elements. It felt closer to painting than coding, and it made standard web projects feel easy by comparison.',
        ],
      },
      {
        heading: 'Diib',
        paragraphs: [
          'Then I moved to Salt Lake City and joined Diib, a service that turned website analytics into plain-language reports. It was my first SaaS dashboard and my first time with Angular, GitHub on a team, and Slack every day. I built single-page views, customer information pages and a sign-up form.',
          'They valued my video skills too. For every analytics insight I wrote the script, checked it with product, then filmed and edited a tutorial. By the end I could walk someone through what a metric meant and how to improve it.',
        ],
      },
    ],
    links: [
      {
        label: 'Read the MLive article from 2010',
        href: 'https://www.mlive.com/living/bay-city/2010/12/meet_your_neighbor_jade_cook_b.html',
      },
    ],
  },
];

/** Side project that runs alongside the roles above (résumé: since 2022). */
export const communalists = {
  title: 'Lead developer, Communalists',
  dates: 'Since 2022',
  body: 'I lead development of Communalists, a platform that helps mutual aid groups organize. I own the architecture, turn what organizers need into tickets, and estimate them with the team.',
  href: '/community',
};

export const roleById = Object.fromEntries(roles.map((r) => [r.id, r])) as Record<string, Role>;
