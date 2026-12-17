import { PROVIDERS } from "@/constants/providers";
import type { Provider } from "@/domain/trip";
import styles from "./ProviderLogo.module.scss";

type ProviderLogoProps = {
  provider: Provider;
};

const ProviderLogo = ({ provider }: ProviderLogoProps) => {
  const { name, logo } = PROVIDERS[provider];

  return (
    <span className={styles.badge}>
      <img className={styles.logo} src={logo} alt={name} />
    </span>
  );
};

export default ProviderLogo;
