import { useRef, useState } from 'react';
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

// Software and Video: the label is a real link to the hub, followed by a small
// chevron trigger (aria-label "<label> pages") that opens the dropdown. Hover on
// either half opens it (the root's value is controlled so the link can open it
// too). Projects, About and Blog stay plain links (Jade, 2026-12-08).
export function DesktopNavMenu() {
  const [value, setValue] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = (v: string) => {
    clearTimeout(closeTimer.current);
    setValue(v);
  };
  const closeSoon = (v: string) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setValue((cur) => (cur === v ? null : cur)), 150);
  };

  return (
    <NavigationMenu value={value} onValueChange={(v) => setValue(v as string | null)}>
      <NavigationMenuList>
        {primaryNavLinks.map((link) =>
          link.children ? (
            <NavigationMenuItem key={link.href} value={link.label}>
              <div
                className="flex items-center"
                onMouseEnter={() => open(link.label)}
                onMouseLeave={() => closeSoon(link.label)}
              >
                <NavigationMenuLink
                  href={link.href}
                  className={navigationMenuTriggerStyle({ className: 'rounded-r-none pr-1.5' })}
                  data-umami-event={link.umamiEvent}
                  data-umami-event-place="desktop"
                >
                  {link.label}
                </NavigationMenuLink>
                <NavigationMenuTrigger
                  aria-label={`${link.label} pages`}
                  className="h-9 rounded-l-none px-2.5 [&_svg]:ml-0"
                />
              </div>
              <NavigationMenuContent
                onMouseEnter={() => open(link.label)}
                onMouseLeave={() => closeSoon(link.label)}
              >
                <ul className="flex w-max min-w-56 flex-col gap-1">
                  <li>
                    <NavigationMenuLink
                      href={link.href}
                      closeOnClick
                      className="text-muted-foreground"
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
