// No verificado por humano
import type { MouseEvent } from "react";
import { saleDiscarded, saleSwitched } from "../salesSlice";
import { hasContent, Sale } from "../saleModel";
import { selectCanOpenSale } from "../salesSelectors";
import { useNewSale } from "../useNewSale";
import { cartTotal } from "../../cart/cartTotals";
import { focusScan } from "../../focusScan";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { confirm } from "@/shared/feedback/confirm/confirm";

const discardMessage = (sale: Sale) =>
    sale.payments.length > 0
        ? "La venta tiene pagos registrados. Se perderán los productos y los pagos."
        : "Se perderán los productos cargados en esta venta.";

export const useSaleTabs = () => {
    const { sales, activeNumber } = useAppSelector((state) => state.sales);
    const canOpen = useAppSelector(selectCanOpenSale);
    const newSale = useNewSale();
    const dispatch = useAppDispatch();

    const select = (number: number) => {
        dispatch(saleSwitched(number));
        focusScan();
    };

    const discard = async (event: MouseEvent, sale: Sale) => {
        event.stopPropagation();
        if (hasContent(sale)) {
            const ok = await confirm({
                title: `Descartar venta ${sale.number}`,
                message: discardMessage(sale),
                confirmLabel: "Descartar",
                danger: true
            });
            if (!ok) return focusScan();
        }
        dispatch(saleDiscarded(sale.number));
        focusScan();
    };

    const tabs = sales.map((sale) => ({
        number: sale.number,
        total: cartTotal(sale.lines),
        active: sale.number === activeNumber,
        hasPayments: sale.payments.length > 0,
        canDiscard: sales.length > 1 || hasContent(sale),
        select: () => select(sale.number),
        discard: (event: MouseEvent) => discard(event, sale)
    }));

    return { tabs, canOpen, newSale };
};

export type SaleTabModel = ReturnType<typeof useSaleTabs>["tabs"][number];
