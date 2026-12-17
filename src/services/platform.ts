export const isStandalone = (): boolean => window.matchMedia("(display-mode: standalone)").matches;

// iPadOS kendini Mac olarak tanıtır, dokunmatik ekranından ayırt edilir.
export const isIos = (): boolean =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);
