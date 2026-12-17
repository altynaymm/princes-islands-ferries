import { useEffect, useState } from "react";
import { fetchStations } from "@/services/api";

export const useStations = () => {
    const [stations, setStations] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchStations()
            .then(setStations)
            .catch((e: Error) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    return { stations, loading, error };
};
