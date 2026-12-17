// No verificado por humano
import type { CartLine, EditingField } from "./cartLines";
import {
    editingStarted,
    editingStopped,
    lineRemoved,
    lineSelected,
    quantityIncremented,
    quantitySet,
    unitPriceSet
} from "../sales/salesSlice";
import { selectActiveSale } from "../sales/salesSelectors";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";

const focusScan = () => requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());

export const useCartRow = (line: CartLine) => {
    const sale = useAppSelector(selectActiveSale);
    const selected = sale.selectedId === line.productId;
    const editing = selected ? sale.editing : null;
    const dispatch = useAppDispatch();
    const { productId } = line;
    const select = () => dispatch(lineSelected(productId));
    const stopEditing = () => dispatch(editingStopped());

    const commit = (value: number) => {
        if (editing === "quantity") dispatch(quantitySet({ productId, quantity: value }));
        if (editing === "price") dispatch(unitPriceSet({ productId, unitPrice: value }));
        stopEditing();
        focusScan();
    };

    const cancel = () => {
        stopEditing();
        focusScan();
    };

    const edit = (field: EditingField) => {
        select();
        dispatch(editingStarted(field));
    };

    return {
        selected,
        editing,
        commit,
        cancel,
        edit,
        select,
        increment: (delta: number) => dispatch(quantityIncremented({ productId, delta })),
        remove: () => dispatch(lineRemoved(productId)),
        discounted: line.unitPrice < line.listPrice
    };
};
