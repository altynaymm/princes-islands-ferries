import { CheerioAPI } from "cheerio";
import type { AnyNode } from 'domhandler';

import extractStationNames from "./extractStationNames";
import extractScheduleRows from "./extractScheduleRows";

const getTableMeta = ($: CheerioAPI, tableName: AnyNode) => {

    const tbody = $(tableName).find('tbody')
    const stations= extractStationNames($, tbody)
    const timeRows = extractScheduleRows($, tbody)
    const time = tbody.find('.table-head span b').first().text().trim();

    return { time, timeRows, stations }
}

export default getTableMeta;