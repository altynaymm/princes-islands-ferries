import type { IstanbulMoment } from "./istanbulMoment";
import { getSunTimes } from "./sunTimes";

export type ThemeName = "day" | "sunset" | "night";

const DAWN_BEFORE_SUNRISE = 30;
const GLOW_BEFORE_SUNSET = 75;
const GLOW_AFTER_SUNSET = 40;

export const getTheme = (moment: IstanbulMoment): ThemeName => {
  const { sunrise, sunset } = getSunTimes(moment);
  const { minutes } = moment;

  if (minutes < sunrise - DAWN_BEFORE_SUNRISE) return "night";
  if (minutes < sunset - GLOW_BEFORE_SUNSET) return "day";
  return minutes < sunset + GLOW_AFTER_SUNSET ? "sunset" : "night";
};
