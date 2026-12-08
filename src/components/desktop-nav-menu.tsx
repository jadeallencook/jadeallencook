import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from './ui/navigation-menu';
import { primaryNavLinks } from './nav-links';

// Plain links only: Software, Video, Projects, About, Blog (Jade, 2026-12-08).
export function DesktopNavMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {primaryNavLinks.map((link) => (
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
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
