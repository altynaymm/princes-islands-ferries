import StationField from "@/components/search/StationField/StationField";
import Button from "@/components/ui/Button/Button";
import IconButton from "@/components/ui/IconButton/IconButton";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import type { Journey, JourneyField } from "@/domain/journey";
import styles from "./SearchForm.module.scss";

type SearchFormProps = {
  journey: Journey;
  onPick: (field: JourneyField) => void;
  onSwap: () => void;
  onSearch: () => void;
};

const SearchForm = ({ journey, onPick, onSwap, onSearch }: SearchFormProps) => (
  <div className={styles.form}>
    <div className={styles.fields}>
      <StationField label="Nereden" station={journey.from} onClick={() => onPick("from")} />
      <StationField label="Nereye" station={journey.to} onClick={() => onPick("to")} />
      <div className={styles.swap}>
        <IconButton label="Yönü değiştir" variant="solid" onClick={onSwap}>
          <SwapIcon />
        </IconButton>
      </div>
    </div>
    <Button title="Seferleri göster" onClick={onSearch} />
  </div>
);

export default SearchForm;
