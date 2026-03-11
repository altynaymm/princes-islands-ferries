import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./SearchForm.module.scss";
import { useSchedules } from "@/hooks/useSchedules";
import { getStations } from "@/utils/getStations";
import DropDownList from "./DropDownList";
import StationInput from "./StationsInput";

const SearchForm = () => {
  const [from, setFrom] = useState("Bostancı");
  const [to, setTo] = useState("Büyükada");
  const { schedules } = useSchedules();

  const [openDropdown, setOpenDropdown] = useState<"from" | "to" | false>(
    false,
  );

  const stations = useMemo(() => {
    return getStations(schedules);
  }, [schedules]);

  const handleDropdown = (station: string, dest: "from" | "to") => {
    if (dest === "from") {
      setFrom(station);
      setOpenDropdown("to");
    } else setTo(station);
  };

  const handleSwitch = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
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
          onChange={(e) => setFrom(e.target.value)}
          value={from}
        ></StationInput>

        {openDropdown === "from" && (
          <div className={styles.formDropdown}>
            {stations?.map((e, index) => (
              <DropDownList
                station={e}
                onClick={() => handleDropdown(e, "from")}
                key={index}
              ></DropDownList>
            ))}
          </div>
        )}
      </div>
      <button onClick={handleSwitch}> switch </button>
      <div>
        <label htmlFor="to">Nereye</label>
        <StationInput
          onClick={() => setOpenDropdown("to")}
          onChange={(e) => setFrom(e.target.value)}
          value={to}
        ></StationInput>

        {openDropdown === "to" && (
          <div className={styles.formDropdown}>
            {stations?.map((e, index) => (
              <DropDownList
                station={e}
                onClick={() => handleDropdown(e, "to")}
                key={index}
              ></DropDownList>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
