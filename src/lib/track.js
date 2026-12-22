// Tiny analytics helper. Sends events to Google Analytics 4 ONLY when the site
// is built with NEXT_PUBLIC_GA_ID set (see Tracker.js). With no ID it just
// queues events in window.dataLayer locally and nothing leaves the browser.
// Events carry no personal data: an event name plus small labels (button, section, language).
export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('event', name, params);
}
