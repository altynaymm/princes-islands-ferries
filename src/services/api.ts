import type { TripSearch } from "@/domain/trip";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

const getJson = async <T>(path: string, errorMessage: string): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) throw new Error(errorMessage);
  return response.json();
};

export const fetchStations = (): Promise<string[]> =>
  getJson("/api/stations", "İskeleler yüklenemedi");

export const searchTrips = (from: string, to: string): Promise<TripSearch> =>
  getJson(
    `/api/schedules/search?${new URLSearchParams({ from, to })}`,
    "Seferler yüklenemedi",
  );
