import type { TripTableResponse } from "@/types/schedule";

const API_URL = "http://localhost:3000";

export const fetchStations = async (): Promise<string[]> => {
    const response = await fetch(`${API_URL}/api/stations`);
    if (!response.ok) throw new Error("Failed to fetch stations");
    return response.json();
};

export const searchTrips = async (
    from: string,
    to: string,
): Promise<TripTableResponse> => {
    const params = new URLSearchParams({ from, to });
    const response = await fetch(`${API_URL}/api/schedules/search?${params}`);
    if (!response.ok) throw new Error("Failed to search trips");
    return response.json();
};
