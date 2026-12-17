import { formatDuration } from "./formatDuration";

export const formatWait = (minutes: number): string =>
  minutes === 0 ? "Şimdi" : `${formatDuration(minutes)} sonra`;
