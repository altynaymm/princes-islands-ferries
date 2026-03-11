import { useEffect, useState } from "react"
import { fetchSchedules } from "../services/api";
import type { NormalizedSchedule } from "../types/schedule";

export const useSchedules = () => {

    const [schedules, setSchedules] = useState<NormalizedSchedule[]> ([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSchedules()
            .then((data) => setSchedules(data))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false))
    }, [])

    return { schedules, loading, error }

}