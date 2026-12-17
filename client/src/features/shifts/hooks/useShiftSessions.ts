// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import { useGetShiftSessionsQuery } from "../shiftSessionsApi";
import { selectUserId } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";

const timeOf = (shift: ShiftSession) => new Date(shift.createdAt).getTime();

export const useShiftSessions = () => {
    const userId = useAppSelector(selectUserId);
    const query = useGetShiftSessionsQuery(undefined, { pollingInterval: 30_000, skip: !userId });

    const shifts = useMemo(() => [...(query.data ?? [])].sort((a, b) => timeOf(b) - timeOf(a)), [query.data]);
    const byId = useMemo(() => new Map(shifts.map((shift) => [shift._id, shift])), [shifts]);
    const openShifts = useMemo(() => shifts.filter((shift) => shift.status === "open"), [shifts]);
    const myOpenShift = useMemo(() => openShifts.find((shift) => shift.createdBy === userId), [openShifts, userId]);

    return { ...query, shifts, byId, openShifts, myOpenShift, userId };
};
