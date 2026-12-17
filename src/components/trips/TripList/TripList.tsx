import { useState } from "react";
import TripRow from "@/components/trips/TripRow/TripRow";
import type { DayGroup } from "@/domain/dayGroup";
import type { Trip } from "@/domain/trip";
import { formatRunDayNote } from "@/formatters/formatRunDayNote";
import styles from "./TripList.module.scss";

type TripListProps = {
  past: Trip[];
  upcoming: Trip[];
  dayGroup: DayGroup;
};

const TripList = ({ past, upcoming, dayGroup }: TripListProps) => {
  const [isPastVisible, setIsPastVisible] = useState(false);
  const visiblePast = isPastVisible ? past : [];
  const hasUnknownArrival = [...visiblePast, ...upcoming].some((trip) => !trip.arrivalTime);

  return (
    <section className={styles.list}>
      {past.length > 0 && (
        <button
          type="button"
          className={styles.pastToggle}
          aria-expanded={isPastVisible}
          onClick={() => setIsPastVisible((isVisible) => !isVisible)}
        >
          {isPastVisible ? "Geçen seferleri gizle" : `Geçen ${past.length} seferi göster`}
        </button>
      )}
      <ul className={styles.rows}>
        {visiblePast.map((trip) => (
          <TripRow key={trip.id} trip={trip} note={formatRunDayNote(trip, dayGroup)} isPast />
        ))}
        {upcoming.map((trip) => (
          <TripRow key={trip.id} trip={trip} note={formatRunDayNote(trip, dayGroup)} />
        ))}
      </ul>
      {hasUnknownArrival && (
        <p className={styles.footnote}>
          Mavi Marmara varış saati yayınlamıyor; bu seferlerde süre gösterilmez.
        </p>
      )}
    </section>
  );
};

export default TripList;
