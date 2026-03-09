import { CheerioAPI } from "cheerio";
import type { AnyNode } from 'domhandler';

import extractStationNames from "./extract-station-names";
import extractScheduleRows from "./extract-schedule-rows";

const getTableMeta = ($: CheerioAPI, tableName: AnyNode) => {

    const tbody = $(tableName).find('tbody')
    const stations= extractStationNames($, tbody)
    const timeRows = extractScheduleRows($, tbody)
    const days = tbody.find('.table-head span b').first().text().trim();

    return { days, timeRows, stations }
}

export default getTableMeta;