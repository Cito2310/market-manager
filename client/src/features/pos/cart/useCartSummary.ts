// No verificado por humano
import { cartCleared } from "../sales/salesSlice";
import { selectActiveSale } from "../sales/salesSelectors";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { cartSavings, cartTotal, cartUnits } from "./cartTotals";
import { checkoutShown } from "../checkout/checkoutSlice";
import { confirm } from "@/shared/feedback/confirm/confirm";

export const useCartSummary = () => {
    const lines = useAppSelector((state) => selectActiveSale(state).lines);
    const dispatch = useAppDispatch();

    const cancelSale = async () => {
        if (lines.length === 0) return;
        const ok = await confirm({
            title: "Cancelar venta",
            message: "Se vaciará el carrito actual. Podés deshacerlo con Ctrl+Z.",
            confirmLabel: "Vaciar carrito",
            danger: true
        });
        if (ok) dispatch(cartCleared());
        document.getElementById("pos-scan")?.focus();
    };

    return {
        total: cartTotal(lines),
        savings: cartSavings(lines),
        units: cartUnits(lines),
        lineCount: lines.length,
        empty: lines.length === 0,
        checkout: () => dispatch(checkoutShown()),
        cancelSale
    };
};
