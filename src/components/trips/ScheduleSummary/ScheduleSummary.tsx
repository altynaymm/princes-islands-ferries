import styles from "./ScheduleSummary.module.scss";

type ScheduleSummaryProps = {
  label: string;
  value: string;
};

// Sıradaki sefer yokken onun yerini alan kısa bilgi.
const ScheduleSummary = ({ label, value }: ScheduleSummaryProps) => (
  <section className={styles.summary}>
    <p className={styles.label}>{label}</p>
    <p className={styles.value}>{value}</p>
  </section>
);

export default ScheduleSummary;
