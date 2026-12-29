import type { ScheduleSource } from '../../../types/schedule-source';
import { fetchPage } from '../../http/fetch-page';
import { normalizeMaviMarmara } from './normalize';
import parseMaviMarmaraPage from './parse-page';
import { MAVI_MARMARA_ROUTES } from './routes';

const BASE_URL = 'https://mavimarmara.net/tarifeler';

export const maviMarmaraSources: ScheduleSource[] = MAVI_MARMARA_ROUTES.map((routeId) => ({
    id: `mavimarmara-${routeId}`,
    load: async () => {
        const parsed = parseMaviMarmaraPage(await fetchPage(`${BASE_URL}/${routeId}`));
        return [normalizeMaviMarmara({ routeId, parsed })];
    },
}));
