import type { ReactNode } from "react";
import styles from "./Notice.module.scss";

type NoticeProps = {
  children: ReactNode;
};

const Notice = ({ children }: NoticeProps) => (
  <p className={styles.notice} role="status">
    {children}
  </p>
);

export default Notice;
