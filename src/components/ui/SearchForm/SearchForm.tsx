import { useRef, useState } from "react";
import styles from "./shared.module.scss";
import useStationSearch from "@/hooks/useStationSearch";
import useClickOutside from "@/hooks/useClickOutside";
import StationField from "./StationField";
import { useStations } from "@/hooks/useStations";
import { validateSearch } from "@/utils/validateSearch";
import Button from "../Button/Button";
import SearchIcon from "@/assets/icons/search.svg";
import SwitchIcon from "@/assets/icons/switch.svg";

type SearchFormProps = {
  onSearch: (from: string, to: string) => void | Promise<void>;
};

const SearchForm = ({ onSearch }: SearchFormProps) => {
  const {
    setFrom,
    from,
    to,
    setTo,
    setOpenDropdown,
    handleSwitch,
    openDropdown,
    handleDropdown,
  } = useStationSearch();

  const formRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLInputElement>(null);
  const { stations } = useStations();

  useClickOutside(formRef, () => {
    setOpenDropdown(null);
  });

  const [error, setErrorMessage] = useState<string | null>(null);

  const handleSearch = () => {
    const error = validateSearch(from, to, stations);

    if (error) {
      setErrorMessage(error.message);

      if (error.type === "same") {
        setOpenDropdown("to");
        toRef.current?.focus();
      }
      return;
    }
    setErrorMessage(null);
    onSearch(from, to);
    window.location.href = "#tripList";
  };

  return (
    <div className={styles.searchForm} ref={formRef}>
      <div className={styles.fieldsWrapper}>
        <StationField
          value={from}
          label="Nereden"
          dest="from"
          handleState={setFrom}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          handleDropdown={handleDropdown}
          stations={stations}
        />

        <button className={styles.switchButton} onClick={handleSwitch}>
          <img width={20} height={20} src={SwitchIcon} />
        </button>

        {error && <p>{error}</p>}
        <StationField
          ref={toRef}
          value={to}
          label="Nereye"
          dest="to"
          handleState={setTo}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          handleDropdown={handleDropdown}
          stations={stations}
        />
      </div>

      <Button
        icon={SearchIcon}
        title="Seferleri göster"
        color="orange"
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchForm;
