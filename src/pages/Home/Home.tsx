import { useMemo, useState } from "react";
import ferryIcon from "@/assets/icons/ferry.svg";
import peopleIcon from "@/assets/icons/people.svg";
import seaIcon from "@/assets/icons/sea.svg";
import styles from "./Home.module.scss";
import SearchForm from "@/components/ui/SearchFrom/SearchForm";
import ScheduleResults from "@/components/ui/ScheduleResults/ScheduleResults";
import { useSchedules } from "@/hooks/useSchedules";
import { getStations } from "@/utils/getStations";
import { filterAndGroupTrips } from "@/utils/filterTrips";

const Home = () => {
  const [from, setFrom] = useState("Bostancı");
  const [to, setTo] = useState("Büyükada");
  const { schedules } = useSchedules();

  const stations = useMemo(() => getStations(schedules), [schedules]);

  const groups = useMemo(
    () => filterAndGroupTrips(schedules, from, to),
    [schedules, from, to]
  );

  const handleSwitch = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className={styles.home}>
      <div className="wrapper">
        <h1>Find ferry schedules</h1>
        <SearchForm
          from={from}
          to={to}
          onFromChange={setFrom}
          onToChange={setTo}
          onSwitch={handleSwitch}
          stations={stations}
        />
        <ScheduleResults groups={groups} />
      </div>
      <div className={styles.icons}>
        <div className={styles.iconsTop}>
          <img
            src={ferryIcon}
            width={380}
            height={150}
            alt="ferry-icon"
            className={styles.ferryIcon}
          />
          <img
            src={peopleIcon}
            width={380}
            height={150}
            alt="people-icon"
            className={styles.peopleIcon}
          />
        </div>
        <img
          width={2049}
          height={150}
          src={seaIcon}
          alt="sea-icon"
          className={styles.seaIcon}
        />
      </div>
    </div>
  );
};

export default Home;
