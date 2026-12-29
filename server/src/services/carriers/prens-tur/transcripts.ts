// Prens Tur publishes its timetable only as an image. These times were read from the image by hand.
// If the image changes, the sha256 no longer matches and this entry isn't used.
export type Transcript = {
    season: string;
    sha256: string;
    // A star at the start of a line: doesn't run on weekends and holidays.
    fromKartal: string[];
    fromIslands: string[];
};

export const TRANSCRIPTS: Transcript[] = [
    {
        season: '2026-2027 kış',
        sha256: '0cc7036f468f468ac16e3123447ebb9b13afb40d215f220abb76e34016a4320b',
        fromKartal: [
            '*06:20 06:45 06:55',
            '07:15 07:40 07:50',
            '*08:00 08:25 08:35',
            '08:30 08:55 09:05',
            '*09:00 09:25 09:35',
            '09:30 09:55 10:05',
            '10:30 10:55 11:05',
            '11:30 11:55 12:05',
            '12:30 12:55 13:05',
            '13:30 13:55 14:05',
            '14:30 14:55 15:05',
            '15:30 15:55 16:05',
            '16:00 16:25 16:35',
            '16:30 16:55 17:05',
            '17:00 17:25 17:35',
            '17:30 17:55 18:05',
            '18:30 18:55 19:05',
            '19:30 19:55 20:05',
            '20:30 20:55 21:05',
        ],
        fromIslands: [
            '*07:00 07:15 07:40',
            '08:00 08:15 08:40',
            '*08:40 08:55 09:20',
            '09:10 09:25 09:55',
            '*09:40 09:55 10:20',
            '10:10 10:25 10:55',
            '11:10 11:25 11:55',
            '12:10 12:25 12:55',
            '13:10 13:25 13:55',
            '14:10 14:25 14:55',
            '15:10 15:25 15:55',
            '16:10 16:25 16:55',
            '16:45 17:00 17:30',
            '17:10 17:30 18:00',
            '17:50 18:00 18:30',
            '18:10 18:25 18:55',
            '19:10 19:25 19:55',
            '20:10 20:25 20:55',
            '21:10 21:25 21:55',
        ],
    },
];
