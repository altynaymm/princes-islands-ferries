import type { TripTableResponse } from "@/types/schedule";
import { formatRunDays } from "@/utils/formatRunDays";
import { PROVIDER_META } from "@/constants/providers";
import styles from "./triptable.module.scss";

type TripTableProps = {
  table: TripTableResponse | null;
};

const TripTable = ({ table }: TripTableProps) => {
  const providers = table?.providers ?? [];
  const rows = table?.rows ?? [];

  return (
    <div id="tripList" className={styles.tableWrapper}>
      {table && rows.length === 0 && (
        <p className={styles.empty}>Sefer bulunamadı</p>
      )}

      {rows.length > 0 && (
        <table className={styles.tripTable}>
          <thead>
            <tr>
              {providers.map((provider) => (
                <th key={provider}>
                  <div className={styles.providerHeader}>
                    <img
                      src={PROVIDER_META[provider]?.icon}
                      alt={PROVIDER_META[provider]?.name ?? provider}
                      height={20}
                    />
                    <span>{PROVIDER_META[provider]?.name ?? provider}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time}>
                {providers.map((provider) => (
                  <td key={provider}>
                    {row.cells[provider]?.map((cell, index) => (
                      <div key={index} className={styles.tripCell}>
                        <div className={styles.times}>
                          <span className={styles.departure}>{row.time}</span>
                          {cell.arrivalTime ? (
                            <>
                              <span className={styles.arrow}>→</span>
                              <span className={styles.arrival}>
                                {cell.arrivalTime}
                              </span>
                            </>
                          ) : (
                            <span className={styles.noArrival}>
                              varış saati belirtilmemiş
                            </span>
                          )}
                        </div>
                        {cell.duration && (
                          <span className={styles.duration}>
                            {cell.duration}
                          </span>
                        )}
                        {formatRunDays(cell.runDays) && (
                          <span
                            className={`${styles.badge} ${styles.badgeSpecial}`}
                          >
                            {formatRunDays(cell.runDays)}
                          </span>
                        )}
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TripTable;
