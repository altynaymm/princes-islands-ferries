import { useCallback, useEffect, useState } from "react";
import type { Trip } from "@/domain/trip";
import { searchTrips } from "@/services/api";

export type TripsState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; trips: Trip[] };

type Result = { requestKey: string; state: TripsState };

const LOADING: TripsState = { status: "loading" };

export const useTrips = (from: string, to: string) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const requestKey = [from, to, attempt].join("|");

  useEffect(() => {
    let isCurrent = true;
    const finish = (state: TripsState) => {
      if (isCurrent) setResult({ requestKey, state });
    };

    searchTrips(from, to)
      .then((trips) => finish({ status: "ready", trips }))
      .catch(() => finish({ status: "error" }));

    return () => {
      isCurrent = false;
    };
  }, [from, to, requestKey]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { state: result?.requestKey === requestKey ? result.state : LOADING, retry };
};
