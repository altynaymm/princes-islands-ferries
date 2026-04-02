import type { StationType } from "@/types/searchForm";
import { useCallback, useState } from "react";


export default function useStationSearch() {
    const [from, setFrom] = useState("Bostancı");
    const [to, setTo] = useState("Büyükada");

    const [openDropdown, setOpenDropdown] = useState<"from" | "to" | null>(
        null,
    );

    const handleDropdown = useCallback(
        (station: string, dest: StationType) => {
            if (dest === "from") setFrom(station);
            else setTo(station);

            setOpenDropdown(null);
        },
        []
    );

    const handleSwitch = useCallback(() => {
        setFrom(prev => {
            const temp = to;
            setTo(prev);
            return temp;
        });
    }, [to]);

    return { setFrom, from, setTo, to, handleSwitch, openDropdown, setOpenDropdown, handleDropdown }
}
