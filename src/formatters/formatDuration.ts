const joinUnits = (units: [number, string][]): string =>
  units
    .filter(([amount]) => amount > 0)
    .map(([amount, unit]) => `${amount} ${unit}`)
    .join(" ");

export const formatDuration = (totalMinutes: number): string => {
  const hours = Math.floor(totalMinutes / 60);
  if (hours === 0) return `${totalMinutes} dk`;

  const days = Math.floor(hours / 24);
  return days === 0
    ? joinUnits([
        [hours, "sa"],
        [totalMinutes % 60, "dk"],
      ])
    : joinUnits([
        [days, "gün"],
        [hours % 24, "sa"],
      ]);
};
