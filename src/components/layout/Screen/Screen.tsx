import type { ReactNode } from "react";
import FerryScene, { type Horizon } from "@/components/layout/FerryScene/FerryScene";
import { useTheme } from "@/hooks/useTheme";
import styles from "./Screen.module.scss";

type ScreenProps = {
  horizon: Horizon;
  children: ReactNode;
};

const Screen = ({ horizon, children }: ScreenProps) => {
  const theme = useTheme();

  return (
    <div className={styles.screen} data-theme={theme}>
      <FerryScene theme={theme} horizon={horizon} />
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default Screen;
