export type Provider = "sehirhatlari" | "mavimarmara" | "prens-tur";

// "holiday": pazar ve resmi tatiller. Taşıyıcılar ikisi için aynı tarifeyi kullanır.
export type RunDay = "weekday" | "saturday" | "holiday";

export type TripStop = {
  station: string;
  time?: string;
  isEstimated?: boolean;
};

export type TripSearch = {
  trips: Trip[];
  updatedAt: string | null;
};

export type Trip = {
  id: string;
  provider: Provider;
  lineName: string;
  runDays: RunDay[];
  departureTime: string;
  arrivalTime?: string;
  isArrivalEstimated: boolean;
  durationMinutes?: number;
  stops: TripStop[];
  fromIndex: number;
  toIndex: number;
};
