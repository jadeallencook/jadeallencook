import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from './ui/navigation-menu';
import { aboutLink, isExternalNavLink, navGroups } from './nav-links';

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
                      target={isExternalNavLink(item.href) ? '_blank' : undefined}
                      rel={
                        isExternalNavLink(item.href)
                          ? 'noopener noreferrer'
                          : undefined
                      }
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {/* A plain link, not a dropdown: About is one page. */}
        <NavigationMenuItem>
          <NavigationMenuLink
            href={aboutLink.href}
            className={navigationMenuTriggerStyle()}
          >
            {aboutLink.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
