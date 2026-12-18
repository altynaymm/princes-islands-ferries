import { useState } from "react";
import ReportPanel from "@/components/reports/ReportPanel/ReportPanel";
import ProviderLogo from "@/components/trips/ProviderLogo/ProviderLogo";
import StopTimeline from "@/components/trips/StopTimeline/StopTimeline";
import BottomSheet from "@/components/ui/BottomSheet/BottomSheet";
import { getTripSubject } from "@/domain/report";
import type { Trip } from "@/domain/trip";
import { formatRunDays } from "@/formatters/formatRunDays";
import { formatTripSummary } from "@/formatters/formatTripSummary";
import styles from "./TripDetail.module.scss";

type TripDetailProps = {
  trip: Trip;
  onClose: () => void;
};

const TripDetail = ({ trip, onClose }: TripDetailProps) => {
  const [isReporting, setIsReporting] = useState(false);

  return (
    <BottomSheet label={`${trip.departureTime} seferinin detayı`} onClose={onClose}>
      {isReporting ? (
        <ReportPanel subject={getTripSubject(trip)} onClose={onClose} />
      ) : (
        <div className={styles.detail}>
          <header className={styles.header}>
            <h2 className={styles.title}>{trip.lineName}</h2>
            <p className={styles.summary}>{formatTripSummary(trip)}</p>
          </header>
          <ProviderLogo provider={trip.provider} />
          <StopTimeline trip={trip} />
          <p className={styles.note}>
            {formatRunDays(trip.runDays)}
            {trip.isArrivalEstimated &&
              " Varış saatleri yaklaşıktır, taşıyıcının yayınladığı sürelerden hesaplandı."}
            {!trip.arrivalTime && " Taşıyıcı bu sefer için varış saati yayınlamıyor."}
          </p>
          <button type="button" className={styles.report} onClick={() => setIsReporting(true)}>
            Saat yanlış mı? <span className={styles.reportAction}>Bildir ›</span>
          </button>
        </div>
      )}
    </BottomSheet>
  );
};

export default TripDetail;
