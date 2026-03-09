type FerryRouteConfig = {
    id: string;
    slug: string;
    active: boolean;
};


export const MAVI_MARMARA_ROUTES: FerryRouteConfig[] = [
    {
        id: 'buyukada-bostanci',
        slug: 'buyukada-bostanci',
        active: true,
    },
     {
        id: 'bostanci-buyukada',
        slug: 'bostanci-buyukada',
        active: true,
    },
    {
        id: 'heybeliada-bostanci',
        slug: 'heybeliada-bostanci',
        active: true,
    },
     {
        id: 'bostanci-heybeliada',
        slug: 'bostanci-heybeliada',
        active: true,
    },
    {
        id: 'burgazada-bostanci',
        slug: 'burgazada-bostanci',
        active: true,
    },
      {
        id: 'bostanci-burgazada',
        slug: 'bostanci-burgazada',
        active: true,
    },
    {
        id: 'kinaliada-bostanci',
        slug: 'kinaliada-bostanci',
        active: true,
    },
     {
        id: 'bostanci-kinaliada',
        slug: 'bostanci-kinaliada',
        active: true,
    },
    {
        id: 'kinaliada-burgazada',
        slug: 'kinaliada-burgazada',
        active: false,
    },
];