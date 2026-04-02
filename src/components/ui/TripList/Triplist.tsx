import TripItem from "./TripItem";
import styles from "./triplist.module.scss";
import type { FoundTrip } from "@/utils/findTrips";

type TripListProps = {
  from: string;
  to: string;
  trips: FoundTrip[];
};

const TripList = ({ from, to, trips }: TripListProps) => {
  return (
    <div id="tripList" className={styles.tripList}>
      {trips.map((trip, index) => (
        <TripItem
          key={index}
          provider={trip.provider}
          label={trip.dayLabel}
          trip={trip.trip.stops}
          isSpecial={trip.trip.isSpecial ?? false}
          from={from}
          to={to}
        />
      ))}
    </div>
  );
};

export default TripList;
