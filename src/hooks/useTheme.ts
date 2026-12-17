import { getIstanbulMoment } from "@/domain/istanbulMoment";
import { getTheme, type ThemeName } from "@/domain/theme";
import { useNow } from "./useNow";

export const useTheme = (): ThemeName => getTheme(getIstanbulMoment(useNow()));
