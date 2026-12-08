import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { aboutLink, blogLink, isExternalNavLink, navGroups, projectsLink } from './nav-links';

export function MobileNavAccordion() {
  return (
    <>
    <Accordion>
      {navGroups.map((group) => (
        <AccordionItem key={group.label} value={group.label}>
          <AccordionTrigger>{group.label}</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={isExternalNavLink(item.href) ? '_blank' : undefined}
                    rel={
                      isExternalNavLink(item.href)
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="text-sm text-foreground"
                    data-umami-event={item.umamiEvent}
                    data-umami-event-place={item.umamiEvent ? 'mobile' : undefined}
                  >
                    {item.label}
                    {item.description && (
                      <span className="block text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    {/* Projects, About and Blog are one page each, so they're plain links styled like group rows. */}
    <a
      href={projectsLink.href}
      data-umami-event={projectsLink.umamiEvent}
      data-umami-event-place="mobile"
      className="flex items-center border-t border-border py-4 text-sm font-medium text-foreground hover:underline"
    >
      {projectsLink.label}
    </a>
    <a
      href={aboutLink.href}
      className="flex items-center border-t border-border py-4 text-sm font-medium text-foreground hover:underline"
    >
      {aboutLink.label}
    </a>
    <a
      href={blogLink.href}
      data-umami-event={blogLink.umamiEvent}
      data-umami-event-place="mobile"
      className="flex items-center border-t border-border py-4 text-sm font-medium text-foreground hover:underline"
    >
      {blogLink.label}
    </a>
    </>
  );
}
