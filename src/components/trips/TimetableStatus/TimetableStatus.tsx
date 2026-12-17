import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";

type TimetableStatusProps = {
  hasSyncFailed: boolean;
  onRetry: () => void;
};

// Telefonda kayıtlı tarife yokken gösterilir: ilk açılış ya da ilk açılışta internetsizlik.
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
