// No verificado por humano
import {
    CartLine,
    EditingField,
    editingStarted,
    editingStopped,
    lineRemoved,
    lineSelected,
    quantityIncremented,
    quantitySet,
    unitPriceSet
} from "./cartSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";

const focusScan = () => requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());

export const useCartRow = (line: CartLine) => {
    const selected = useAppSelector((state) => state.cart.selectedId === line.productId);
    const editing = useAppSelector((state) => (state.cart.selectedId === line.productId ? state.cart.editing : null));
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
