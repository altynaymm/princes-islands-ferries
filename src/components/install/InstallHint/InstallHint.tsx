import IconButton from "@/components/ui/IconButton/IconButton";
import CloseIcon from "@/components/ui/icons/CloseIcon";
import { useInstall } from "@/hooks/useInstall";
import styles from "./InstallHint.module.scss";

const InstallHint = () => {
  const { mode, install, dismiss } = useInstall();
  if (!mode) return null;

  return (
    <aside className={styles.hint}>
      <div className={styles.text}>
        <p className={styles.title}>Ana ekranına ekle</p>
        <p>
          {mode === "manual"
            ? "Safari'de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun."
            : "Saatler internetsiz de yanında olsun."}
        </p>
        {mode === "button" && (
          <button type="button" className={styles.install} onClick={install}>
            Ekle
          </button>
        )}
      </div>
      <IconButton label="İpucunu kapat" variant="plain" onClick={dismiss}>
        <CloseIcon />
      </IconButton>
    </aside>
  );
};

export default InstallHint;
