// No verificado por humano
import { FormEvent, useMemo, useState } from "react";
import { useOpenShiftSessionMutation } from "../shiftSessionsApi";
import { useShiftSessions } from "../hooks/useShiftSessions";
import { useCashCounter } from "../cash/useCashCounter";
import { syncTickets } from "@/features/pos/tickets/syncTickets";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { selectUser } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";
import { onSuccess } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";
import { formatMoney } from "@/shared/lib/format";

export const useOpenShift = () => {
    const user = useAppSelector(selectUser);
    const { shifts } = useShiftSessions();
    const userName = useUserNames();
    const counter = useCashCounter();
    const [notes, setNotes] = useState("");
    const [openShift, { isLoading }] = useOpenShiftSessionMutation();
    const pendingCount = useAppSelector(
        (state) => state.ticketQueue.queue.filter((item) => item.status === "pending").length
    );

    const lastClose = useMemo(
        () => shifts.find((shift) => shift.status === "closed" && shift.closingCash !== undefined),
        [shifts]
    );

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        if (isLoading) return;
        const openingNotes = notes.trim() || undefined;
        onSuccess(openShift({ openingCash: counter.total, openingNotes }), (shift) => {
            toast.success(`Caja abierta con ${formatMoney(shift.openingCash)}`);
            syncTickets();
            requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());
        });
    };

    return {
        user,
        counter,
        notes,
        setNotes,
        submit,
        isLoading,
        pendingCount,
        lastClose: lastClose && {
            amount: lastClose.closingCash!,
            by: userName(lastClose.closedBy ?? lastClose.createdBy),
            at: lastClose.closedAt ?? lastClose.createdAt
        }
    };
};
