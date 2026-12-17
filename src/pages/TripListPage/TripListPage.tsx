import Screen from "@/components/layout/Screen/Screen";
import Schedule from "@/components/trips/Schedule/Schedule";
import StatusMessage from "@/components/trips/StatusMessage/StatusMessage";
import TripListHeader from "@/components/trips/TripListHeader/TripListHeader";
import type { Route } from "@/hooks/useRoute";
import { useTrips } from "@/hooks/useTrips";
import styles from "./TripListPage.module.scss";

type TripListPageProps = {
  route: Route;
  onBack: () => void;
  onSwap: () => void;
};

const TripListPage = ({ route, onBack, onSwap }: TripListPageProps) => {
  const { state, retry } = useTrips(route.from, route.to);

  return (
    <Screen horizon="middle">
      <div className={styles.page}>
        <TripListHeader from={route.from} to={route.to} onBack={onBack} onSwap={onSwap} />
        {state.status === "loading" && <StatusMessage text="Seferler yükleniyor…" />}
        {state.status === "error" && (
          <StatusMessage
            text="Seferler yüklenemedi. İnternet bağlantını kontrol et."
            onRetry={retry}
          />
        )}
        {state.status === "ready" && state.trips.length === 0 && (
          <StatusMessage text="Bu iki iskele arasında doğrudan sefer yok." />
        )}
        {state.status === "ready" && state.trips.length > 0 && <Schedule trips={state.trips} />}
      </div>
    </Screen>
  );
};

export default TripListPage;
