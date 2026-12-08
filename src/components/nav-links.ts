export interface NavLink {
  label: string;
  href: string;
  /** Umami event name for clicks (data-umami-event). See documentation/analytics-events.md. */
  umamiEvent?: string;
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

export const resumeLink: NavLink = {
  label: 'Download My Resume',
  href: 'https://docs.google.com/document/d/1u_Nt4nNpvNyrSYuzycSSUmB2mbTVSvcCB64o1D4Vkxg',
};

export const navGroups: NavGroup[] = [
  {
    label: 'Services',
    items: [
      { label: 'Get Hours Back: How It Works', href: '/time-back' },
      { label: 'AI Workflows for Dev Teams', href: '/ai-for-dev-teams' },
      { label: 'See a Real Example', href: '/ai-for-dev-teams/real-example', umamiEvent: 'nav-real-example' },
      // Jade 2026-12-05: "I'm not seeing these pages in the navigation bar".
      { label: 'Content for Small Businesses', href: '/content-for-small-businesses', umamiEvent: 'nav-smallbiz-content' },
      { label: 'Product Videos for Startups', href: '/content-creation-for-startups', umamiEvent: 'nav-startup-videos' },
      { label: 'Brand Partnerships', href: '/brand-partnerships', umamiEvent: 'nav-brand-partnerships' },
      {
        label: 'Software Engineering',
        href: '/software-engineering',
      },
    ],
  },
  {
    label: 'Projects',
    items: [
      { label: 'Games', href: '/games' },
      { label: 'Community', href: '/community' },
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
