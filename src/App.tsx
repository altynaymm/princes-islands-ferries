import { useState } from "react";
import { DEFAULT_JOURNEY, swapJourney } from "./domain/journey";
import { useRoute } from "./hooks/useRoute";
import { useTimetable } from "./hooks/useTimetable";
import Home from "./pages/Home/Home";
import TripListPage from "./pages/TripListPage/TripListPage";

const App = () => {
  const timetable = useTimetable();
  const { route, navigate } = useRoute();
  const [journey, setJourney] = useState(route ?? DEFAULT_JOURNEY);

  if (!route) {
    return (
      <Home
        timetable={timetable}
        journey={journey}
        onChange={setJourney}
        onSearch={() => navigate(journey)}
      />
    );
  }

  const swapDirection = () => {
    const swapped = swapJourney(route);
    setJourney(swapped);
    navigate(swapped, { replace: true });
  };

  return (
    <TripListPage
      timetable={timetable}
      journey={route}
      onBack={() => navigate(null)}
      onSwap={swapDirection}
    />
  );
};

export default App;
