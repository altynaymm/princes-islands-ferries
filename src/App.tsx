import { useRoute } from "./hooks/useRoute";
import Home from "./pages/Home/Home";
import TripListPage from "./pages/TripListPage/TripListPage";

const App = () => {
  const { route, navigate } = useRoute();

  if (!route) {
    return <Home onSearch={(from, to) => navigate({ from, to })} />;
  }

  return (
    <TripListPage
      route={route}
      onBack={() => navigate(null)}
      onSwap={() => navigate({ from: route.to, to: route.from }, { replace: true })}
    />
  );
};

export default App;
