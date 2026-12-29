import type { ScheduleSource } from '../../../types/schedule-source';
import { fetchPage } from '../../http/fetch-page';
import { MAVI_MARMARA_ROUTES } from './config/routes-config';
import parseMaviMarmaraPage from './parsers/parse-schedule';
import { normalizeMaviMarmara } from './services/normalize';

const BASE_URL = 'https://mavimarmara.net/tarifeler';

export const maviMarmaraSources: ScheduleSource[] = MAVI_MARMARA_ROUTES.map(({ id, slug }) => ({
    id: `mavimarmara-${id}`,
    load: async () => {
        const parsed = parseMaviMarmaraPage(await fetchPage(`${BASE_URL}/${slug}`));
        return [normalizeMaviMarmara({ routeId: id, parsed })];
    },
}));
