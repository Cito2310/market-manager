// No verificado por humano
import { useShiftSessions } from "../hooks/useShiftSessions";
import { useShiftSummary } from "../hooks/useShiftSummary";
import { closeShiftRequested } from "../close/closeShiftSlice";
import { usePrintShiftReport } from "../print/usePrintShiftReport";
import { durationMs } from "../domain/duration";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useHotkey } from "@/shared/hooks/useHotkey";
import { useNow } from "@/shared/hooks/useNow";

export const useShiftCard = () => {
    const dispatch = useAppDispatch();
    const { myOpenShift } = useShiftSessions();
    const live = useShiftSummary(myOpenShift);
    const printReport = usePrintShiftReport();
    const now = useNow();
    const blocked = useAppSelector((state) => state.checkout.open || state.closeShift.shiftId !== null);

    const requestClose = () => myOpenShift && dispatch(closeShiftRequested(myOpenShift._id));

    useHotkey("f9", requestClose, { enabled: Boolean(myOpenShift) && !blocked });

    return {
        shift: myOpenShift,
        ...live,
        duration: myOpenShift ? durationMs(myOpenShift.createdAt, now) : 0,
        requestClose,
        printPartial: () => myOpenShift && printReport(myOpenShift, live.summary)
    };
};
