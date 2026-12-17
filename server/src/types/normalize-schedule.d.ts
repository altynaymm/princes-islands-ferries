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
  // time: null — паром здесь не останавливается; нет time — останавливается, но время не опубликовано
  stops: { station: string; time?: string | null }[]
};
