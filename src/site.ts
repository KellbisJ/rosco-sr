// Business facts in one place — a rename or new number is a one-line change.
// Keep in lockstep with PRODUCT.md: nothing here is invented.
export const SITE = {
  name: "ROSCO S&R",
  url: "https://rosco-sr.com",
  logo: "https://ik.imagekit.io/137/rosco-sr/rosco-sr.png",
  phone: "0406 917 864",
  phoneTel: "+61406917864",
  email: "rosco.s.r.service@gmail.com",
  // Google Analytics 4 measurement ID ("G-XXXXXXXXXX"). Empty = no tracking.
  gaId: "G-DSVM3E4RF4",
};

// Text-message link with an optional starter message. iOS and Android both
// read "?&body=" after the number.
export const smsHref = (body = "") =>
  `sms:${SITE.phoneTel}${body ? `?&body=${encodeURIComponent(body)}` : ""}`;

export const quoteText = (what = "") =>
  `Hi, I'd like a free quote${what ? ` for ${what}` : ""}. What's coming out: `;

// Display only: keeps "Non-Structural" from breaking at the hyphen.
// Titles, meta and JSON-LD keep the plain hyphen for search.
export const nb = (text: string) => text.replaceAll("-", "‑");

// Real job photos on ImageKit.
export const photo = (path: string) =>
  `https://ik.imagekit.io/137/rosco-sr/${path}`;

// A region cut out of a photo — splits the before/after composites into
// separate, aligned layers for the strip-back reveal.
export const crop = (path: string, x: number, y: number, w: number, h: number) =>
  `${photo(path)}?tr=cm-extract,x-${x},y-${y},w-${w},h-${h}`;

// Display-size an image with fixed quality: raw masters ship as 155–265 KB
// JPEG, this lands around 73–90 KB WebP (measured). 960px covers the largest
// display size (36rem cap) at ~1.7x; ImageKit never upscales past the source.
export const optimized = (src: string) =>
  src.includes("?tr=")
    ? `${src},f-auto,q-70`
    : `${src}?tr=f-auto,q-70,w-960`;
