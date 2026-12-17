import styles from "./StationField.module.scss";

type StationFieldProps = {
  label: string;
  station: string;
  onClick: () => void;
};

const StationField = ({ label, station, onClick }: StationFieldProps) => (
  <button type="button" className={styles.field} onClick={onClick}>
    <span className={styles.label}>{label}</span>
    <span className={styles.station}>{station}</span>
  </button>
);

export default StationField;
