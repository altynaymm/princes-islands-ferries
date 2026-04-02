import { useEffect, useRef, useState } from "react";
import styles from "./SearchForm.module.scss";
import DropDownList from "./DropDownList";
import StationInput from "./StationsInput";

type Props = {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onSwitch: () => void;
  stations: string[];
};

const SearchForm = ({ from, to, onFromChange, onToChange, onSwitch, stations }: Props) => {
  const [openDropdown, setOpenDropdown] = useState<"from" | "to" | false>(false);

  const handleDropdown = (station: string, dest: "from" | "to") => {
    if (dest === "from") {
      onFromChange(station);
      setOpenDropdown("to");
    } else {
      onToChange(station);
      setOpenDropdown(false);
    }
  };

  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.searchForm} ref={formRef}>
      <div>
        <label htmlFor="from">Nereden</label>
        <StationInput
          onClick={() => setOpenDropdown("from")}
          onChange={(e) => onFromChange(e.target.value)}
          value={from}
        />

        {openDropdown === "from" && (
          <div className={styles.formDropdown}>
            {stations?.map((e, index) => (
              <DropDownList
                station={e}
                onClick={() => handleDropdown(e, "from")}
                key={index}
              />
            ))}
          </div>
        )}
      </div>
      <button onClick={onSwitch}> switch </button>
      <div>
        <label htmlFor="to">Nereye</label>
        <StationInput
          onClick={() => setOpenDropdown("to")}
          onChange={(e) => onToChange(e.target.value)}
          value={to}
        />

        {openDropdown === "to" && (
          <div className={styles.formDropdown}>
            {stations?.map((e, index) => (
              <DropDownList
                station={e}
                onClick={() => handleDropdown(e, "to")}
                key={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
