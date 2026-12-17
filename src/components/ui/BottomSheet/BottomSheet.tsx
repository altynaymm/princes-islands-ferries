import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import CloseIcon from "@/components/ui/icons/CloseIcon";
import styles from "./BottomSheet.module.scss";

type BottomSheetProps = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

// <dialog> odağı panelde tutar, Esc ile kapanır ve odağı açan düğmeye geri verir.
const BottomSheet = ({ label, onClose, children }: BottomSheetProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    // StrictMode efekti iki kez çalıştırır; açık paneli yeniden açmaya çalışmayız.
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const closeOnBackdropClick = (event: MouseEvent) => {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.sheet}
      aria-label={label}
      onClose={onClose}
      onClick={closeOnBackdropClick}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          aria-label="Kapat"
          onClick={() => dialogRef.current?.close()}
        >
          <CloseIcon />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default BottomSheet;
