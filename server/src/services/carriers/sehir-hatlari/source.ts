import type { ScheduleSource } from '../../../types/schedule-source';
import { fetchPage } from '../../http/fetch-page';
import { FERRY_ROUTES } from './config/routes-config';
import parseSehirHatlariPage from './parsers/parse-page';
import { normalizeSehirHatlari } from './services/normalize';

const BASE_URL = 'https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari';

export const sehirHatlariSources: ScheduleSource[] = FERRY_ROUTES.map(({ id, slug }) => ({
    id: `sehirhatlari-${id}`,
    load: async () => {
        const parsed = parseSehirHatlariPage(await fetchPage(`${BASE_URL}/${slug}`));
        return [normalizeSehirHatlari({ routeId: id, parsed })];
    },
}));
