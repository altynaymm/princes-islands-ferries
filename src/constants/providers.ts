import sehirhatlari from "@/assets/icons/sehir_logo.webp";
import mavimarmara from "@/assets/icons/mavi-marmara.webp";
import prensTur from "@/assets/icons/prenstur.webp";

export type ProviderMeta = {
    name: string;
    icon: string;
};

export const PROVIDER_META: Record<string, ProviderMeta> = {
    sehirhatlari: { name: "Şehir Hatları", icon: sehirhatlari },
    mavimarmara: { name: "Mavi Marmara", icon: mavimarmara },
    "prens-tur": { name: "Prens Tur", icon: prensTur },
};
