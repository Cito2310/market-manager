// No verificado por humano
import { useShiftSessions } from "../hooks/useShiftSessions";
import { useShiftSummary } from "../hooks/useShiftSummary";
import { closeShiftRequested } from "../close/closeShiftSlice";
import { usePrintShiftReport } from "../print/usePrintShiftReport";
import { durationMs } from "../domain/duration";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useHotkey } from "@/shared/hooks/useHotkey";
import { useNow } from "@/shared/hooks/useNow";
import { confirm } from "@/shared/feedback/confirm/confirm";
import { selectPendingSaleCount } from "@/features/pos/sales/salesSelectors";

export const useShiftCard = () => {
    const dispatch = useAppDispatch();
    const { myOpenShift } = useShiftSessions();
    const live = useShiftSummary(myOpenShift);
    const printReport = usePrintShiftReport();
    const now = useNow();
    const blocked = useAppSelector((state) => state.checkout.open || state.closeShift.shiftId !== null);
    const pendingSales = useAppSelector(selectPendingSaleCount);

    const confirmPendingSales = () =>
        confirm({
            title: "Ventas sin cobrar",
            message: `Hay ${pendingSales === 1 ? "1 venta" : `${pendingSales} ventas`} sin cobrar en la caja. Van a quedar guardadas, pero no se cuentan en este turno.`,
            confirmLabel: "Cerrar turno igual"
        });

    const requestClose = async () => {
        if (!myOpenShift) return;
        if (pendingSales > 0 && !(await confirmPendingSales())) return;
        dispatch(closeShiftRequested(myOpenShift._id));
    };

    useHotkey("f9", requestClose, { enabled: Boolean(myOpenShift) && !blocked });

    return {
        shift: myOpenShift,
        ...live,
        duration: myOpenShift ? durationMs(myOpenShift.createdAt, now) : 0,
        requestClose,
        printPartial: () => myOpenShift && printReport(myOpenShift, live.summary)
    };
};
