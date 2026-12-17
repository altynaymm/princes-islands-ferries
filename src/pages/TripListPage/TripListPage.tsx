import Screen from "@/components/layout/Screen/Screen";
import ScreenHeader from "@/components/layout/ScreenHeader/ScreenHeader";
import Schedule from "@/components/trips/Schedule/Schedule";
import IconButton from "@/components/ui/IconButton/IconButton";
import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import type { Journey } from "@/domain/journey";
import { useTrips } from "@/hooks/useTrips";
import styles from "./TripListPage.module.scss";

type TripListPageProps = {
  journey: Journey;
  onBack: () => void;
  onSwap: () => void;
};

const TripListPage = ({ journey, onBack, onSwap }: TripListPageProps) => {
  const { state, retry } = useTrips(journey);

  return (
    <Screen horizon="middle">
      <div className={styles.page}>
        <ScreenHeader
          title={`${journey.from} → ${journey.to}`}
          backLabel="Aramaya dön"
          onBack={onBack}
          action={
            <IconButton label="Yönü değiştir" variant="glass" onClick={onSwap}>
              <SwapIcon />
            </IconButton>
          }
        />
        {state.status === "loading" && <StatusMessage text="Seferler yükleniyor…" />}
        {state.status === "error" && (
          <StatusMessage
            text="Seferler yüklenemedi. İnternet bağlantını kontrol et."
            onRetry={retry}
          />
        )}
        {state.status === "ready" && state.data.trips.length === 0 && (
          <StatusMessage text="Bu iki iskele arasında doğrudan sefer yok." />
        )}
        {state.status === "ready" && state.data.trips.length > 0 && <Schedule {...state.data} />}
      </div>
    </Screen>
  );
};

export default TripListPage;
