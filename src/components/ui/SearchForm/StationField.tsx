import StationDropDown from "./StationDropDown";
import StationInput from "./StationInput";
import type { StationFieldProps } from "@/types/searchForm";
import styles from "./shared.module.scss";

export default function StationField({
  ref,
  value,
  label,
  dest,
  handleState,
  openDropdown,
  setOpenDropdown,
  handleDropdown,
  stations,
}: StationFieldProps) {
  return (
    <div className={styles.stationField}>
      <label htmlFor="destination">{label}</label>
      <StationInput
        ref={ref}
        onClick={() => setOpenDropdown(dest)}
        onChange={(e) => handleState(e.target.value)}
        value={value}
      />
      {openDropdown === dest && (
        <StationDropDown
          stations={stations}
          dest={dest}
          handleDropdown={handleDropdown}
        ></StationDropDown>
      )}
    </div>
  );
}
