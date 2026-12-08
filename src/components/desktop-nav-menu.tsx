import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from './ui/navigation-menu';
import { primaryNavLinks } from './nav-links';

// Software and Video: the whole button is the dropdown trigger; the first row,
// "All software ->" / "All video ->", goes to the hub. Jade (2026-12-08) found a
// split link + chevron confusing. Projects, About and Blog stay plain links.
export function DesktopNavMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {primaryNavLinks.map((link) =>
          link.children ? (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex w-max min-w-56 flex-col gap-1">
                  <li>
                    <NavigationMenuLink
                      href={link.href}
                      closeOnClick
                      data-umami-event={link.umamiEvent}
                      data-umami-event-place="desktop-dropdown"
                    >
                      <span className="whitespace-nowrap font-medium">
                        All {link.label.toLowerCase()} <span aria-hidden="true">→</span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                  {link.children.map((item) => (
                    <li key={item.href}>
                      <NavigationMenuLink
                        href={item.href}
                        closeOnClick
                        data-umami-event={item.umamiEvent}
                        data-umami-event-place="desktop"
                      >
                        <span className="whitespace-nowrap font-medium">{item.label}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink
                href={link.href}
                className={navigationMenuTriggerStyle()}
                data-umami-event={link.umamiEvent}
                data-umami-event-place={link.umamiEvent ? 'desktop' : undefined}
              >
                {link.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
