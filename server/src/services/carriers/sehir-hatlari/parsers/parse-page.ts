import * as cheerio from 'cheerio';
import buildTrips from './build-trips';
import extractDays from './extract-days';
import extractScheduleRows from './extract-schedule-rows';
import extractStationNames from './extract-station-names';

// The page has one table per day group, e.g. "Hafta içi" and "Cumartesi".
const parseSehirHatlariPage = (html: string) => {
    const $ = cheerio.load(html);
    const tables = $('table.multi-table').toArray();
    if (tables.length === 0) throw new Error('No timetable tables found');

    return tables.map((table) => {
        const tbody = $(table).find('tbody');
        return {
            label: extractDays(tbody),
            trips: buildTrips(extractScheduleRows($, tbody), extractStationNames($, tbody)),
        };
    });
};

export default parseSehirHatlariPage;
