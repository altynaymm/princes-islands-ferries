import * as cheerio from 'cheerio';
import getTableMeta from './getTableMeta';
import parseHtml from './parse-html';
import buildTrips from './buildTrips';

const parseSehirHatlariPage = (html: string) => {
    const $ = cheerio.load(html);

    return parseHtml($).map((table) => {
        const { days, timeRows, stations } = getTableMeta($, table);
        return { days, trips: buildTrips(timeRows, stations) };
    });
};

export default parseSehirHatlariPage;
