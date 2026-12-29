import * as cheerio from 'cheerio';

const parseMark = (mark: string): boolean => {
    if (mark === '') return false;
    if (mark === '*') return true;
    // "**" geçmişte "şu tarihe kadar yapılır" demekti; anlamını bilmediğimiz işareti tahmin etmeyiz.
    throw new Error(`Unknown mark next to departure time: ${mark}`);
};

const parseHtml = ($: cheerio.CheerioAPI) =>
    $('table[data-timetable] tbody tr')
        .map((_, row) => {
            const cells = $(row).find('td');
            return {
                time: $(row).attr('data-t') ?? '',
                isSpecial: parseMark(cells.eq(0).find('sup').text().trim()),
                route: cells.eq(1).text().replace(/\s+/g, ' ').trim(),
            };
        })
        .get();

export default parseHtml;
