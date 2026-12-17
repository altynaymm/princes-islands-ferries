import ProviderLogo from "@/components/trips/ProviderLogo/ProviderLogo";
import type { Trip } from "@/domain/trip";
import { formatDuration } from "@/formatters/formatDuration";
import { formatVia } from "@/formatters/formatVia";
import styles from "./TripRow.module.scss";

type TripRowProps = {
  trip: Trip;
  note: string | null;
  isPast?: boolean;
  onSelect: (trip: Trip) => void;
};

const TripRow = ({ trip, note, isPast = false, onSelect }: TripRowProps) => (
  <li>
    <button
      type="button"
      className={`${styles.row} ${isPast ? styles.past : ""}`}
      onClick={() => onSelect(trip)}
    >
      <span className={styles.departure}>{trip.departureTime}</span>
      <span className={styles.info}>
        <span className={styles.line}>{trip.lineName}</span>
        <span className={styles.via}>{formatVia(trip)}</span>
        {note && <span className={styles.note}>{note}</span>}
        <ProviderLogo provider={trip.provider} />
      </span>
      <span className={styles.arrival}>
        <span className={styles.duration}>
          {trip.durationMinutes === undefined ? "—" : formatDuration(trip.durationMinutes)}
        </span>
        {trip.arrivalTime && <span className={styles.via}>varış {trip.arrivalTime}</span>}
      </span>
    </button>
  </li>
);

export default TripRow;
