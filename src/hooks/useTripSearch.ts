import { useState } from "react";
import { searchTrips } from "@/services/api";
import type { TripTableResponse } from "@/types/schedule";

export const useTripSearch = () => {
    const [table, setTable] = useState<TripTableResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const search = async (from: string, to: string) => {
        setLoading(true);
        setError(null);
        try {
            const result = await searchTrips(from, to);
            setTable(result);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to search trips");
        } finally {
            setLoading(false);
        }
    };

    return { table, loading, error, search };
};
