import getTableMeta from "./getTableMeta";
import * as cheerio from 'cheerio';

const parseFerriesSchedule = async (url: string) => {
    const response = await fetch(`https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari/${url}`);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const tables = $('.table.multi-table').toArray();
    if (tables.length === 0) {
        throw new Error("No schedules tables found");
    }

    const destination = $('body').find('h1').text().trim();
    if (!destination) {
        throw new Error("Destination not found, check tables");
    }

    const result = [];

    for (const table of tables) {
        const { time, timeRows, stations } = getTableMeta($, table);
        const columnCount = timeRows[0]?.length ?? 0;
        const departureStations = stations.slice(0, columnCount);

        const trips = timeRows.map(row => {

            const route = row.map((time, i) => ({
                station: departureStations[i] ?? null,
                time,
            }));

            const stationIndex: Record<string, number> = {};
            route.forEach((s, i) => {
                if (s.station) stationIndex[s.station] = i;
            });

            return { route, stationIndex };
        });

        result.push({ time, trips });
    }

    if (result.length === 0) {
        throw new Error('Parsed schedule is empty');
    }

    return result;
}

export default parseFerriesSchedule;
