// Chrome'un kurulum penceresini istediğimiz anda açmamızı sağlayan olay; TypeScript'te tanımlı değil.
type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

let promptEvent: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

const setPromptEvent = (event: InstallPromptEvent | null): void => {
  promptEvent = event;
  listeners.forEach((notify) => notify());
};

// Chrome bu olayı bir kez, herhangi bir ekranda gönderebilir. Kaçırmamak için uygulama açılırken dinleriz.
export const listenForInstallPrompt = (): void => {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    setPromptEvent(event as InstallPromptEvent);
  });
  window.addEventListener("appinstalled", () => setPromptEvent(null));
};

export const subscribeToInstallPrompt = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const canPromptInstall = (): boolean => promptEvent !== null;

// Olay yalnızca bir kez kullanılabilir.
export const promptInstall = async (): Promise<void> => {
  const event = promptEvent;
  setPromptEvent(null);
  await event?.prompt();
};
