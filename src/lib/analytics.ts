// Umami custom events from scripts. Most events need no JS: put
// data-umami-event="name" (plus data-umami-event-<key>="value") on the
// element. Use track() only for events a click attribute can't express.
// Every event name is listed in documentation/analytics-events.md.
//
// Umami only loads on jadeallencook.com (data-domains in the default
// layout) and may be blocked, so this is a no-op everywhere else.

type EventData = Record<string, string | number>;

// The global the Umami script defines (cloud.umami.is/script.js).
declare const umami: { track: (name: string, data?: EventData) => void } | undefined;

export function track(name: string, data?: EventData) {
  if (typeof umami !== 'undefined') umami.track(name, data);
}
