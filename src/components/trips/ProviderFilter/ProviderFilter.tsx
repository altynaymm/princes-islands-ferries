import { PROVIDERS } from "@/constants/providers";
import type { Provider } from "@/domain/trip";
import styles from "./ProviderFilter.module.scss";

type ProviderFilterProps = {
  providers: Provider[];
  selected: Provider | null;
  onSelect: (provider: Provider | null) => void;
};

const ProviderFilter = ({ providers, selected, onSelect }: ProviderFilterProps) => {
  if (providers.length < 2) return null;

  const options = [
    { value: null, label: "Tümü" },
    ...providers.map((provider) => ({ value: provider, label: PROVIDERS[provider].name })),
  ];

  return (
    <div className={styles.filter}>
      {options.map(({ value, label }) => (
        <button
          key={label}
          type="button"
          className={styles.chip}
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default ProviderFilter;
