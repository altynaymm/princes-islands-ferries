import { useMemo } from "react";
import Screen from "@/components/layout/Screen/Screen";
import ScreenHeader from "@/components/layout/ScreenHeader/ScreenHeader";
import Schedule from "@/components/trips/Schedule/Schedule";
import TimetableStatus from "@/components/trips/TimetableStatus/TimetableStatus";
import IconButton from "@/components/ui/IconButton/IconButton";
import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import type { Journey } from "@/domain/journey";
import { searchTrips } from "@/domain/tripSearch";
import type { TimetableState } from "@/hooks/useTimetable";
import styles from "./TripListPage.module.scss";

type TripListPageProps = {
  timetable: TimetableState;
  journey: Journey;
  onBack: () => void;
  onSwap: () => void;
};

const TripListPage = ({ timetable, journey, onBack, onSwap }: TripListPageProps) => {
  const { routes, hasSyncFailed, retry } = timetable;
  const { from, to } = journey;
  const result = useMemo(() => routes && searchTrips(routes, { from, to }), [routes, from, to]);

  return (
    <Screen horizon="middle">
      <div className={styles.page}>
        <ScreenHeader
          title={`${from} → ${to}`}
          backLabel="Aramaya dön"
          onBack={onBack}
          action={
            <IconButton label="Yönü değiştir" variant="glass" onClick={onSwap}>
              <SwapIcon />
            </IconButton>
          }
        />
        {!result && <TimetableStatus hasSyncFailed={hasSyncFailed} onRetry={retry} />}
        {result?.trips.length === 0 && (
          <StatusMessage text="Bu iki iskele arasında doğrudan sefer yok." />
        )}
        {result && result.trips.length > 0 && (
          <Schedule key={`${from}|${to}`} {...result} hasSyncFailed={hasSyncFailed} />
        )}
      </div>
    </Screen>
  );
};

export default TripListPage;
