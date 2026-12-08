import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from './ui/navigation-menu';
import { aboutLink, blogLink, isExternalNavLink, navGroups, projectsLink } from './nav-links';

export function DesktopNavMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {navGroups.map((group) => (
          <NavigationMenuItem key={group.label}>
            <NavigationMenuTrigger>{group.label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              {/* One item per line, each on a single line (Jade, 2026-12-04). */}
              <ul className="flex w-max min-w-56 flex-col gap-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <NavigationMenuLink
                      href={item.href}
                      closeOnClick
                      data-umami-event={item.umamiEvent}
                      data-umami-event-place={item.umamiEvent ? 'desktop' : undefined}
                      target={isExternalNavLink(item.href) ? '_blank' : undefined}
                      rel={
                        isExternalNavLink(item.href)
                          ? 'noopener noreferrer'
                          : undefined
                      }
                    >
                      <span className="flex flex-col">
                        <span className="whitespace-nowrap font-medium">{item.label}</span>
                        {item.description && (
                          <span className="whitespace-nowrap text-sm text-muted-foreground">
                            {item.description}
                          </span>
                        )}
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {/* Plain links, not dropdowns: Projects, About and Blog are one page each. */}
        <NavigationMenuItem>
          <NavigationMenuLink
            href={projectsLink.href}
            className={navigationMenuTriggerStyle()}
            data-umami-event={projectsLink.umamiEvent}
            data-umami-event-place="desktop"
          >
            {projectsLink.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href={aboutLink.href}
            className={navigationMenuTriggerStyle()}
          >
            {aboutLink.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href={blogLink.href}
            className={navigationMenuTriggerStyle()}
            data-umami-event={blogLink.umamiEvent}
            data-umami-event-place="desktop"
          >
            {blogLink.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
