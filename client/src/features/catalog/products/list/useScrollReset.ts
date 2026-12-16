// No verificado por humano
import { useEffect, useRef } from "react";

export const useScrollReset = <T extends HTMLElement>(key: unknown) => {
    const ref = useRef<T>(null);

    useEffect(() => {
        ref.current?.scrollTo({ top: 0 });
    }, [key]);

    return ref;
};
