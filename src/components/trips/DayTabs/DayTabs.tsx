import { DAY_GROUPS, type DayGroup } from "@/domain/dayGroup";
import styles from "./DayTabs.module.scss";

type DayTabsProps = {
  selected: DayGroup;
  onSelect: (group: DayGroup) => void;
};

const LABELS: Record<DayGroup, string> = {
  weekdays: "Hafta içi + Cumartesi",
  holidays: "Pazar + tatil",
};

const DayTabs = ({ selected, onSelect }: DayTabsProps) => (
  <div className={styles.tabs}>
    {DAY_GROUPS.map((group) => (
      <button
        key={group}
        type="button"
        className={styles.tab}
        aria-pressed={group === selected}
        onClick={() => onSelect(group)}
      >
        {LABELS[group]}
      </button>
    ))}
  </div>
);

export default DayTabs;
