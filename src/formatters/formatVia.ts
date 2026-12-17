import type { Trip } from "@/domain/trip";

export const formatVia = ({ stops, fromIndex, toIndex }: Trip): string => {
  const between = stops.slice(fromIndex + 1, toIndex);

  if (between.length === 0) return "Direkt";
  if (between.length === 1) return `${between[0].station} üzerinden`;
  return `${between.length} durak üzerinden`;
};
