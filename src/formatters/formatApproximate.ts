// Taşıyıcının yayınlamadığı, bizim hesapladığımız değerlerin başına "~" koyar.
export const formatApproximate = (text: string, isEstimated = false): string =>
  isEstimated ? `~${text}` : text;
