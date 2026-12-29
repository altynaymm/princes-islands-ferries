import { useCallback, useEffect, useRef, useState } from "react";
import type { TimetableRoute } from "@/domain/timetable";
import { fetchTimetable } from "@/services/api";
import { loadTimetable, saveTimetable } from "@/services/timetableStorage";

// Downloaded again at most this often, not every time the app is reopened.
const MIN_SYNC_INTERVAL_MS = 10 * 60 * 1000;

type SyncStatus = "syncing" | "synced" | "failed";

export type TimetableState = {
  // null when nothing is stored on the phone and the download hasn't finished.
  routes: TimetableRoute[] | null;
  hasSyncFailed: boolean;
  retry: () => void;
};

// Shows the stored timetable at once and downloads the new one in the background.
export const useTimetable = (): TimetableState => {
  const [routes, setRoutes] = useState(loadTimetable);
  const [status, setStatus] = useState<SyncStatus>("syncing");

  const lastSyncedAt = useRef(0);

  const sync = useCallback(async () => {
    try {
      const latest = await fetchTimetable();
      lastSyncedAt.current = Date.now();
      saveTimetable(latest);
      setRoutes(latest);
      setStatus("synced");
    } catch {
      setStatus("failed");
    }
  }, []);

  useEffect(() => {
    const syncWhenVisible = () => {
      const isDue = Date.now() - lastSyncedAt.current > MIN_SYNC_INTERVAL_MS;
      if (document.visibilityState === "visible" && isDue) sync();
    };

    syncWhenVisible();
    window.addEventListener("online", sync);
    document.addEventListener("visibilitychange", syncWhenVisible);
    return () => {
      window.removeEventListener("online", sync);
      document.removeEventListener("visibilitychange", syncWhenVisible);
    };
  }, [sync]);

  const retry = useCallback(() => {
    setStatus("syncing");
    sync();
  }, [sync]);

  return { routes, hasSyncFailed: status === "failed", retry };
};
