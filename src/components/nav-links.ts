export interface NavLink {
  label: string;
  href: string;
  /** Umami event name for clicks (data-umami-event). See documentation/analytics-events.md. */
  umamiEvent?: string;
  /** One line shown under the label in the Services dropdown and phone menu. */
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavLink[];
}

export const primaryCtas = {
  contentShoot: {
    label: 'Book a Content Shoot',
    href: 'https://calendly.com/jadeallencook/educational-content-consultation',
  },
  recruiterCall: {
    label: 'Book a Recruiter Call',
    href: 'https://calendly.com/jadeallencook/recruit',
  },
};

// Free 15-minute consulting call: the main CTA across the site.
export const consultingCall: NavLink = {
  label: 'Book a free 15-minute call',
  href: 'https://calendly.com/jadeallencook/free-15-minute-call-get-time-back',
};

// The /ai-for-dev-teams free call (its own 20-minute Calendly event, Jade
// 2026-12-04). Every CTA on that page uses it; other pages keep consultingCall.
export const devTeamsCall: NavLink = {
  label: 'Free 20-min call',
  href: 'https://calendly.com/jadeallencook/free-20-minute-call-ai-workflows-for-your-dev-team',
};

// Short label for the nav's highlighted top-right button (default on every page).
export const consultingCallNav: NavLink = {
  label: 'Free 15-min call',
  href: consultingCall.href,
};

// The /about page: a top-level nav link (desktop + mobile) and the footer.
export const aboutLink: NavLink = { label: 'About', href: '/about' };

// The blog: a top-level nav link next to About (desktop + mobile) and the
// footer (Jade, 2026-12-04: he couldn't find the first post).
export const blogLink: NavLink = { label: 'Blog', href: '/blog', umamiEvent: 'nav-blog' };

// /projects: a plain top-level nav link, like About and Blog (Jade, 2026-12-08).
// It replaced the Projects dropdown (Games, Community); the page lists both.
export const projectsLink: NavLink = { label: 'Projects', href: '/projects', umamiEvent: 'nav-projects' };

export const resumeLink: NavLink = {
  label: 'Download My Resume',
  href: 'https://docs.google.com/document/d/1u_Nt4nNpvNyrSYuzycSSUmB2mbTVSvcCB64o1D4Vkxg',
};

export const navGroups: NavGroup[] = [
  {
    label: 'Services',
    // Two hubs, not seven pages (Jade, 2026-12-08). Each hub (/software,
    // /video) helps visitors pick the right page. The old items are linked
    // from the hubs and the footer's Other work.
    items: [
      {
        label: 'Software',
        href: '/software',
        description: 'Engineering, AI workflows and getting hours back',
        umamiEvent: 'nav-software',
      },
      {
        label: 'Video',
        href: '/video',
        description: 'Content, product videos and partnerships',
        umamiEvent: 'nav-video',
      },
    ],
  },
];

// Contact and Connect left the top nav (Jade, 2026-12-08). They live in the
// footer (Contact and Follow columns) and the nav keeps the call button.
// Pages and the Person schema still read email and socials from here.
export const contactGroup: NavGroup = {
  label: 'Contact',
  items: [
    { label: '(510) 255-5233', href: 'tel:+1-510-255-5233' },
    {
      label: 'jadeallencook@protonmail.com',
      href: 'mailto:jadeallencook@protonmail.com',
    },
  ],
};

export const connectGroup: NavGroup = {
  label: 'Connect',
  items: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jadeallencook/' },
    { label: 'GitHub', href: 'https://github.com/jadeallencook' },
    { label: 'YouTube', href: 'https://www.youtube.com/jadeallencook' },
    {
      label: 'Bluesky',
      href: 'https://bsky.app/profile/jadeallencook.bsky.social',
    },
    { label: 'Instagram', href: 'https://www.instagram.com/jadeallencook/' },
    { label: 'Twitter', href: 'https://x.com/jadeallencook' },
    { label: 'Tumblr', href: 'https://jadeallencook.tumblr.com' },
    { label: 'Facebook', href: 'https://www.facebook.com/jadeallencook' },
    { label: 'Threads', href: 'https://www.threads.com/@jadeallencook' },
  ],
};

// Every group, nav or not, for lookups by label.
export const linkGroups: NavGroup[] = [...navGroups, contactGroup, connectGroup];

export function isExternalNavLink(href: string): boolean {
  return href.startsWith('http');
}
