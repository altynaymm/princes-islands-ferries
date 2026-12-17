import type { ReactNode } from "react";
import styles from "./IconButton.module.scss";

type IconButtonProps = {
  label: string;
  variant: "plain" | "glass" | "solid";
  onClick: () => void;
  children: ReactNode;
};

const IconButton = ({ label, variant, onClick, children }: IconButtonProps) => (
  <button
    type="button"
    className={`${styles.button} ${styles[variant]}`}
    aria-label={label}
    onClick={onClick}
  >
    {children}
  </button>
);

export default IconButton;
