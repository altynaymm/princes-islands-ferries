import DayTabs from "@/components/trips/DayTabs/DayTabs";
import FreshnessNotice from "@/components/trips/FreshnessNotice/FreshnessNotice";
import NextTrip from "@/components/trips/NextTrip/NextTrip";
import ProviderFilter from "@/components/trips/ProviderFilter/ProviderFilter";
import ScheduleSummary from "@/components/trips/ScheduleSummary/ScheduleSummary";
import TripDetail from "@/components/trips/TripDetail/TripDetail";
import TripList from "@/components/trips/TripList/TripList";
import { getStaleDays } from "@/domain/freshness";
import type { TripSearch } from "@/domain/trip";
import { useNow } from "@/hooks/useNow";
import { useOverlay } from "@/hooks/useOverlay";
import { useSchedule } from "@/hooks/useSchedule";
import styles from "./Schedule.module.scss";

type ScheduleProps = TripSearch & {
  hasSyncFailed: boolean;
};

const Schedule = ({ trips, updatedAt, hasSyncFailed }: ScheduleProps) => {
  const now = useNow();
  const schedule = useSchedule(trips, now);
  const staleDays = updatedAt ? getStaleDays(new Date(updatedAt), now) : null;
  const detail = useOverlay("trip");
  const selectedTrip = trips.find((trip) => trip.id === detail.value);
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
              onSelect={(trip) => detail.open(trip.id)}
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
        <FreshnessNotice staleDays={staleDays} hasSyncFailed={hasSyncFailed} />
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
            updatedAt={updatedAt}
            onSelect={(trip) => detail.open(trip.id)}
          />
        )}
      </div>
      {selectedTrip && <TripDetail trip={selectedTrip} onClose={detail.close} />}
    </>
  );
};

export default Schedule;
