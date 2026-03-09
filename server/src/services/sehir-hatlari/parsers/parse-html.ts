import * as cheerio from 'cheerio';

const parseHtml = ($: cheerio.CheerioAPI) => {
    const tables = $('table.multi-table').toArray();
    if (tables.length === 0) {
        throw new Error("No schedules tables found");
    }

    return tables;

}

export default parseHtml;