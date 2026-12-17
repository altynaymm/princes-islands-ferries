import { findStaleRoutes } from '../services/find-stale-routes';
import type { RefreshReport } from '../services/refresh-timetable';
import type { TimetableRoute } from '../types/timetable';

const fetchJson = async <T>(file: string): Promise<T> => {
    const url = new URL(file, process.env.SITE_URL);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} ${response.status} döndürdü`);
    return (await response.json()) as T;
};

// GitHub'da çalışmanın özetinde kırmızı satır olarak görünür.
const reportProblem = (message: string): void => {
    console.error(`::error::${message}`);
    process.exitCode = 1;
};

const main = async (): Promise<void> => {
    const routes = await fetchJson<TimetableRoute[]>('/timetable.json');
    const staleRoutes = findStaleRoutes(routes, new Date());

    if (routes.length === 0) reportProblem('Yayındaki tarife boş.');
    if (staleRoutes.length === 0) {
        console.log(`${routes.length} hattın hepsi güncel.`);
        return;
    }

    staleRoutes.forEach(({ lineName, provider, routeId, updatedAt }) =>
        reportProblem(`${lineName} (${provider}-${routeId}) ${updatedAt} tarihinden beri yenilenemedi.`),
    );
    const { failed } = await fetchJson<RefreshReport>('/status.json');
    failed.forEach(({ id, error }) => reportProblem(`Son hata, ${id}: ${error}`));
};

main().catch((error) => reportProblem(`Yayındaki tarifeye ulaşılamadı: ${error.message}`));
