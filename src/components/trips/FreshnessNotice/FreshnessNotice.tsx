import Notice from "@/components/ui/Notice/Notice";

type FreshnessNoticeProps = {
  staleDays: number | null;
  hasSyncFailed: boolean;
};

const FreshnessNotice = ({ staleDays, hasSyncFailed }: FreshnessNoticeProps) => {
  if (staleDays) {
    return (
      <Notice>
        Tarife {staleDays} gündür yenilenemedi, saatler değişmiş olabilir. Çıkmadan önce
        taşıyıcının sitesinden kontrol et.
      </Notice>
    );
  }

  if (hasSyncFailed) {
    return <Notice>Bağlantı kurulamadı. Telefonundaki kayıtlı tarifeyi görüyorsun.</Notice>;
  }

  return null;
};

export default FreshnessNotice;
