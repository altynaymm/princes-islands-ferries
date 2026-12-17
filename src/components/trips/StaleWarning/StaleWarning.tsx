import styles from "./StaleWarning.module.scss";

type StaleWarningProps = {
  days: number;
};

const StaleWarning = ({ days }: StaleWarningProps) => (
  <p className={styles.warning} role="status">
    Tarife {days} gündür yenilenemedi, saatler değişmiş olabilir. Çıkmadan önce taşıyıcının
    sitesinden kontrol et.
  </p>
);

export default StaleWarning;
