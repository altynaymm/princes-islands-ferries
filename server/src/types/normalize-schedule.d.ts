export type NormalizedSchedule = {
  provider: 'mavimarmara' | 'sehirhatlari' | 'prens-tur';
  routeId: string;
  days: {
    type: 'everyday' | 'weekday' | 'weekend' | 'custom';
    label: string;
    trips: Trip[];
  }[];
};

// Firestore'da duran tarife; updatedAt: taşıyıcının sitesinden son okunduğu an (ISO).
export type StoredSchedule = NormalizedSchedule & { updatedAt: string };

export type Trip = {
  isSpecial?: boolean;
  // time: null — паром здесь не останавливается; нет time — останавливается, но время не опубликовано
  stops: { station: string; time?: string | null }[]
};
