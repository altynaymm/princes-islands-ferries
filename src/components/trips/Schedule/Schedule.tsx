import { useState } from "react";
import DayTabs from "@/components/trips/DayTabs/DayTabs";
import NextTrip from "@/components/trips/NextTrip/NextTrip";
import ProviderFilter from "@/components/trips/ProviderFilter/ProviderFilter";
import ScheduleSummary from "@/components/trips/ScheduleSummary/ScheduleSummary";
import TripDetail from "@/components/trips/TripDetail/TripDetail";
import TripList from "@/components/trips/TripList/TripList";
import type { Trip } from "@/domain/trip";
import { useNow } from "@/hooks/useNow";
import { useSchedule } from "@/hooks/useSchedule";
import styles from "./Schedule.module.scss";

type ScheduleProps = {
  trips: Trip[];
};

const Schedule = ({ trips }: ScheduleProps) => {
  const schedule = useSchedule(trips, useNow());
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const { past, next, upcoming, isToday, firstTripTomorrow } = schedule;

  return (
    <>
      <DayTabs
        options={schedule.dayOptions}
        selected={schedule.dayGroup}
        onSelect={schedule.selectDayGroup}
      />
      <div className={styles.scroll}>
        <div className={styles.highlight}>
          {next && (
            <NextTrip
              trip={next}
              currentMinutes={schedule.minutes}
              onSelect={setSelectedTrip}
            />
          )}
          {!next && isToday && (
            <ScheduleSummary
              label="Bugün başka sefer yok. Yarın ilk sefer:"
              value={firstTripTomorrow?.departureTime ?? "—"}
            />
          )}
          {!isToday && upcoming.length > 0 && (
            <ScheduleSummary
              label="İlk ve son kalkış"
              value={`${upcoming[0].departureTime} – ${upcoming[upcoming.length - 1].departureTime}`}
            />
          )}
        </div>
        <ProviderFilter
          providers={schedule.providers}
          selected={schedule.provider}
          onSelect={schedule.selectProvider}
        />
        {past.length + upcoming.length > 0 && (
          <TripList
            past={past}
            upcoming={upcoming}
            dayGroup={schedule.dayGroup}
            onSelect={setSelectedTrip}
          />
        )}
      </div>
      {selectedTrip && <TripDetail trip={selectedTrip} onClose={() => setSelectedTrip(null)} />}
    </>
  );
};

export default Schedule;
