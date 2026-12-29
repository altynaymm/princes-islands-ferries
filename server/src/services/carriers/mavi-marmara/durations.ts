// Trip durations published by Mavi Marmara (minutes), December 2026.
// Key: the piers the ferry calls at. "Bostancı|Heybeliada|Büyükada" = to Büyükada via Heybeliada.
const PUBLISHED: Record<string, number> = {
    'Bostancı|Büyükada': 35,
    'Bostancı|Heybeliada': 30,
    'Bostancı|Heybeliada|Büyükada': 50,
    'Bostancı|Büyükada|Heybeliada': 50,
    'Bostancı|Kınalıada': 25,
    'Bostancı|Kınalıada|Burgazada': 40,
};

// The carrier doesn't publish return durations: a direct trip counts the same as the outbound one,
// a trip with a stop adds the leg in between (Büyükada–Heybeliada 15 + Heybeliada–Bostancı 30).
const RETURNS: Record<string, number> = {
    'Büyükada|Bostancı': 35,
    'Heybeliada|Bostancı': 30,
    'Büyükada|Heybeliada|Bostancı': 45,
    'Heybeliada|Büyükada|Bostancı': 50,
    'Kınalıada|Bostancı': 25,
    'Burgazada|Kınalıada|Bostancı': 40,
};

// Between islands: the gap between the piers' published departure times.
const BETWEEN_ISLANDS: Record<string, number> = {
    'Büyükada|Heybeliada': 15,
    'Heybeliada|Büyükada': 15,
    'Kınalıada|Burgazada': 15,
    'Burgazada|Kınalıada': 15,
};

export const DURATIONS: Record<string, number> = { ...PUBLISHED, ...RETURNS, ...BETWEEN_ISLANDS };
