const STORAGE_KEY = "install-hint-dismissed";

export const isInstallHintDismissed = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

export const dismissInstallHint = (): void => {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // If it can't be saved, the hint shows again on the next launch.
  }
};
