import type { ReactNode } from "react";
import IconButton from "@/components/ui/IconButton/IconButton";
import BackIcon from "@/components/ui/icons/BackIcon";
import styles from "./ScreenHeader.module.scss";

type ScreenHeaderProps = {
  title: string;
  backLabel: string;
  onBack: () => void;
  action?: ReactNode;
};

const ScreenHeader = ({ title, backLabel, onBack, action }: ScreenHeaderProps) => (
  <header className={styles.header}>
    <IconButton label={backLabel} variant="plain" onClick={onBack}>
      <BackIcon />
    </IconButton>
    <h1 className={styles.title}>{title}</h1>
    {action}
  </header>
);

export default ScreenHeader;
