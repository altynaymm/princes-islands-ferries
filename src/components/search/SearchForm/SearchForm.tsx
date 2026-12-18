import StationField from "@/components/search/StationField/StationField";
import Button from "@/components/ui/Button/Button";
import IconButton from "@/components/ui/IconButton/IconButton";
import SwapIcon from "@/components/ui/icons/SwapIcon";
import { isComplete, type Journey, type JourneyDraft, type JourneyField } from "@/domain/journey";
import styles from "./SearchForm.module.scss";

type SearchFormProps = {
  draft: JourneyDraft;
  onPick: (field: JourneyField) => void;
  onSwap: () => void;
  onSearch: (journey: Journey) => void;
};

const SearchForm = ({ draft, onPick, onSwap, onSearch }: SearchFormProps) => (
  <div className={styles.form}>
    <div className={styles.fields}>
      <StationField label="Nereden" station={draft.from} onClick={() => onPick("from")} />
      <StationField label="Nereye" station={draft.to} onClick={() => onPick("to")} />
      <div className={styles.swap}>
        <IconButton label="Yönü değiştir" variant="solid" onClick={onSwap}>
          <SwapIcon />
        </IconButton>
      </div>
    </div>
    <Button
      title="Seferleri göster"
      isDisabled={!isComplete(draft)}
      onClick={() => isComplete(draft) && onSearch(draft)}
    />
  </div>
);

export default SearchForm;
