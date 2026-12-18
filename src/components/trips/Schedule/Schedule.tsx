import FreshnessNotice from "@/components/trips/FreshnessNotice/FreshnessNotice";
import NextTrip from "@/components/trips/NextTrip/NextTrip";
import TripList from "@/components/trips/TripList/TripList";
import { getStaleDays } from "@/domain/freshness";
import { getUpcomingTrips } from "@/domain/schedule";
import type { Trip, TripSearch } from "@/domain/trip";
import { useNow } from "@/hooks/useNow";
import styles from "./Schedule.module.scss";

type ScheduleProps = TripSearch & {
  hasSyncFailed: boolean;
  onSelect: (trip: Trip) => void;
  onReport: () => void;
  onShowTimetable: () => void;
};

const Schedule = ({
  trips,
  updatedAt,
  hasSyncFailed,
  onSelect,
  onReport,
  onShowTimetable,
}: ScheduleProps) => {
  const now = useNow();
  const [next, ...following] = getUpcomingTrips(trips, now);
  const staleDays = updatedAt ? getStaleDays(new Date(updatedAt), now) : null;

  return (
    <div className={styles.scroll}>
      <div className={styles.highlight}>{next && <NextTrip {...next} onSelect={onSelect} />}</div>
      <FreshnessNotice staleDays={staleDays} hasSyncFailed={hasSyncFailed} />
      <button type="button" className={styles.timetableLink} onClick={onShowTimetable}>
        Başka bir gün mü gideceksin?
        <span className={styles.timetableAction}>Tüm tarife ›</span>
      </button>
      {following.length > 0 && (
        <TripList
          trips={following.map(({ trip }) => trip)}
          updatedAt={updatedAt}
          onSelect={onSelect}
          onReport={onReport}
        />
      )}
    </div>
  );
};

export default Schedule;
