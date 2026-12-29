import { useCallback, useEffect, useState } from "react";
import type { Journey } from "@/domain/journey";

type NavigateOptions = {
  replace?: boolean;
};

const readRoute = (): Journey | null => {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from");
  const to = params.get("to");
  return from && to ? { from, to } : null;
};

const toUrl = (route: Journey | null): string =>
  route ? `?${new URLSearchParams(route)}` : window.location.pathname;

// The chosen journey is kept in the URL: the back button works and the link can be shared.
export const useRoute = () => {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(readRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((next: Journey | null, { replace = false }: NavigateOptions = {}) => {
    const url = toUrl(next);
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
    setRoute(next);
  }, []);

  return { route, navigate };
};
