import { registerSW } from "virtual:pwa-register";

// Phones keep a home-screen app in memory for days, and the browser looks for a new version only at launch.
// So we also check whenever the app is reopened; once a new version downloads, the page reloads itself.
const checkOnReturn = (registration: ServiceWorkerRegistration) => {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    registration.update().catch(() => {
      // Without internet the current version keeps running; it's tried again next time.
    });
  });
};

export const keepAppUpdated = () => {
  registerSW({
    immediate: true,
    onRegisteredSW: (_url, registration) => {
      if (registration) checkOnReturn(registration);
    },
  });
};
