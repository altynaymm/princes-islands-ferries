import { useMemo } from "react";
import Screen from "@/components/layout/Screen/Screen";
import ScreenHeader from "@/components/layout/ScreenHeader/ScreenHeader";
import FullTimetable from "@/components/trips/FullTimetable/FullTimetable";
import Schedule from "@/components/trips/Schedule/Schedule";
import TimetableStatus from "@/components/trips/TimetableStatus/TimetableStatus";
import TripDetail from "@/components/trips/TripDetail/TripDetail";
import IconButton from "@/components/ui/IconButton/IconButton";
import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import type { Journey } from "@/domain/journey";
import type { Trip } from "@/domain/trip";
import { searchTrips } from "@/domain/tripSearch";
import { useOverlay } from "@/hooks/useOverlay";
import { useRememberJourney } from "@/hooks/useRememberJourney";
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
  useRememberJourney(journey, Boolean(result?.trips.length));

  const fullTimetable = useOverlay("timetable");
  const detail = useOverlay("trip");
  const openTrip = (trip: Trip) => detail.open(trip.id);
  const selectedTrip = result?.trips.find((trip) => trip.id === detail.value);
  const tripDetail = selectedTrip && <TripDetail trip={selectedTrip} onClose={detail.close} />;

  if (result && fullTimetable.value) {
    return (
      <Screen horizon="low">
        <div className={styles.page}>
          <ScreenHeader
            title="Tüm tarife"
            subtitle={`${from} → ${to}`}
            backLabel="Sıradaki seferlere dön"
            onBack={fullTimetable.close}
          />
          <FullTimetable {...result} onSelect={openTrip} />
          {tripDetail}
        </div>
      </Screen>
    );
  }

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
          <Schedule
            key={`${from}|${to}`}
            {...result}
            hasSyncFailed={hasSyncFailed}
            onSelect={openTrip}
            onShowTimetable={() => fullTimetable.open("open")}
          />
        )}
        {tripDetail}
      </div>
    </Screen>
  );
};

export default TripListPage;
