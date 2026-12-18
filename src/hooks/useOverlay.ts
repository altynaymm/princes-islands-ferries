import { useCallback, useEffect, useState } from "react";

const readValue = (key: string): string | null => window.history.state?.[key] ?? null;

// Açılan panel tarayıcı geçmişine bir adım ekler; böylece geri tuşu sayfadan çıkmaz, paneli kapatır.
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
