import BackIcon from "@/components/ui/icons/BackIcon";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import styles from "./TripListHeader.module.scss";

type TripListHeaderProps = {
  from: string;
  to: string;
  onBack: () => void;
  onSwap: () => void;
};

const TripListHeader = ({ from, to, onBack, onSwap }: TripListHeaderProps) => (
  <header className={styles.header}>
    <button type="button" className={styles.back} onClick={onBack} aria-label="Aramaya dön">
      <BackIcon />
    </button>
    <h1 className={styles.title}>
      {from} → {to}
    </h1>
    <button type="button" className={styles.swap} onClick={onSwap} aria-label="Yönü değiştir">
      <SwapIcon />
    </button>
  </header>
);

export default TripListHeader;
