import { useState } from "react";
import ScreenHeader from "@/components/layout/ScreenHeader/ScreenHeader";
import StationGroup from "@/components/search/StationGroup/StationGroup";
import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";
import type { JourneyField } from "@/domain/journey";
import { groupStations, searchStations } from "@/domain/stations";
import { useStations } from "@/hooks/useStations";
import styles from "./StationPicker.module.scss";

type StationPickerProps = {
  field: JourneyField;
  selected: string;
  onSelect: (station: string) => void;
  onBack: () => void;
};

const TITLES: Record<JourneyField, string> = {
  from: "Nereden biniyorsun?",
  to: "Nereye gidiyorsun?",
};

const StationPicker = ({ field, selected, onSelect, onBack }: StationPickerProps) => {
  const { state, retry } = useStations();
  const [query, setQuery] = useState("");
  const groups = state.status === "ready" ? groupStations(searchStations(state.data, query)) : [];

  return (
    <div className={styles.picker}>
      <ScreenHeader title={TITLES[field]} backLabel="Geri dön" onBack={onBack} />
      <label className={styles.search}>
        İskele ara
        <input
          type="search"
          className={styles.input}
          value={query}
          placeholder="Örneğin Kadıköy"
          autoComplete="off"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className={styles.groups}>
        {state.status === "loading" && <StatusMessage text="İskeleler yükleniyor…" />}
        {state.status === "error" && (
          <StatusMessage
            text="İskeleler yüklenemedi. İnternet bağlantını kontrol et."
            onRetry={retry}
          />
        )}
        {state.status === "ready" && groups.length === 0 && (
          <StatusMessage text="Bu adla bir iskele yok. Yazımı kontrol et." />
        )}
        {groups.map(({ region, stations }) => (
          <StationGroup
            key={region}
            region={region}
            stations={stations}
            selected={selected}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default StationPicker;
