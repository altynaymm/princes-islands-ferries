import { useCallback, useEffect, useState } from "react";

export type Route = {
  from: string;
  to: string;
};

type NavigateOptions = {
  replace?: boolean;
};

const readRoute = (): Route | null => {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from");
  const to = params.get("to");
  return from && to ? { from, to } : null;
};

const toUrl = (route: Route | null): string =>
  route ? `?${new URLSearchParams(route)}` : window.location.pathname;

// Seçilen yolculuk adreste durur: geri tuşu çalışır, bağlantı paylaşılabilir.
export const useRoute = () => {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(readRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((next: Route | null, { replace = false }: NavigateOptions = {}) => {
    const url = toUrl(next);
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
    setRoute(next);
  }, []);

  return { route, navigate };
};
