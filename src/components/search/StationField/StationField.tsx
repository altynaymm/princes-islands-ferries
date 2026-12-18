import styles from "./StationField.module.scss";

type StationFieldProps = {
  label: string;
  station: string | null;
  onClick: () => void;
};

const StationField = ({ label, station, onClick }: StationFieldProps) => (
  <button type="button" className={styles.field} onClick={onClick}>
    <span className={styles.label}>{label}</span>
    <span className={station ? styles.station : styles.placeholder}>{station ?? "İskele seç"}</span>
  </button>
);

export default StationField;
