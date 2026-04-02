import ferryIcon from "@/assets/icons/ferry.svg";
import peopleIcon from "@/assets/icons/people.svg";
import seaIcon from "@/assets/icons/sea.svg";
import styles from "./Home.module.scss";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import TripList from "@/components/ui/TripList/Triplist";
import { useState } from "react";
import { useSchedules } from "@/hooks/useSchedules";
import findTrips, { type FoundTrip } from "@/utils/findTrips";

const Home = () => {
  const [trips, setTrips] = useState<FoundTrip[]>([]);
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const { schedules } = useSchedules();

  const search = (from: string, to: string) => {
    const result = findTrips(schedules, from, to);
    setTo(to);
    setFrom(from);
    setTrips(result);
  };

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className="wrapper">
          <h1>Find ferry schedules</h1>
          <SearchForm onSearch={search} />
        </div>
      </section>

      <div className={styles.icons}>
        <div className={styles.iconsTop}>
          <img
            src={ferryIcon}
            width={380}
            height={150}
            alt="ferry-icon"
            className={styles.ferryIcon}
          ></img>
          <img
            src={peopleIcon}
            width={380}
            height={150}
            alt="people-icon"
            className={styles.peopleIcon}
          ></img>
        </div>
        <img
          width={2049}
          height={150}
          src={seaIcon}
          alt="sea-icon"
          className={styles.seaIcon}
        ></img>
      </div>

      <section className={styles.results}>
        <div className="wrapper">
          <TripList from={from} to={to} trips={trips} />
        </div>
      </section>
    </div>
  );
};

export default Home;
