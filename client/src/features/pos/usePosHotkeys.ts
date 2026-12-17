// No verificado por humano
import { editingStarted, undone } from "./sales/salesSlice";
import { selectActiveSale, selectPosBlocked } from "./sales/salesSelectors";
import { useSaleHotkeys } from "./sales/useSaleHotkeys";
import { checkoutShown } from "./checkout/checkoutSlice";
import { focusScan } from "./focusScan";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useHotkey } from "@/shared/hooks/useHotkey";

export const usePosHotkeys = () => {
    const hasLines = useAppSelector((state) => selectActiveSale(state).lines.length > 0);
    const enabled = !useAppSelector(selectPosBlocked);
    const dispatch = useAppDispatch();

    useHotkey("f4", () => hasLines && dispatch(checkoutShown()), { enabled });
    useHotkey("f2", () => dispatch(editingStarted("quantity")), { enabled });
    useHotkey("f3", () => dispatch(editingStarted("price")), { enabled });
    useHotkey("mod+z", () => dispatch(undone()), { enabled, allowInInputs: false });
    useHotkey("f6", focusScan, { enabled });
    useHotkey("/", focusScan, { enabled, allowInInputs: false });
    useSaleHotkeys(enabled);
};
