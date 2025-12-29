import { Cheerio, CheerioAPI } from "cheerio";
import type { Element } from 'domhandler';

const extractStationNames = ($: CheerioAPI, tbody: Cheerio<Element>) => {

    const stations: string[] = [];
    tbody.find('.table-head-text th span strong').each((_, col) => {
        stations.push($(col).text().trim())

    });

    return stations;
}


export default extractStationNames;