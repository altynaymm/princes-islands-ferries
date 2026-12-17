import { useCallback } from "react";
import type { Journey } from "@/domain/journey";
import { searchTrips } from "@/services/api";
import { useRequest } from "./useRequest";

export const useTrips = ({ from, to }: Journey) =>
  useRequest(useCallback(() => searchTrips(from, to), [from, to]));
