import type { SearchError } from "@/types/searchForm";


export const validateSearch = (
    from: string,
    to: string,
    stations: string[]
): SearchError => {
    if (!from || !to) {
        return { type: "empty", message: "Lütfen kalkış ve varış noktası seçin" };
    }

    if (from === to) {
        return { type: "same", message: "Kalkış ve varış noktaları farklı olmalıdır" };
    }

    if (!stations.includes(from) || !stations.includes(to)) {
        return { type: "invalid", message: "Lütfen listeden bir durak seçin" };
    }

    return null;
};