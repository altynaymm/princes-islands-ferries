import { NormalizedSchedule } from '../types/normalize-schedule';
import ferryScheduleService from './ferry-schedule-service';
import parseSehirHatlariSchedule from './sehir-hatlari/parsers/parse-schedule';
import { FERRY_ROUTES } from './sehir-hatlari/config/routes-config';
import { MAVI_MARMARA_ROUTES } from './mavi-marmara/config/routes-config';
import parseMaviMarmaraSchedule from './mavi-marmara/parsers/parse-schedule';
import { normalizeMaviMarmara } from './mavi-marmara/services/normalize';
import { normalizeSehirHatlari } from './sehir-hatlari/services/normalize';
import { normalizeTextFromImage } from './prens-tur';
import uploadScheduleToFirestore from './upload-to-firestore';

export const refreshSchedules = async (): Promise<NormalizedSchedule[]> => {
    const result = await ferryScheduleService(parseSehirHatlariSchedule, FERRY_ROUTES);
    const sehirHatlari = result.success.map(item =>
        normalizeSehirHatlari({ routeId: item.routeId, parsed: item.schedule })
    );

    const rawMaviMarmara = await ferryScheduleService(parseMaviMarmaraSchedule, MAVI_MARMARA_ROUTES);
    const maviMarmara = rawMaviMarmara.success.map(item =>
        normalizeMaviMarmara({ routeId: item.routeId, parsed: item.schedule })
    );

    const prensTur = await normalizeTextFromImage() as NormalizedSchedule[];
    const schedules = [...sehirHatlari, ...maviMarmara, ...prensTur];

    await uploadScheduleToFirestore(schedules);

    return schedules;
};
