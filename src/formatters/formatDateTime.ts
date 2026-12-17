const formatter = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "Europe/Istanbul",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

// "17 Aralık 17:50"
export const formatDateTime = (date: Date): string => formatter.format(date);
