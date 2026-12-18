import TripRow from "@/components/trips/TripRow/TripRow";
import type { DayGroup } from "@/domain/dayGroup";
import type { Trip } from "@/domain/trip";
import { formatDateTime } from "@/formatters/formatDateTime";
import { formatRunDayNote } from "@/formatters/formatRunDayNote";
import styles from "./TripList.module.scss";

type TripListProps = {
  trips: Trip[];
  dayGroup?: DayGroup;
  updatedAt: string | null;
  onSelect: (trip: Trip) => void;
  onReport: () => void;
};

const TripList = ({ trips, dayGroup, updatedAt, onSelect, onReport }: TripListProps) => (
  <section className={styles.list}>
    <ul className={styles.rows}>
      {trips.map((trip) => (
        <TripRow
          key={trip.id}
          trip={trip}
          note={dayGroup ? formatRunDayNote(trip, dayGroup) : null}
          onSelect={onSelect}
        />
      ))}
    </ul>
    <div className={styles.footer}>
      <div className={styles.footnote}>
        {trips.some((trip) => trip.isArrivalEstimated) && (
          <p>~ işaretli varış saatleri yaklaşıktır.</p>
        )}
        {updatedAt && <p>Tarife kontrolü: {formatDateTime(new Date(updatedAt))}</p>}
      </div>
      <button type="button" className={styles.report} onClick={onReport}>
        Yanlış mı var? ›
      </button>
    </div>
  </section>
);

export default TripList;
