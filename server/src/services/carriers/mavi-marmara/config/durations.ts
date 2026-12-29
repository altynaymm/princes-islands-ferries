// Mavi Marmara'nın yayınladığı sefer süreleri (dakika), Aralık 2026.
// Anahtar, vapurun uğradığı iskeleler: "Bostancı|Heybeliada|Büyükada" = Heybeliada uğraklı Büyükada.
const PUBLISHED: Record<string, number> = {
    'Bostancı|Büyükada': 35,
    'Bostancı|Heybeliada': 30,
    'Bostancı|Heybeliada|Büyükada': 50,
    'Bostancı|Büyükada|Heybeliada': 50,
    'Bostancı|Kınalıada': 25,
    'Bostancı|Kınalıada|Burgazada': 40,
};

// Taşıyıcı dönüş sürelerini yayınlamıyor: direkt seferi gidişle aynı sayıyor,
// uğraklı seferde ara süreyi ekliyoruz (Büyükada–Heybeliada 15 + Heybeliada–Bostancı 30).
const RETURNS: Record<string, number> = {
    'Büyükada|Bostancı': 35,
    'Heybeliada|Bostancı': 30,
    'Büyükada|Heybeliada|Bostancı': 45,
    'Heybeliada|Büyükada|Bostancı': 50,
    'Kınalıada|Bostancı': 25,
    'Burgazada|Kınalıada|Bostancı': 40,
};

// Adalar arası: iskelelerin yayınlanan kalkış saatleri arasındaki fark.
const BETWEEN_ISLANDS: Record<string, number> = {
    'Büyükada|Heybeliada': 15,
    'Heybeliada|Büyükada': 15,
    'Kınalıada|Burgazada': 15,
    'Burgazada|Kınalıada': 15,
};

export const DURATIONS: Record<string, number> = { ...PUBLISHED, ...RETURNS, ...BETWEEN_ISLANDS };
