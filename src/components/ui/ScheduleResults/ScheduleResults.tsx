import type { GroupedSchedule } from "@/utils/filterTrips";
import styles from "./ScheduleResults.module.scss";

type Props = {
  groups: GroupedSchedule[];
};

const ScheduleResults = ({ groups }: Props) => {
  if (groups.length === 0) return null;

  return (
    <div className={styles.results}>
      {groups.map((group) => (
        <div key={group.period} className={styles.group}>
          <div className={styles.periodLabel}>{group.label}</div>
          {group.trips.map((trip, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.left}>
                <span className={styles.departure}>{trip.departureTime}</span>
                {trip.arrivalTime && (
                  <span className={styles.arrival}>
                    прибытие {trip.arrivalTime}
                  </span>
                )}
              </div>

              <div className={styles.middle}>
                {trip.duration ? (
                  <>
                    <span className={styles.line} />
                    <span className={styles.duration}>{trip.duration}</span>
                    <span className={styles.line} />
                  </>
                ) : (
                  <span className={styles.fullLine} />
                )}
              </div>

              <div className={styles.right}>
                <div className={styles.stops}>
                  <span className={styles.stopsLabel}>остановки</span>
                  <span className={styles.stopsCount}>{trip.stopsCount}</span>
                </div>
                <div className={styles.providerInfo}>
                  <span className={styles.provider}>{trip.provider}</span>
                  {trip.isSpecial && (
                    <span className={styles.badge}>особый</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ScheduleResults;
