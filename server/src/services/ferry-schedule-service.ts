import { FerryScheduleFailure, FerryScheduleServiceResult, FerryScheduleSuccess, Route, ScheduleParser } from "../types/ferry-schedule-service";


const ferryScheduleService = async <T>(
    parser: ScheduleParser<T>,
    routes: Route[],
): Promise<FerryScheduleServiceResult<T>> => {
    const promises = routes.map(route =>
        parser(route.slug)
    );

    const results = await Promise.allSettled(promises);

    const success: FerryScheduleSuccess<T>[] = [];
    const failed: FerryScheduleFailure[] = [];

    results.forEach((res, index) => {
        const route = routes[index];

        if (res.status === 'fulfilled') {
            success.push({
                routeId: route.id,
                schedule: res.value
            });
        } else {
            failed.push({
                routeId: route.id,
                error: res.reason instanceof Error
                    ? res.reason.message
                    : 'Unknown error'
            });
        }
    });

    return { success, failed };
};


export default ferryScheduleService;