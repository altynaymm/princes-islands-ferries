import type { NormalizedSchedule } from "../types/schedule";

export const getStations = (schedules: NormalizedSchedule[]) => {
    const stations = new Set();

    schedules.forEach(schedule => {
        schedule.days.forEach(day => {
            day.trips.forEach(trips => {
                trips.stops.forEach(stop => {
                    stations.add(stop.station)
                })
            })
        })
    });

    return Array.from(stations).sort();
}