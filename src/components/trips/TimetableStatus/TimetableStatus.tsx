import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";

type TimetableStatusProps = {
  hasSyncFailed: boolean;
  onRetry: () => void;
};

// Shown when no timetable is stored on the phone: the first launch, or no internet on the first launch.
const TimetableStatus = ({ hasSyncFailed, onRetry }: TimetableStatusProps) =>
  hasSyncFailed ? (
    <StatusMessage
      text="Tarife indirilemedi. İnternet bağlantını kontrol et."
      onRetry={onRetry}
    />
  ) : (
    <StatusMessage text="Tarife indiriliyor…" />
  );

export default TimetableStatus;
