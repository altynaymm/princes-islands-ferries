import { useState } from "react";
import ScreenHeader from "@/components/layout/ScreenHeader/ScreenHeader";
import StationGroup from "@/components/search/StationGroup/StationGroup";
import TimetableStatus from "@/components/trips/TimetableStatus/TimetableStatus";
import StatusMessage from "@/components/ui/StatusMessage/StatusMessage";
import type { JourneyField } from "@/domain/journey";
import { groupStations, searchStations } from "@/domain/stations";
import { getStations } from "@/domain/timetable";
import type { TimetableState } from "@/hooks/useTimetable";
import styles from "./StationPicker.module.scss";

type StationPickerProps = {
  timetable: TimetableState;
  field: JourneyField;
  selected: string | null;
  onSelect: (station: string) => void;
  onBack: () => void;
};

const TITLES: Record<JourneyField, string> = {
  from: "Nereden biniyorsun?",
  to: "Nereye gidiyorsun?",
};

const StationPicker = ({ timetable, field, selected, onSelect, onBack }: StationPickerProps) => {
  const { routes, hasSyncFailed, retry } = timetable;
  const [query, setQuery] = useState("");
  const groups = routes ? groupStations(searchStations(getStations(routes), query)) : [];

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
        {!routes && <TimetableStatus hasSyncFailed={hasSyncFailed} onRetry={retry} />}
        {routes && groups.length === 0 && (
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
