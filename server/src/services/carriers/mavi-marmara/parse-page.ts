import * as cheerio from 'cheerio';

// A star next to the time: the trip doesn't run on Sundays and holidays.
const readMark = (mark: string): boolean => {
    if (mark === '') return false;
    if (mark === '*') return true;
    // "**" used to mean "runs until a given date"; don't guess the meaning of an unknown mark.
    throw new Error(`Unknown mark next to departure time: ${mark}`);
};

// "Bostancı - Büyükada Tarifesi": the departure pier comes first.
const readDeparturePier = (title: string): string => {
    const pier = /^([^-]+)-/.exec(title)?.[1].trim();
    if (!pier) throw new Error(`Departure pier not found in "${title}"`);
    return pier;
};

const parseMaviMarmaraPage = (html: string) => {
    const $ = cheerio.load(html);

    return {
        from: readDeparturePier($('h1').first().text().trim()),
        trips: $('table[data-timetable] tbody tr')
            .toArray()
            .map((row) => {
                const cells = $(row).find('td');
                return {
                    time: $(row).attr('data-t') ?? '',
                    isSpecial: readMark(cells.eq(0).find('sup').text().trim()),
                    route: cells.eq(1).text().replace(/\s+/g, ' ').trim(),
                };
            }),
    };
};

export default parseMaviMarmaraPage;
