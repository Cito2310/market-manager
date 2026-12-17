// No verificado por humano
import { useShiftSessions } from "../hooks/useShiftSessions";

export type PosShiftStatus = "loading" | "open" | "closed" | "unverified";

export const usePosShift = (): PosShiftStatus => {
    const { myOpenShift, data, isLoading, isError } = useShiftSessions();
    if (myOpenShift) return "open";
    if (data) return "closed";
    if (isLoading) return "loading";
    return isError ? "unverified" : "loading";
};
