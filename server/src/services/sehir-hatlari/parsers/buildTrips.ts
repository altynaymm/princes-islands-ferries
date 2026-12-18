const buildTrips = (timeRows: (string | null)[][], stations: string[]) =>
    timeRows.map((row) => {
        // Hücre sayısı tutmuyorsa saatler yanlış iskelelere yazılır; hattı hatalı saymak daha güvenli.
        if (row.length !== stations.length) {
            throw new Error(`Expected ${stations.length} times, found ${row.length}: ${row.join(' ')}`);
        }

        return { stops: row.map((time, index) => ({ station: stations[index], time })) };
    });

export default buildTrips;
