import { useCallback, useState, useSyncExternalStore } from "react";
import { dismissInstallHint, isInstallHintDismissed } from "@/services/installHintStorage";
import { canPromptInstall, promptInstall, subscribeToInstallPrompt } from "@/services/installPrompt";
import { isIos, isStandalone } from "@/services/platform";

// "button": the install prompt can be opened. "manual": on iPhone the user adds it themselves.
export type InstallMode = "button" | "manual" | null;

export const useInstall = () => {
  const canPrompt = useSyncExternalStore(subscribeToInstallPrompt, canPromptInstall);
  const [isHidden, setIsHidden] = useState(() => isStandalone() || isInstallHintDismissed());

  const getMode = (): InstallMode => {
    if (isHidden) return null;
    if (canPrompt) return "button";
    return isIos() ? "manual" : null;
  };

  const dismiss = useCallback(() => {
    dismissInstallHint();
    setIsHidden(true);
  }, []);

  return { mode: getMode(), install: promptInstall, dismiss };
};
