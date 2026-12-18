import styles from "./Button.module.scss";

type ButtonProps = {
  title: string;
  isDisabled?: boolean;
  onClick: () => void;
};

const Button = ({ title, isDisabled = false, onClick }: ButtonProps) => (
  <button type="button" className={styles.button} disabled={isDisabled} onClick={onClick}>
    {title}
  </button>
);

export default Button;
