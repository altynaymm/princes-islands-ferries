import Screen from "@/components/layout/Screen/Screen";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import styles from "./Home.module.scss";

type HomeProps = {
  onSearch: (from: string, to: string) => void;
};

const Home = ({ onSearch }: HomeProps) => (
  <Screen horizon="low">
    <div className={styles.home}>
      <h1 className={styles.title}>Adalara ilk vapur kaçta?</h1>
      <SearchForm onSearch={onSearch} />
    </div>
  </Screen>
);

export default Home;
