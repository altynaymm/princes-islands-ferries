import { useEffect } from "react";
import { getStations } from "./src/utils/getStations";
import { useSchedules } from "./src/hooks/useSchedules";

function App() {
  const { schedules } = useSchedules();

  useEffect(() => {
    const stations = getStations(schedules);
    console.log(stations);
  }, [schedules]);

  return <div className="app">salem</div>;
}

export default App;
