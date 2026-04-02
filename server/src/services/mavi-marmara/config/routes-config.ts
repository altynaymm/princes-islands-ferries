type FerryRouteConfig = {
    id: string;
    slug: string;
    active: boolean;
};

export const MAVI_MARMARA_ROUTES: FerryRouteConfig[] = [
  {
    id: "büyükada-bostancı",
    slug: "büyükada-bostancı",
    active: true,
  },
  {
    id: "bostancı-büyükada",
    slug: "bostancı-büyükada",
    active: true,
  },
  {
    id: "heybeliada-bostancı",
    slug: "heybeliada-bostancı",
    active: true,
  },
  {
    id: "bostancı-heybeliada",
    slug: "bostancı-heybeliada",
    active: true,
  },
  {
    id: "burgazada-bostancı",
    slug: "burgazada-bostancı",
    active: true,
  },
  {
    id: "bostancı-burgazada",
    slug: "bostancı-burgazada",
    active: true,
  },
  {
    id: "kınalıada-bostancı",
    slug: "kınalıada-bostancı",
    active: true,
  },
  {
    id: "bostancı-kınalıada",
    slug: "bostancı-kınalıada",
    active: true,
  },
  {
    id: "kınalıada-burgazada",
    slug: "kınalıada-burgazada",
    active: false,
  },
];