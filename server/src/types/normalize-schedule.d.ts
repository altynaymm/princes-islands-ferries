export type NormalizedSchedule = {
  provider: 'mavimarmara' | 'sehirhatlari' | 'prens-tur';
  routeId: string;
  days: {
    type: 'everyday' | 'weekday' | 'weekend' | 'custom';
    label: string;
    trips: Trip[];
  }[];
};

export type Trip = {
  isSpecial?: boolean;
  stops: { station: string; time?: string | null }[]
};
