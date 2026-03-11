import ferryIcon from "@/assets/icons/ferry.svg";
import peopleIcon from "@/assets/icons/people.svg";
import seaIcon from "@/assets/icons/sea.svg";
import styles from "./Home.module.scss";
import SearchForm from "@/components/ui/SearchFrom/SearchForm";

const Home = () => {
  return (
    <div className={styles.home}>
      <div className="wrapper">
        <h1>Find ferry schedules</h1>
        <SearchForm />
      </div>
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
    </div>
  );
};

export default Home;
