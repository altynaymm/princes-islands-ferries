import type { DayGroup } from "@/domain/dayGroup";
import styles from "./DayTabs.module.scss";

type DayOption = {
  group: DayGroup;
  isToday: boolean;
  tripCount: number;
};

type DayTabsProps = {
  options: DayOption[];
  selected: DayGroup;
  onSelect: (group: DayGroup) => void;
};

const LABELS: Record<DayGroup, string> = {
  weekdays: "Hafta içi + Cumartesi",
  holidays: "Pazar + tatil",
};

const DayTabs = ({ options, selected, onSelect }: DayTabsProps) => (
  <div className={styles.tabs}>
    {options.map(({ group, isToday, tripCount }) => (
      <button
        key={group}
        type="button"
        className={styles.tab}
        aria-pressed={group === selected}
        onClick={() => onSelect(group)}
      >
        <span className={styles.label}>{LABELS[group]}</span>
        <span className={styles.count}>
          {isToday && "Bugün · "}
          {tripCount} sefer
        </span>
      </button>
    ))}
  </div>
);

export default DayTabs;
