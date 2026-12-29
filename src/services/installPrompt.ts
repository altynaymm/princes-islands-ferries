// Chrome's event that lets us open the install prompt when we choose; TypeScript doesn't define it.
type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

let promptEvent: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

const setPromptEvent = (event: InstallPromptEvent | null): void => {
  promptEvent = event;
  listeners.forEach((notify) => notify());
};

// Chrome may send this event once, on any screen. We listen from app start so we don't miss it.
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

// The event can be used only once.
export const promptInstall = async (): Promise<void> => {
  const event = promptEvent;
  setPromptEvent(null);
  await event?.prompt();
};
