import InstallHint from "@/components/install/InstallHint/InstallHint";
import Screen from "@/components/layout/Screen/Screen";
import SearchForm from "@/components/search/SearchForm/SearchForm";
import StationPicker from "@/components/search/StationPicker/StationPicker";
import { selectStation, swapJourney, type Journey } from "@/domain/journey";
import { useOverlay } from "@/hooks/useOverlay";
import type { TimetableState } from "@/hooks/useTimetable";
import styles from "./Home.module.scss";

type HomeProps = {
  timetable: TimetableState;
  journey: Journey;
  onChange: (journey: Journey) => void;
  onSearch: () => void;
};

const Home = ({ timetable, journey, onChange, onSearch }: HomeProps) => {
  const picker = useOverlay("picker");

  if (picker.value === "from" || picker.value === "to") {
    const field = picker.value;

    return (
      <Screen horizon="low">
        <StationPicker
          timetable={timetable}
          field={field}
          selected={journey[field]}
          onSelect={(station) => {
            onChange(selectStation(journey, field, station));
            picker.close();
          }}
          onBack={picker.close}
        />
      </Screen>
    );
  }

  return (
    <Screen horizon="low">
      <div className={styles.home}>
        <h1 className={styles.title}>Adalara ilk vapur kaçta?</h1>
        <SearchForm
          journey={journey}
          onPick={picker.open}
          onSwap={() => onChange(swapJourney(journey))}
          onSearch={onSearch}
        />
        <InstallHint />
      </div>
    </Screen>
  );
};

export default Home;
