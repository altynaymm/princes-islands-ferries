export const isStandalone = (): boolean => window.matchMedia("(display-mode: standalone)").matches;

// iPadOS reports itself as a Mac; the touch screen tells them apart.
export const isIos = (): boolean =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);
