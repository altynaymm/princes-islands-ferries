import type { DropDownProps } from "@/types/searchForm";
import React from "react";
import styles from "./shared.module.scss";

const StationDropDown = React.memo(
  ({ stations, dest, handleDropdown }: DropDownProps) => {
    return (
      <div className={styles.dropDown}>
        {stations?.map((station) => (
          <div
            className={styles.dropDownElement}
            key={station}
            onClick={() => handleDropdown(station, dest)}
          >
            {station}
          </div>
        ))}
      </div>
    );
  },
);

export default StationDropDown;
