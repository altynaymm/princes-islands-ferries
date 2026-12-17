import styles from "./Button.module.scss";

type ButtonProps = {
  title: string;
  onClick: () => void;
};

const Button = ({ title, onClick }: ButtonProps) => (
  <button type="button" className={styles.button} onClick={onClick}>
    {title}
  </button>
);

export default Button;
