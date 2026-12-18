import { PROVIDERS } from "@/constants/providers";
import type { Journey } from "@/domain/journey";
import type { TimetableRoute } from "@/domain/timetable";
import { formatWait } from "@/formatters/formatWait";
import { useRecentJourneys } from "@/hooks/useRecentJourneys";
import styles from "./RecentJourneys.module.scss";

type RecentJourneysProps = {
  routes: TimetableRoute[] | null;
  onSelect: (journey: Journey) => void;
};

const RecentJourneys = ({ routes, onSelect }: RecentJourneysProps) => {
  const recent = useRecentJourneys(routes);
  if (recent.length === 0) return null;

  return (
    <section className={styles.recent}>
      <h2 className={styles.title}>Son baktıkların</h2>
      <ul className={styles.list}>
        {recent.map(({ journey, trip, waitMinutes }) => (
          <li key={`${journey.from}|${journey.to}`}>
            <button type="button" className={styles.row} onClick={() => onSelect(journey)}>
              <span className={styles.info}>
                <span className={styles.journey}>
                  {journey.from} → {journey.to}
                </span>
                <span className={styles.detail}>{PROVIDERS[trip.provider].name}</span>
              </span>
              <span className={styles.next}>
                <span className={styles.time}>{trip.departureTime}</span>
                <span className={styles.detail}>{formatWait(waitMinutes)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RecentJourneys;
