// No verificado por humano
import { useEffect, useState } from "react";

export const useNow = (interval = 30_000) => {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), interval);
        return () => clearInterval(id);
    }, [interval]);

    return now;
};
