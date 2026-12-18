import Button from "@/components/ui/Button/Button";
import styles from "./ReportThanks.module.scss";

type ReportThanksProps = {
  onClose: () => void;
};

const ReportThanks = ({ onClose }: ReportThanksProps) => (
  <div className={styles.thanks} role="status">
    <h2 className={styles.title}>Teşekkürler!</h2>
    <p className={styles.text}>
      Kontrol edip düzelteceğiz. O zamana kadar iskeledeki tarifeye güven.
    </p>
    <Button title="Tamam" onClick={onClose} />
  </div>
);

export default ReportThanks;
