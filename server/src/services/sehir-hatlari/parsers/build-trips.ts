export type ParsedTrip = {
    stops: { station: string; time: string | null }[];
};

const buildTrips = (timeRows: (string | null)[][], stations: string[]): ParsedTrip[] =>
    timeRows.map((row) => {
        // If the cell count doesn't match, times would land on the wrong piers; failing the line is safer.
        if (row.length !== stations.length) {
            throw new Error(`Expected ${stations.length} times, found ${row.length}: ${row.join(' ')}`);
        }

        return { stops: row.map((time, index) => ({ station: stations[index], time })) };
    });

export default buildTrips;
