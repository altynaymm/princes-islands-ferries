import InstallHint from "@/components/install/InstallHint/InstallHint";
import Screen from "@/components/layout/Screen/Screen";
import RecentJourneys from "@/components/search/RecentJourneys/RecentJourneys";
import SearchForm from "@/components/search/SearchForm/SearchForm";
import StationPicker from "@/components/search/StationPicker/StationPicker";
import { selectStation, swapJourney, type Journey, type JourneyDraft } from "@/domain/journey";
import { useOverlay } from "@/hooks/useOverlay";
import type { TimetableState } from "@/hooks/useTimetable";
import styles from "./Home.module.scss";

type HomeProps = {
  timetable: TimetableState;
  draft: JourneyDraft;
  onChange: (draft: JourneyDraft) => void;
  onSearch: (journey: Journey) => void;
};

const Home = ({ timetable, draft, onChange, onSearch }: HomeProps) => {
  const picker = useOverlay("picker");

  if (picker.value === "from" || picker.value === "to") {
    const field = picker.value;

    return (
      <Screen horizon="low">
        <StationPicker
          timetable={timetable}
          field={field}
          selected={draft[field]}
          onSelect={(station) => {
            onChange(selectStation(draft, field, station));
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
        <div className={styles.content}>
          <h1 className={styles.title}>Adaya mı, şehre mi?</h1>
          <SearchForm
            draft={draft}
            onPick={picker.open}
            onSwap={() => onChange(swapJourney(draft))}
            onSearch={onSearch}
          />
          <RecentJourneys routes={timetable.routes} onSelect={onSearch} />
          <InstallHint />
        </div>
      </div>
    </Screen>
  );
};

export default Home;
