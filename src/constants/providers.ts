import sehirHatlariLogo from "@/assets/icons/sehir_logo.webp";
import maviMarmaraLogo from "@/assets/icons/mavi-marmara.webp";
import prensTurLogo from "@/assets/icons/prenstur.webp";
import type { Provider } from "@/domain/trip";

type ProviderInfo = {
  name: string;
  logo: string;
};

export const PROVIDERS: Record<Provider, ProviderInfo> = {
  sehirhatlari: { name: "Şehir Hatları", logo: sehirHatlariLogo },
  mavimarmara: { name: "Mavi Marmara", logo: maviMarmaraLogo },
  "prens-tur": { name: "Prens Tur", logo: prensTurLogo },
};
