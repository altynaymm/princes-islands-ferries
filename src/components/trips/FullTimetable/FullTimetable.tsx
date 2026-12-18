import { useState } from "react";
import DayTabs from "@/components/trips/DayTabs/DayTabs";
import TripList from "@/components/trips/TripList/TripList";
import { filterByDayGroup, getDayGroup } from "@/domain/dayGroup";
import { getServiceTime } from "@/domain/serviceDay";
import type { Trip, TripSearch } from "@/domain/trip";
import styles from "./FullTimetable.module.scss";

type FullTimetableProps = TripSearch & {
  onSelect: (trip: Trip) => void;
  onReport: () => void;
};

// Saatten bağımsız, günün bütün seferleri. İçinde bulunduğumuz günün tarifesiyle açılır.
const FullTimetable = ({ trips, updatedAt, onSelect, onReport }: FullTimetableProps) => {
  const [dayGroup, setDayGroup] = useState(() => getDayGroup(getServiceTime(new Date()).runDay));

  return (
    <>
      <DayTabs selected={dayGroup} onSelect={setDayGroup} />
      <div key={dayGroup} className={styles.scroll}>
        <TripList
          trips={filterByDayGroup(trips, dayGroup)}
          dayGroup={dayGroup}
          updatedAt={updatedAt}
          onSelect={onSelect}
          onReport={onReport}
        />
      </div>
    </>
  );
};

export default FullTimetable;
