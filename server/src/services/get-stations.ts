import type { NormalizedSchedule } from '../types/normalize-schedule';

export const getStations = (schedules: NormalizedSchedule[]): string[] => {
    const names = schedules
        .flatMap((schedule) => schedule.days)
        .flatMap((day) => day.trips)
        .flatMap((trip) => trip.stops)
        .map((stop) => stop.station)
        // Firestore'daki eski kayıtlarda adı boş iskeleler kalmış olabilir.
        .filter(Boolean);

    return [...new Set(names)].sort();
};
