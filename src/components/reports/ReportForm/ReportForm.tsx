import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import type { ReportOption } from "@/constants/reportOptions";
import { canSendReport, createReport, type Report, type ReportSubject } from "@/domain/report";
import styles from "./ReportForm.module.scss";

type ReportFormProps = {
  subject: ReportSubject;
  options: ReportOption[];
  isSending: boolean;
  hasFailed: boolean;
  onSend: (report: Report) => void;
};

const ReportForm = ({ subject, options, isSending, hasFailed, onSend }: ReportFormProps) => {
  const [selected, setSelected] = useState<ReportOption | null>(null);
  const [time, setTime] = useState("");
  const question = selected?.timeQuestion;

  const select = (option: ReportOption) => {
    setSelected(option);
    setTime("");
  };

  return (
    <div className={styles.form}>
      <header className={styles.header}>
        <h2 className={styles.title}>Ne yanlış?</h2>
        <p className={styles.subject}>
          {subject.from} → {subject.to} {subject.departureTime}
        </p>
      </header>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.kind}
            type="button"
            className={styles.option}
            aria-pressed={option === selected}
            onClick={() => select(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {question && (
        <label className={styles.time}>
          {question.label}
          <input
            type="time"
            className={styles.input}
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </label>
      )}
      <Button
        title={isSending ? "Gönderiliyor…" : "Gönder"}
        isDisabled={isSending || !selected || !canSendReport(question, time)}
        onClick={() => selected && onSend(createReport(subject, selected.kind, question, time))}
      />
      {hasFailed && (
        <p className={styles.error} role="alert">
          Gönderilemedi. Biraz sonra yeniden dene.
        </p>
      )}
      <p className={styles.note}>
        Gecikmeler için değil, tarifedeki yanlışlar için. Adını sormuyoruz.
      </p>
    </div>
  );
};

export default ReportForm;
