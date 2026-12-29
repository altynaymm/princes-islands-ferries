import type { NormalizedSchedule } from '../../types/normalize-schedule';

type Provider = NormalizedSchedule['provider'];

// Line names as passengers see them at the pier. Key: carrier and routeId.
const LINE_NAMES: Record<Provider, Record<string, string>> = {
    sehirhatlari: {
        'kabatas-adalar': 'Kabataş – Adalar',
        'bostanci-adalar-ring': 'Bostancı – Adalar Ring',
        'adalar-besiktas': 'Adalar – Beşiktaş',
        'buyukada-sedef': 'Büyükada – Sedef Adası',
        'maltepe-adalar': 'Maltepe – Adalar',
        'tuzla-pendik-adalar': 'Tuzla – Pendik – Adalar',
    },
    mavimarmara: {
        'kinaliada-burgazada': 'Kınalıada – Burgazada',
    },
    'prens-tur': {},
};

const DEFAULT_LINE_NAMES: Record<Provider, string> = {
    sehirhatlari: 'Adalar hattı',
    mavimarmara: 'Bostancı – Adalar',
    'prens-tur': 'Kartal – Adalar',
};

export const getLineName = (provider: Provider, routeId: string): string =>
    LINE_NAMES[provider][routeId] ?? DEFAULT_LINE_NAMES[provider];
