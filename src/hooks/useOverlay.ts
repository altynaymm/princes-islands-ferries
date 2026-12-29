import { useCallback, useEffect, useState } from "react";

const readValue = (key: string): string | null => window.history.state?.[key] ?? null;

// An opened sheet adds a step to browser history, so the back button closes the sheet instead of leaving the page.
export const useOverlay = (key: string) => {
  const [value, setValue] = useState(() => readValue(key));

  useEffect(() => {
    const handlePopState = () => setValue(readValue(key));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [key]);

  const open = useCallback(
    (next: string) => {
      window.history.pushState({ ...window.history.state, [key]: next }, "");
      setValue(next);
    },
    [key],
  );

  const close = useCallback(() => window.history.back(), []);

  return { value, open, close };
};
