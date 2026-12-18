import type { CheerioAPI } from 'cheerio';
import type { AnyNode } from 'domhandler';
import extractDays from './extract-days';
import extractScheduleRows from './extract-schedule-rows';
import extractStationNames from './extract-station-names';

const getTableMeta = ($: CheerioAPI, table: AnyNode) => {
    const tbody = $(table).find('tbody');

    return {
        days: extractDays(tbody),
        stations: extractStationNames($, tbody),
        timeRows: extractScheduleRows($, tbody),
    };
};

export default getTableMeta;
