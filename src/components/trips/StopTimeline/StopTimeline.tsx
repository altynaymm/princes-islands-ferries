import { getStopRole, type StopRole } from "@/domain/stopRole";
import type { Trip } from "@/domain/trip";
import { formatApproximate } from "@/formatters/formatApproximate";
import styles from "./StopTimeline.module.scss";

type StopTimelineProps = {
  trip: Trip;
};

const ROLE_LABELS: Partial<Record<StopRole, string>> = {
  boarding: "biniş",
  alighting: "iniş",
};

const StopTimeline = ({ trip }: StopTimelineProps) => (
  <ol className={styles.timeline}>
    {trip.stops.map(({ station, time, isEstimated }, index) => {
      const role = getStopRole(index, trip);

      return (
        <li key={index} className={`${styles.stop} ${styles[role]}`}>
          <span className={styles.time}>{time ? formatApproximate(time, isEstimated) : "—"}</span>
          <span className={styles.marker} aria-hidden="true" />
          <span className={styles.station}>
            {station}
            {ROLE_LABELS[role] && <span className={styles.role}> · {ROLE_LABELS[role]}</span>}
          </span>
        </li>
      );
    })}
  </ol>
);

export default StopTimeline;
