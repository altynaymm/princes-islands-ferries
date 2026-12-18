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
};

const TripList = ({ trips, dayGroup, updatedAt, onSelect }: TripListProps) => (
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
    <div className={styles.footnote}>
      {trips.some((trip) => trip.isArrivalEstimated) && (
        <p>~ işaretli varış saatleri yaklaşıktır.</p>
      )}
      {updatedAt && <p>Tarife kontrolü: {formatDateTime(new Date(updatedAt))}</p>}
    </div>
  </section>
);

export default TripList;
