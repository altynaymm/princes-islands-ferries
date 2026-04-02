import { forwardRef } from "react";
import styles from "./shared.module.scss";

const StationInput = forwardRef<
  HTMLInputElement,
  {
    value: string;
    onClick: () => void;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }
>(({ value, onClick, onChange }, ref) => (
  <input
    className={styles.stationInput}
    ref={ref}
    value={value}
    onClick={onClick}
    onChange={onChange}
    type="text"
    name="destination"
    id="destination"
  />
));

export default StationInput;
