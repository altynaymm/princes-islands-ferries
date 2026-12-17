import { fetchStations } from "@/services/api";
import { useRequest } from "./useRequest";

export const useStations = () => useRequest(fetchStations);
