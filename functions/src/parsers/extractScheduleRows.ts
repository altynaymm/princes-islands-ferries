import { Cheerio, CheerioAPI } from "cheerio";
import type { Element } from 'domhandler';

const extractScheduleRows = ($: CheerioAPI, tbody: Cheerio<Element>) => {
    const schedule: (string | null)[][] = [];
    const timeRows = tbody.find('.default-color.hours-tr')

    timeRows.each((_, row) => {
        const times: (string | null)[] = [];
        
        $(row).find('td span').each((_, cell) => {

            const value = $(cell).text().trim();
            times.push(value === '-' ? null : value)
        })
        schedule.push(times)
    })

    return schedule;
}

export default extractScheduleRows;