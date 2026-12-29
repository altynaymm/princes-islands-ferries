import { useState } from "react";
import { EMPTY_JOURNEY, swapJourney, type Journey, type JourneyDraft } from "./domain/journey";
import { useRoute } from "./hooks/useRoute";
import { useTimetable } from "./hooks/useTimetable";
import Home from "./pages/Home/Home";
import TripListPage from "./pages/TripListPage/TripListPage";

const App = () => {
  const timetable = useTimetable();
  const { route, navigate } = useRoute();
  const [draft, setDraft] = useState<JourneyDraft>(route ?? EMPTY_JOURNEY);

  // When going back to search, the fields keep the last viewed journey.
  const openJourney = (journey: Journey, options?: { replace: boolean }) => {
    setDraft(journey);
    navigate(journey, options);
  };

  if (!route) {
    return <Home timetable={timetable} draft={draft} onChange={setDraft} onSearch={openJourney} />;
  }

  return (
    <TripListPage
      timetable={timetable}
      journey={route}
      onBack={() => navigate(null)}
      onSwap={() => openJourney(swapJourney(route), { replace: true })}
    />
  );
};

export default App;
