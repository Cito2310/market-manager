// No verificado por humano
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { matchesShift, PeriodFilter, StatusFilter } from "./shiftFilterRules";
import { useShiftSessions } from "../hooks/useShiftSessions";
import { useLiveSummaries } from "../hooks/useLiveSummaries";
import { closedDifference } from "../domain/shiftSummary";
import { periodStart } from "@/features/inventory/movements/movementFilterRules";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";

export const useShiftList = () => {
    const [params, setParams] = useSearchParams();
    const { shifts, byId, isLoading, myOpenShift } = useShiftSessions();
    const userName = useUserNames();
    const summaryOf = useLiveSummaries(shifts);
    const [status, setStatus] = useState<StatusFilter>("all");
    const [period, setPeriod] = useState<PeriodFilter>("30d");
    const [userId, setUserId] = useState("");
    const selectedId = params.get("shift") ?? "";

    const visible = useMemo(() => {
        const since = periodStart(period);
        return shifts.filter((shift) =>
            matchesShift(shift, { status, since, userId, difference: closedDifference(shift) })
        );
    }, [shifts, status, period, userId]);

    const userOptions = useMemo(() => {
        const ids = [...new Set(shifts.map((shift) => shift.createdBy))];
        return [
            { value: "", label: "Todos los cajeros" },
            ...ids.map((id) => ({ value: id, label: userName(id) })).sort((a, b) => a.label.localeCompare(b.label))
        ];
    }, [shifts, userName]);

    const select = (id: string) =>
        setParams(
            (current) => {
                const next = new URLSearchParams(current);
                if (id && id !== selectedId) next.set("shift", id);
                else next.delete("shift");
                return next;
            },
            { replace: true }
        );

    const clearFilters = () => {
        setStatus("all");
        setPeriod("30d");
        setUserId("");
    };

    return {
        isLoading,
        total: shifts.length,
        visible,
        summaryOf,
        userName,
        myOpenShift,
        status,
        setStatus,
        period,
        setPeriod,
        userId,
        setUserId,
        userOptions,
        selected: selectedId ? byId.get(selectedId) : undefined,
        select,
        hasFilters: Boolean(userId) || status !== "all" || period !== "30d",
        clearFilters,
        filterKey: JSON.stringify([status, period, userId])
    };
};
