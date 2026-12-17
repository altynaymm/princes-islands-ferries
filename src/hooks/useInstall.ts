import { useCallback, useEffect, useState } from "react";
import { dismissInstallHint, isInstallHintDismissed } from "@/services/installHintStorage";
import { isIos, isStandalone } from "@/services/platform";

// Chrome'un kurulum penceresini istediğimiz anda açmamızı sağlayan olay; TypeScript'te tanımlı değil.
type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

// "button": kurulum penceresi açılabilir. "manual": iPhone'da kullanıcı kendisi ekler.
export type InstallMode = "button" | "manual" | null;

export const useInstall = () => {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [isHidden, setIsHidden] = useState(() => isStandalone() || isInstallHintDismissed());

  useEffect(() => {
    const keepPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    const hide = () => setIsHidden(true);

    window.addEventListener("beforeinstallprompt", keepPrompt);
    window.addEventListener("appinstalled", hide);
    return () => {
      window.removeEventListener("beforeinstallprompt", keepPrompt);
      window.removeEventListener("appinstalled", hide);
    };
  }, []);

  const getMode = (): InstallMode => {
    if (isHidden) return null;
    if (promptEvent) return "button";
    return isIos() ? "manual" : null;
  };

  const install = useCallback(async () => {
    await promptEvent?.prompt();
    setPromptEvent(null);
  }, [promptEvent]);

  const dismiss = useCallback(() => {
    dismissInstallHint();
    setIsHidden(true);
  }, []);

  return { mode: getMode(), install, dismiss };
};
