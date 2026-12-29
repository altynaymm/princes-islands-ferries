import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import IconButton from "@/components/ui/IconButton/IconButton";
import CloseIcon from "@/components/ui/icons/CloseIcon";
import styles from "./BottomSheet.module.scss";

type BottomSheetProps = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

// <dialog> keeps focus in the sheet, closes on Esc and returns focus to the button that opened it.
const BottomSheet = ({ label, onClose, children }: BottomSheetProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    // StrictMode runs effects twice; don't try to reopen a sheet that's already open.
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
        <div className={styles.close}>
          <IconButton label="Kapat" variant="glass" onClick={() => dialogRef.current?.close()}>
            <CloseIcon />
          </IconButton>
        </div>
        {children}
      </div>
    </dialog>
  );
};

export default BottomSheet;
