import parseFerriesSchedule from "../parsers/ferryScheduleParser";
import { FERRY_ROUTES } from "../config/ferryRoutesConfig";

type FerryScheduleSuccess = {
    routeId: string;
    schedule: Awaited<ReturnType<typeof parseFerriesSchedule>>;
};

type FerryScheduleFailure = {
    routeId: string;
    error: string;
};

type FerryScheduleServiceResult = {
    success: FerryScheduleSuccess[];
    failed: FerryScheduleFailure[];
};


const ferryScheduleService = async (): Promise<FerryScheduleServiceResult> => {
    const promises = FERRY_ROUTES.map(route =>
        parseFerriesSchedule(route.slug)
    );

    const results = await Promise.allSettled(promises);

    const success: FerryScheduleSuccess[] = [];
    const failed: FerryScheduleFailure[] = [];

    results.forEach((res, index) => {
        const route = FERRY_ROUTES[index];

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