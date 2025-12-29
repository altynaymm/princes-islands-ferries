type FerryRouteConfig = {
    id: string;
    slug: string;
    active: boolean;
};


export const FERRY_ROUTES: FerryRouteConfig[] = [
    {
        id: 'kabatas-adalar',
        slug: 'kabatas-adalar-177',
        active: true,
    },
    {
        id: 'bostanci-adalar-ring',
        slug: 'bostanci-adalar-ring-hatti-770',
        active: true,
    },
    {
        id: 'adalar-besiktas',
        slug: 'adalar-besiktas-769',
        active: true,
    },
    {
        id: 'buyukada-sedef',
        slug: 'buyukada-sedef-adasi-hatti-895',
        active: true,
    },
    {
        id: 'maltepe-adalar',
        slug: 'maltepe-buyukada-heybeliada-burgazada-kinaliada-hatti-2020',
        active: true,
    },
    {
        id: 'tuzla-pendik-adalar',
        slug: 'tuzla-pendik-buyukada-hatti-3373',
        active: false,
    },
];
