import { primaryNavLinks } from './nav-links';

// Plain links only, styled as rows: Software, Video, Projects, About, Blog
// (Jade, 2026-12-08). The file name stays so imports don't change.
export function MobileNavAccordion() {
  return (
    <>
      {primaryNavLinks.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          data-umami-event={link.umamiEvent}
          data-umami-event-place={link.umamiEvent ? 'mobile' : undefined}
          className={`flex items-center py-4 text-sm font-medium text-foreground hover:underline${i === 0 ? '' : ' border-t border-border'}`}
        >
          {link.label}
        </a>
      ))}
    </>
  );
}
