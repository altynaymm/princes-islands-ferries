import type { Stop } from "@/types/schedule";
import styles from "./triplist.module.scss";
import sehirhatlari from "@/assets/icons/sehir_logo.webp";
import mavimarmara from "@/assets/icons/mavi-marmara.webp";
import prenstur from "@/assets/icons/prenstur.webp";

type TripItemProps = {
  provider: string;
  label: string;
  trip: Stop[];
  isSpecial: boolean ;
  from: string;
  to: string;
};

const providerIcons: Record<string, string> = {
  sehirhatlari: sehirhatlari,
  mavimarmara: mavimarmara,
  prenstur: prenstur,
};

const TripItem = ({
  provider,
  label,
  trip,
  isSpecial,
  from,
  to,
}: TripItemProps) => {
  console.log(trip);
  return (
    <div className={styles.tripItem}>
      <img
        alt="provider-icon"
        loading="lazy"
        height={36}
        src={providerIcons[provider]}
      />

      <p> {label} </p>
      <div className={styles.tripDest}>
        {trip.map((stop) => {
          const isActive = stop.station === from || stop.station === to;

          return (
            <div
              key={stop.station}
              className={`${styles.tripDestItem} ${isActive ? styles.tripHighlight : ""}`}
            >
              <p>{stop.station}</p>
              <p>{stop.time}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TripItem;
