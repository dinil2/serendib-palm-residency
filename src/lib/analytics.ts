/**
 * Lightweight, privacy-friendly analytics hook.
 * Easily wire to Plausible, GA4, or Netlify Analytics without touching UI components.
 */
export function trackEvent(eventName: string, props?: Record<string, string | number>): void {
  if (import.meta.env.DEV) {
    // Keep dev telemetry silent unless explicitly debugging
    void eventName;
    void props;
  }
}
