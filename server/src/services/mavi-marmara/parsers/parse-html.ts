import * as cheerio from 'cheerio';

const parseHtml = ($: cheerio.CheerioAPI) => {
    const rows = $('.tf-tabcontent-inner table tbody tr').slice(1);

    const schedule = rows.map((_, row) => {
        const cells = $(row).find('td');
        const rawTime = $(cells[0]).text().trim();
        const isSpecial = rawTime.startsWith('*');
        const time = rawTime.replace('*', '').trim();
        const route = $(cells[1]).text().replace(/\s+/g, ' ').trim().toUpperCase();

        return { time, route, isSpecial }
    }).get()

    return schedule;
}

export default parseHtml