import { useState } from 'react';
import { CaretDownIcon } from '@phosphor-icons/react';
import { primaryNavLinks } from './nav-links';

const rowLink = 'flex items-center py-4 text-sm font-medium text-foreground hover:underline';

// Rows: Software and Video are one toggle button each (aria-expanded) that
// reveals "All software/video" plus their pages; Projects, About and Blog are
// plain rows (Jade, 2026-12-08). The file name stays so imports don't change.
export function MobileNavAccordion() {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  return (
    <>
      {primaryNavLinks.map((link, i) => {
        const border = i === 0 ? '' : ' border-t border-border';
        if (!link.children) {
          return (
            <a
              key={link.href}
              href={link.href}
              data-umami-event={link.umamiEvent}
              data-umami-event-place={link.umamiEvent ? 'mobile' : undefined}
              className={`${rowLink}${border}`}
            >
              {link.label}
            </a>
          );
        }
        const isOpen = openLabel === link.label;
        const panelId = `nav-mobile-${link.label.toLowerCase()}-pages`;
        return (
          <div key={link.href} className={border.trim()}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenLabel(isOpen ? null : link.label)}
              className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
              <CaretDownIcon
                aria-hidden="true"
                className={`size-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <ul id={panelId} hidden={!isOpen} className="flex flex-col gap-1 pb-3 pl-4">
              <li>
                <a
                  href={link.href}
                  data-umami-event={link.umamiEvent}
                  data-umami-event-place="mobile"
                  className="block py-2 text-sm text-foreground hover:underline"
                >
                  All {link.label.toLowerCase()} <span aria-hidden="true">→</span>
                </a>
              </li>
              {link.children.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-umami-event={item.umamiEvent}
                    data-umami-event-place="mobile"
                    className="block py-2 text-sm text-foreground hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}
