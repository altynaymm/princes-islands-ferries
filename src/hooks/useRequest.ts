import { useCallback, useEffect, useState } from "react";

export type RequestState<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

type Result<T> = {
  load: () => Promise<T>;
  attempt: number;
  state: RequestState<T>;
};

// load değişmediği sürece istek tekrarlanmaz; parametre alıyorsa useCallback ile verilmeli.
export const useRequest = <T>(load: () => Promise<T>) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    let isCurrent = true;
    const finish = (state: RequestState<T>) => {
      if (isCurrent) setResult({ load, attempt, state });
    };

    load()
      .then((data) => finish({ status: "ready", data }))
      .catch(() => finish({ status: "error" }));

    return () => {
      isCurrent = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const isFresh = result?.load === load && result.attempt === attempt;
  const state: RequestState<T> = isFresh ? result.state : { status: "loading" };

  return { state, retry };
};
