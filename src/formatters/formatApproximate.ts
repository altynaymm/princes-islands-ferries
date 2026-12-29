// Puts "~" in front of values we calculated that the carrier doesn't publish.
export const formatApproximate = (text: string, isEstimated = false): string =>
  isEstimated ? `~${text}` : text;
