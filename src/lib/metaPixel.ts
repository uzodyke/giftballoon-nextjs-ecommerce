// Meta (Facebook/Instagram) Pixel helpers.
// The Pixel ID is public by design (it ships in the page source), so it lives here
// rather than in a secret. NEXT_PUBLIC_META_PIXEL_ID can override it per environment.
const rawPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1898921248201659'
// Pixel IDs are numeric; anything else is ignored so it can't be injected into the inline script.
export const META_PIXEL_ID = /^\d+$/.test(rawPixelId) ? rawPixelId : ''

type FbqParams = Record<string, unknown>

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

// Safe to call anywhere on the client: no-ops on the server, when the pixel is
// disabled, or before/if the Meta script loads (e.g. blocked by an ad blocker).
export function trackPixel(event: string, params?: FbqParams, eventId?: string) {
  if (typeof window === 'undefined' || !META_PIXEL_ID || !window.fbq) return
  if (eventId) window.fbq('track', event, params ?? {}, { eventID: eventId })
  else window.fbq('track', event, params ?? {})
}
