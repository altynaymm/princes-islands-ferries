import ferryIcon from "@/assets/icons/ferry.svg";
import peopleIcon from "@/assets/icons/people.svg";
import seaIcon from "@/assets/icons/sea.svg";
import styles from "./Home.module.scss";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import TripTable from "@/components/ui/TripTable/TripTable";
import { useTripSearch } from "@/hooks/useTripSearch";

const Home = () => {
  const { table, search } = useTripSearch();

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
          <TripTable table={table} />
        </div>
      </section>
    </div>
  );
};

export default Home;
