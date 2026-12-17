import { useState } from "react";
import { DAY_GROUPS, filterByDayGroup, getDayGroup, type DayGroup } from "@/domain/dayGroup";
import { getIstanbulMoment, getTomorrow } from "@/domain/istanbulMoment";
import { getRunDay } from "@/domain/runDay";
import { filterByProvider, getFirstTrip, getProviders, splitByTime } from "@/domain/schedule";
import type { Provider, Trip } from "@/domain/trip";

// Kullanıcının seçimlerini iş kurallarıyla birleştirir; ekranın ihtiyacı olan veriyi hazırlar.
export const useSchedule = (trips: Trip[], now: Date) => {
  const moment = getIstanbulMoment(now);
  const { minutes } = moment;
  const runDay = getRunDay(moment);
  const todayGroup = getDayGroup(runDay);

  const [selectedGroup, setSelectedGroup] = useState<DayGroup | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

  const dayGroup = selectedGroup ?? todayGroup;
  const isToday = dayGroup === todayGroup;

  const providerTrips = filterByProvider(trips, selectedProvider);
  const visibleTrips = filterByDayGroup(providerTrips, dayGroup);
  const schedule = isToday
    ? splitByTime(visibleTrips, { runDay, minutes })
    : { past: [], next: null, upcoming: visibleTrips };

  return {
    ...schedule,
    minutes,
    isToday,
    dayGroup,
    selectDayGroup: setSelectedGroup,
    dayOptions: DAY_GROUPS.map((group) => ({
      group,
      isToday: group === todayGroup,
      tripCount: filterByDayGroup(trips, group).length,
    })),
    provider: selectedProvider,
    selectProvider: setSelectedProvider,
    providers: getProviders(trips),
    firstTripTomorrow: getFirstTrip(providerTrips, getRunDay(getTomorrow(now))),
  };
};
