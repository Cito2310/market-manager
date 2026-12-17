// No verificado por humano
import { editingStarted, undone } from "./cart/cartSlice";
import { checkoutShown } from "./checkout/checkoutSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useHotkey } from "@/shared/hooks/useHotkey";

const focusScan = () => document.getElementById("pos-scan")?.focus();

export const usePosHotkeys = () => {
    const hasLines = useAppSelector((state) => state.cart.lines.length > 0);
    const enabled = !useAppSelector((state) => state.checkout.open || state.closeShift.shiftId !== null);
    const dispatch = useAppDispatch();

    useHotkey("f4", () => hasLines && dispatch(checkoutShown()), { enabled });
    useHotkey("f2", () => dispatch(editingStarted("quantity")), { enabled });
    useHotkey("f3", () => dispatch(editingStarted("price")), { enabled });
    useHotkey("mod+z", () => dispatch(undone()), { enabled, allowInInputs: false });
    useHotkey("f6", focusScan, { enabled });
    useHotkey("/", focusScan, { enabled, allowInInputs: false });
};
