import type { FC } from "react";
import styles from "./Button.module.scss";
import type { ButtonProps } from "@/types/button";

const Button: FC<ButtonProps> = ({ title, icon, color, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={styles.button}
      style={{ "--btn-color": color } as React.CSSProperties}
    >
      {icon && (
        <img
          className={styles.swithButton}
          width={20}
          height={20}
          src={icon}
          alt="button-icon"
        />
      )}
      {title}
    </button>
  );
};

export default Button;
