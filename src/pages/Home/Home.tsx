import InstallHint from "@/components/install/InstallHint/InstallHint";
import Screen from "@/components/layout/Screen/Screen";
import RecentJourneys from "@/components/search/RecentJourneys/RecentJourneys";
import SearchForm from "@/components/search/SearchForm/SearchForm";
import StationPicker from "@/components/search/StationPicker/StationPicker";
import { clearUnreachable } from "@/domain/destinations";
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
  const { routes } = timetable;
  const picker = useOverlay("picker");
  const changeDraft = (next: JourneyDraft) =>
    onChange(routes ? clearUnreachable(next, routes) : next);

  if (picker.value === "from" || picker.value === "to") {
    const field = picker.value;

    return (
      <Screen horizon="low">
        <StationPicker
          timetable={timetable}
          field={field}
          draft={draft}
          onSelect={(station) => {
            changeDraft(selectStation(draft, field, station));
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
            onSwap={() => changeDraft(swapJourney(draft))}
            onSearch={onSearch}
          />
          <RecentJourneys routes={routes} onSelect={onSearch} />
          <InstallHint />
        </div>
      </div>
    </Screen>
  );
};

export default Home;
