// No verificado por humano
import { FormEvent, useEffect, useState } from "react";
import { closeShiftDismissed } from "./closeShiftSlice";
import { useCloseShiftSessionMutation } from "../shiftSessionsApi";
import { useShiftSessions } from "../hooks/useShiftSessions";
import { useShiftSummary } from "../hooks/useShiftSummary";
import { useCashCounter } from "../cash/useCashCounter";
import { cashDifference } from "../domain/shiftSummary";
import { durationMs } from "../domain/duration";
import { usePrintShiftReport } from "../print/usePrintShiftReport";
import { differenceLabel } from "../components/DifferenceBadge";
import { syncTickets } from "@/features/pos/tickets/syncTickets";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { onSuccess } from "@/shared/api/mutations";
import { confirm } from "@/shared/feedback/confirm/confirm";
import { toast } from "@/shared/feedback/toast/toast";
import { formatMoney } from "@/shared/lib/format";

export const useCloseShift = () => {
    const dispatch = useAppDispatch();
    const shiftId = useAppSelector((state) => state.closeShift.shiftId);
    const syncing = useAppSelector((state) => state.ticketQueue.syncing);
    const { byId, userId } = useShiftSessions();
    const shift = shiftId ? byId.get(shiftId) : undefined;
    const live = useShiftSummary(shift);
    const userName = useUserNames();
    const counter = useCashCounter();
    const printReport = usePrintShiftReport();
    const [notes, setNotes] = useState("");
    const [print, setPrint] = useState(true);
    const [closeShift, { isLoading }] = useCloseShiftSessionMutation();

    const open = Boolean(shiftId);
    const hide = () => dispatch(closeShiftDismissed());

    useEffect(() => {
        if (!open) return;
        counter.reset();
        setNotes("");
        if (live.pendingCount > 0) syncTickets();
    }, [open]);

    const counted = counter.total;
    const difference = cashDifference(counted, live.expectedCash);
    const isOwn = shift?.createdBy === userId;
    const blocked = live.pendingCount > 0;

    const submit = async (event?: FormEvent) => {
        event?.preventDefault();
        if (!shift || blocked || isLoading) return;
        if (difference !== 0) {
            const ok = await confirm({
                title: `${differenceLabel(difference)} de ${formatMoney(Math.abs(difference))}`,
                message: `Se esperaban ${formatMoney(live.expectedCash)} en efectivo y contaste ${formatMoney(counted)}. ¿Cerrar la caja igual?`,
                confirmLabel: "Cerrar caja",
                danger: difference < 0
            });
            if (!ok) return;
        }
        const closingNotes = notes.trim() || undefined;
        onSuccess(closeShift({ id: shift._id, body: { closingCash: counted, closingNotes } }), (closed) => {
            toast.success("Caja cerrada");
            if (print) printReport(closed);
            hide();
        });
    };

    return {
        open,
        close: hide,
        shift,
        ...live,
        cashier: shift ? userName(shift.createdBy) : "",
        isOwn,
        duration: shift ? durationMs(shift.createdAt) : 0,
        counter,
        counted,
        difference,
        notes,
        setNotes,
        print,
        setPrint,
        blocked,
        syncing,
        syncNow: syncTickets,
        isLoading,
        submit
    };
};
