import ProviderLogo from "@/components/trips/ProviderLogo/ProviderLogo";
import type { Trip } from "@/domain/trip";
import { formatArrivalTime, formatTripDuration } from "@/formatters/formatArrival";
import { formatVia } from "@/formatters/formatVia";
import { formatWait } from "@/formatters/formatWait";
import styles from "./NextTrip.module.scss";

type NextTripProps = {
  trip: Trip;
  waitMinutes: number;
  onSelect: (trip: Trip) => void;
};

const NextTrip = ({ trip, waitMinutes, onSelect }: NextTripProps) => {
  const details = [formatVia(trip), formatArrivalTime(trip), formatTripDuration(trip)].filter(
    Boolean,
  );

  return (
    <button type="button" className={styles.nextTrip} onClick={() => onSelect(trip)}>
      <span className={styles.heading}>
        <span className={styles.wait}>{formatWait(waitMinutes)}</span>
        Sıradaki sefer
      </span>
      <span className={styles.main}>
        <span className={styles.time}>{trip.departureTime}</span>
        <ProviderLogo provider={trip.provider} />
      </span>
      <span className={styles.line}>{trip.lineName}</span>
      <span className={styles.details}>{details.join(" · ")}</span>
    </button>
  );
};

export default NextTrip;
