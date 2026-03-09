import fetchHtml from "./api";
import getTableMeta from "./getTableMeta";
import * as cheerio from 'cheerio';
import parseHtml from "./parse-html";
import { AnyNode } from "domhandler";
import buildTrips from "./buildTrips";



const parseFerriesSchedule = async (url: string) => {

    const html = await fetchHtml(url)
    const $ = cheerio.load(html);

    const destination = $('.page-header-dropdown-menu h1')
        .first()
        .text()
        .trim();
    if (!destination) {
        throw new Error("Destination not found, check tables");
    }

    const tables = parseHtml($);
    const result = tables.map((table: AnyNode) => {
        const { days, timeRows, stations } = getTableMeta($, table);
        const trips = buildTrips(timeRows, stations);
        return { days, trips };
    });

    if (result.length === 0) {
        throw new Error('Parsed schedule is empty');
    }

    return result;
}

export default parseFerriesSchedule;
