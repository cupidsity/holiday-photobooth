// the url the invite qr code points at: the address the booth is open on, so it follows the site
// wherever it's hosted. VITE_BOOTH_URL or ?url= can point it somewhere else, like when testing locally
export function boothUrl(): string {
  const fromQuery = new URLSearchParams(window.location.search).get('url')
  if (fromQuery) return fromQuery
  const fromEnv = import.meta.env.VITE_BOOTH_URL as string | undefined
  return fromEnv || window.location.origin
}

// the name of the booth itself, on the invite and in the app chrome
export const BOOTH_NAME = 'holiday photobooth'
// printed on the strip footer, and the line the invite leads with
export const PARTY_NAME = 'holiday party'
export const PARTY_YEAR = new Date().getFullYear()
