import ferryImage from "@/assets/icons/ferry.webp";
import peopleImage from "@/assets/icons/people.svg";
import seaDayImage from "@/assets/icons/sea-day.svg";
import seaNightImage from "@/assets/icons/sea-night.svg";
import seaSunsetImage from "@/assets/icons/sea-sunset.svg";
import type { ThemeName } from "@/domain/theme";
import styles from "./FerryScene.module.scss";

export type Horizon = "middle" | "low";

type FerrySceneProps = {
  theme: ThemeName;
  horizon: Horizon;
};

const SEA_IMAGES: Record<ThemeName, string> = {
  day: seaDayImage,
  sunset: seaSunsetImage,
  night: seaNightImage,
};

const FerryScene = ({ theme, horizon }: FerrySceneProps) => (
  <div className={`${styles.scene} ${styles[horizon]}`} aria-hidden="true">
    <div className={styles.sky} />
    <img className={styles.people} src={peopleImage} alt="" />
    <img className={styles.ferry} src={ferryImage} alt="" />
    <div className={styles.water} />
    <div className={styles.waves} style={{ backgroundImage: `url("${SEA_IMAGES[theme]}")` }} />
  </div>
);

export default FerryScene;
