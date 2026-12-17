const buildTrips = (timeRows: (string | null)[][], stations: string[]) =>
    timeRows.map((row) => ({
        stops: row.map((time, index) => {
            const station = stations[index];
            // Adsız iskele kaydetmektense hattı hatalı saymak daha güvenli.
            if (!station) throw new Error(`Station name is missing for column ${index + 1}`);
            return { station, time };
        }),
    }));

export default buildTrips;
