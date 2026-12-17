import type { StoredSchedule } from '../types/normalize-schedule';
import { toTripResponse, type TripResponse } from './trip-response';
import { findTrips } from './trip-search';

export type SearchResponse = {
    trips: TripResponse[];
    // Sonuçtaki en eski tarifenin tarihi: listenin tamamı en az bu kadar günceldir.
    updatedAt: string | null;
};

export const searchTrips = (schedules: StoredSchedule[], from: string, to: string): SearchResponse => {
    const trips = findTrips(schedules, from, to);
    const isUsed = ({ provider, routeId }: StoredSchedule) =>
        trips.some((trip) => trip.provider === provider && trip.routeId === routeId);
    const dates = schedules.filter(isUsed).map((schedule) => schedule.updatedAt).sort();

    return { trips: trips.map(toTripResponse), updatedAt: dates[0] ?? null };
};
