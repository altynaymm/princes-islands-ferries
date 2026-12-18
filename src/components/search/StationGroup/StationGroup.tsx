import type { Region } from "@/domain/stations";
import styles from "./StationGroup.module.scss";

type StationGroupProps = {
  region: Region;
  stations: string[];
  selected: string | null;
  onSelect: (station: string) => void;
};

const REGION_NAMES: Record<Region, string> = {
  islands: "Adalar",
  asia: "Anadolu yakası",
  europe: "Avrupa yakası",
  other: "Diğer",
};

const StationGroup = ({ region, stations, selected, onSelect }: StationGroupProps) => (
  <section className={styles.group}>
    <h2 className={styles.title}>{REGION_NAMES[region]}</h2>
    <div className={styles.stations}>
      {stations.map((station) => (
        <button
          key={station}
          type="button"
          className={styles.station}
          aria-pressed={station === selected}
          onClick={() => onSelect(station)}
        >
          {station}
        </button>
      ))}
    </div>
  </section>
);

export default StationGroup;
