// Tiny analytics helper. Sends events to Google Analytics 4 (stream ID in
// lib/site.js, loaded by Tracker.js). Skipped when the browser sends Do Not Track
// or Global Privacy Control.
// Events carry no personal data: an event name plus small labels (button, section, language).
export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('event', name, params);
}
