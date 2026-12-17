// No verificado por humano
import { FormEvent, useEffect, useMemo, useState } from "react";
import { movementClosed } from "./movementSlice";
import { AdjustMode, checkDraft, draftFromRequest, MovementDraft } from "./movementDraft";
import { useCreateStockMovementMutation } from "../stockMovementsApi";
import { availableOf, levelOf, roundQuantity, stockOf, unitOf } from "../domain/stockLevels";
import { CreatableType, MOVEMENT_TYPE_META } from "../domain/movementTypes";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { onSuccess } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";
import { formatNumber } from "@/shared/lib/format";

export const useMovementModal = () => {
    const dispatch = useAppDispatch();
    const { open, request, openedAt } = useAppSelector((state) => state.movement);
    const { byId } = useProducts();
    const [createMovement, createState] = useCreateStockMovementMutation();
    const [draft, setDraft] = useState<MovementDraft>(() => draftFromRequest(request));
    const [keepOpen, setKeepOpen] = useState(false);
    const [touched, setTouched] = useState(false);

    useEffect(() => {
        if (!open) return;
        setDraft((previous) => draftFromRequest(request, previous));
        setTouched(false);
    }, [open, openedAt]);

    const product = draft.productId ? byId.get(draft.productId) : undefined;
    const stock = product ? stockOf(product) : 0;
    const available = product ? availableOf(product) : 0;
    const check = useMemo(() => checkDraft(draft, product, stock, available), [draft, product, stock, available]);
    const result = Number.isFinite(check.delta) ? roundQuantity(stock + check.delta) : stock;

    const patch = (values: Partial<MovementDraft>) => setDraft((current) => ({ ...current, ...values }));

    const close = () => dispatch(movementClosed());

    const focusProduct = () => requestAnimationFrame(() => document.getElementById("movement-scan")?.focus());

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        setTouched(true);
        if (!check.input || !product) return;
        const unit = unitOf(product);
        const sign = check.delta > 0 ? "+" : "−";
        onSuccess(createMovement(check.input), () => {
            toast.success(
                `${MOVEMENT_TYPE_META[draft.type].label}: ${sign}${formatNumber(Math.abs(check.delta))} ${unit} · ${product.details.name}`
            );
            if (!keepOpen) return close();
            setDraft((current) => ({ ...current, productId: "", quantity: "", expirationDate: "", mode: "add" }));
            setTouched(false);
            focusProduct();
        });
    };

    return {
        open,
        draft,
        product,
        stock,
        available,
        result,
        resultLevel: product ? levelOf(result, product) : "ok",
        unit: product ? unitOf(product) : "",
        delta: check.delta,
        error: touched || draft.quantity ? check.error : null,
        canSubmit: Boolean(check.input) && !createState.isLoading,
        saving: createState.isLoading,
        keepOpen,
        setKeepOpen,
        setProductId: (productId: string) => patch({ productId }),
        setType: (type: CreatableType) => patch({ type, mode: "add" }),
        setMode: (mode: AdjustMode) => patch({ mode, quantity: mode === "set" ? String(stock).replace(".", ",") : "" }),
        setQuantity: (quantity: string) => patch({ quantity }),
        setExpirationDate: (expirationDate: string) => patch({ expirationDate }),
        submit,
        close
    };
};

export type MovementModalState = ReturnType<typeof useMovementModal>;
