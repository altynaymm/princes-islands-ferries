import { registerSW } from "virtual:pwa-register";

// Telefon ana ekrandaki uygulamayı günlerce bellekte tutar ve tarayıcı yeni sürümü yalnızca açılışta arar.
// Bu yüzden uygulamaya her dönüşte de aranır; yeni sürüm inince sayfa kendiliğinden yenilenir.
const checkOnReturn = (registration: ServiceWorkerRegistration) => {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    registration.update().catch(() => {
      // İnternet yoksa eldeki sürümle devam edilir, sonraki dönüşte yine denenir.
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
