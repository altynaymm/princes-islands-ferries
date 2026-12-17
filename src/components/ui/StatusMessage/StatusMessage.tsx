import styles from "./StatusMessage.module.scss";

type StatusMessageProps = {
  text: string;
  onRetry?: () => void;
};

const StatusMessage = ({ text, onRetry }: StatusMessageProps) => (
  <div className={styles.message} role="status">
    <p>{text}</p>
    {onRetry && (
      <button type="button" className={styles.retry} onClick={onRetry}>
        Tekrar dene
      </button>
    )}
  </div>
);

export default StatusMessage;
