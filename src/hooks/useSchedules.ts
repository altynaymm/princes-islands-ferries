import { useEffect, useState } from "react"
import { fetchSchedules } from "../services/api";
import type { NormalizedSchedule } from "../types/schedule";
import { getStations } from "@/utils/getStations";

export const useSchedules = () => {

    const [schedules, setSchedules] = useState<NormalizedSchedule[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSchedules()
            .then((data) => setSchedules(data))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false))
    }, [])

    const stations = getStations(schedules);

    return { schedules, loading, error, stations }

}