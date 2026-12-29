import type { IstanbulMoment } from "./istanbulMoment";

export type SunTimes = {
  sunrise: number;
  sunset: number;
};

const LATITUDE = 40.87; // Adalar
const LONGITUDE = 29.1;
const UTC_OFFSET_MINUTES = 180;
const HORIZON_DEGREES = -0.833; // refraction and the sun's radius
const DAY_MS = 24 * 60 * 60 * 1000;

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;
const toDegrees = (radians: number): number => (radians * 180) / Math.PI;

const getDayOfYear = ({ year, month, day }: IstanbulMoment): number =>
  (Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / DAY_MS;

// An approximate astronomical calculation; a few minutes off doesn't matter for the colour change.
export const getSunTimes = (moment: IstanbulMoment): SunTimes => {
  const angle = toRadians((360 / 365) * (getDayOfYear(moment) - 81));
  const equationOfTime =
    9.87 * Math.sin(2 * angle) - 7.53 * Math.cos(angle) - 1.5 * Math.sin(angle);
  const declination = toRadians(23.45 * Math.sin(angle));
  const latitude = toRadians(LATITUDE);

  const hourAngle = Math.acos(
    (Math.sin(toRadians(HORIZON_DEGREES)) - Math.sin(latitude) * Math.sin(declination)) /
      (Math.cos(latitude) * Math.cos(declination)),
  );
  const halfDay = toDegrees(hourAngle) * 4;
  const noon = 12 * 60 - 4 * LONGITUDE - equationOfTime + UTC_OFFSET_MINUTES;

  return { sunrise: noon - halfDay, sunset: noon + halfDay };
};
