import ProviderLogo from "@/components/trips/ProviderLogo/ProviderLogo";
import { toMinutes } from "@/domain/time";
import type { Trip } from "@/domain/trip";
import { formatDuration } from "@/formatters/formatDuration";
import { formatVia } from "@/formatters/formatVia";
import { formatWait } from "@/formatters/formatWait";
import styles from "./NextTrip.module.scss";

type NextTripProps = {
  trip: Trip;
  currentMinutes: number;
  onSelect: (trip: Trip) => void;
};

const NextTrip = ({ trip, currentMinutes, onSelect }: NextTripProps) => {
  const details = [
    formatVia(trip),
    trip.arrivalTime && `varış ${trip.arrivalTime}`,
    trip.durationMinutes && formatDuration(trip.durationMinutes),
  ].filter(Boolean);

  return (
    <button type="button" className={styles.nextTrip} onClick={() => onSelect(trip)}>
      <span className={styles.heading}>
        <span className={styles.wait}>
          {formatWait(toMinutes(trip.departureTime) - currentMinutes)}
        </span>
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
