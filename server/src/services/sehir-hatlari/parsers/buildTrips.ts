
const buildTrips = (timeRows: (string | null)[][], stations: string[]) => {
    const columnCount = timeRows[0]?.length ?? 0;
    const departureStations = stations.slice(0, columnCount);

    return timeRows.map(row => {
        const stops = row.map((time, i) => ({
            station: departureStations[i] ?? null,
            time,
        }));
        return { stops };
    });
};

export default buildTrips;