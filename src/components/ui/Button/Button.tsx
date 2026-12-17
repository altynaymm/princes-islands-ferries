import type { CSSProperties } from "react";
import styles from "./Button.module.scss";
import type { ButtonProps } from "@/types/button";

const Button = ({ title, color, onClick }: ButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={styles.button}
    style={{ "--btn-color": color } as CSSProperties}
  >
    {title}
  </button>
);

export default Button;
